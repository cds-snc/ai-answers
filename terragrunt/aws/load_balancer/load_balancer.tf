#############################################
# Application Load Balancer (ALB) + Listener
#############################################

# Secondary hostname (alternate domain) always enabled (present in all envs)
locals {
  secondary_host = var.altdomain

  # Origin lock (see origin_verify_secret in inputs.tf). Akamai must send this
  # header name. The values are the secret and stay out of plan output.
  origin_verify_header_name = "X-Origin-Verify"
  origin_verify_values      = [for value in split(",", var.origin_verify_secret) : trimspace(value) if trimspace(value) != ""]
  # Whether a secret is set is not itself secret, and Terraform needs it as a
  # plain value to decide which rules exist.
  origin_lock_configured = nonsensitive(length(local.origin_verify_values) > 0)
  origin_lock_enforced   = local.origin_lock_configured && var.origin_lock_enforced
}

resource "aws_lb" "ai_answers" {
  provider           = aws.core_services
  name               = "${var.product_name}-lb"
  internal           = false #tfsec:ignore:AWS005
  load_balancer_type = "application"

  idle_timeout               = 300
  enable_deletion_protection = true
  drop_invalid_header_fields = true

  security_groups = [
    aws_security_group.ai_answers_load_balancer_sg.id
  ]

  subnets = var.vpc_public_subnet_ids

  tags = merge(var.default_tags, {
    CostCentre   = var.billing_code
    ForceRefresh = "2025-08-14"
  })
}

resource "aws_lb_listener" "ai_answers_listener" {
  provider = aws.core_services
  depends_on = [
    aws_acm_certificate.ai_answers,
    aws_route53_record.ai_answers_certificate_validation,
    aws_acm_certificate_validation.ai_answers,
  ]

  load_balancer_arn = aws_lb.ai_answers.arn
  port              = "443"
  protocol          = "HTTPS"
  ssl_policy        = "ELBSecurityPolicy-TLS13-1-2-2021-06"
  certificate_arn   = aws_acm_certificate.ai_answers.arn

  # Open (the default): forward every request. Origin lock enforced: refuse
  # every request that the origin-lock rules below do not forward.
  dynamic "default_action" {
    for_each = local.origin_lock_enforced ? [] : [1]
    content {
      type             = "forward"
      target_group_arn = aws_lb_target_group.ai_answers.arn
    }
  }

  dynamic "default_action" {
    for_each = local.origin_lock_enforced ? [1] : []
    content {
      type = "fixed-response"
      fixed_response {
        content_type = "text/plain"
        message_body = "Forbidden"
        status_code  = "403"
      }
    }
  }

  tags = merge(var.default_tags, {
    CostCentre   = var.billing_code
    ForceRefresh = "2025-08-14"
  })

  # An enforced lock with no secret would quietly turn the lock off at the next
  # apply. Stop the plan instead: to turn the lock off, set
  # origin_lock_enforced = false on purpose.
  lifecycle {
    precondition {
      condition     = !var.origin_lock_enforced || local.origin_lock_configured
      error_message = "origin_lock_enforced is true but origin_verify_secret is empty. Set the PROD_ORIGIN_VERIFY_SECRET GitHub secret, or set origin_lock_enforced = false to turn the origin lock off."
    }
  }
}

# Origin lock, step 1: once the secret is set, GET /__origin-check through
# Akamai gets a 200 from the load balancer itself, never the app, when Akamai
# sends the header. Confirm that before enforcing the lock.
resource "aws_lb_listener_rule" "origin_check" {
  count        = local.origin_lock_configured ? 1 : 0
  provider     = aws.core_services
  listener_arn = aws_lb_listener.ai_answers_listener.arn
  priority     = 90

  condition {
    path_pattern { values = ["/__origin-check"] }
  }

  condition {
    http_header {
      http_header_name = local.origin_verify_header_name
      values           = local.origin_verify_values
    }
  }

  action {
    type = "fixed-response"
    fixed_response {
      content_type = "text/plain"
      message_body = "Origin header verified"
      status_code  = "200"
    }
  }

  tags = merge(var.default_tags, {
    CostCentre = var.billing_code
  })
}

# Origin lock, step 2: forward only requests that carry the header. Everything
# else falls through to the listener's 403.
resource "aws_lb_listener_rule" "origin_verified" {
  count        = local.origin_lock_enforced ? 1 : 0
  provider     = aws.core_services
  listener_arn = aws_lb_listener.ai_answers_listener.arn
  priority     = 100

  condition {
    http_header {
      http_header_name = local.origin_verify_header_name
      values           = local.origin_verify_values
    }
  }

  action {
    type             = "forward"
    target_group_arn = aws_lb_target_group.ai_answers.arn
  }

  tags = merge(var.default_tags, {
    CostCentre = var.billing_code
  })
}

# Forward alternate hostname → same target group (prod only when provided)
resource "aws_lb_listener_rule" "https_reponses" {
  provider     = aws.core_services
  listener_arn = aws_lb_listener.ai_answers_listener.arn
  priority     = 110

  condition {
    host_header { values = [local.secondary_host] }
  }

  # With the origin lock enforced, this hostname needs the header too, or it
  # would be a way around the lock.
  dynamic "condition" {
    for_each = local.origin_lock_enforced ? [1] : []
    content {
      http_header {
        http_header_name = local.origin_verify_header_name
        values           = local.origin_verify_values
      }
    }
  }

  action {
    type             = "forward"
    target_group_arn = aws_lb_target_group.ai_answers.arn
  }
  tags = merge(var.default_tags, {
    CostCentre   = var.billing_code
    ForceRefresh = "2025-08-14"
  })
}

resource "aws_lb_target_group" "ai_answers" {
  provider             = aws.core_services
  name                 = var.product_name
  port                 = 3001
  protocol             = "HTTP"
  protocol_version     = "HTTP1"
  target_type          = "ip"
  deregistration_delay = 30
  vpc_id               = var.vpc_id

  health_check {
    enabled             = true
    interval            = 60
    path                = "/health"
    timeout             = 30
    healthy_threshold   = 2
    unhealthy_threshold = 2
  }

  tags = merge(var.default_tags, {
    CostCentre   = var.billing_code
    ForceRefresh = "2025-08-14"
  })
}