variable "hosted_zone_id" {
  description = "The hosted zone ID to create DNS records in"
  type        = string
}

variable "hosted_zone_name" {
  description = "Route53 hosted zone ID that will hold our DNS records"
  type        = string
}

variable "vpc_id" {
  description = "The VPC id of the url shortener"
  type        = string
}

variable "vpc_cidr_block" {
  description = "IP CIDR block of the VPC"
  type        = string
}

variable "vpc_public_subnet_ids" {
  description = "Public subnet ids of the VPC"
  type        = list(string)
}



variable "alternate_zone_id" {
  description = "Hosted zone ID for the alternate domain (if any)"
  type        = string
  default     = ""
}

# Origin lock: Akamai sends this secret in an X-Origin-Verify header on every
# request it forwards here, and the load balancer only accepts requests that
# carry it. Rollout: docs/architecture/infrastructure-diagram.md
variable "origin_verify_secret" {
  description = "Secret Akamai sends in the X-Origin-Verify header (hex, at most 128 characters). Comma-separate two values while rotating. Empty, the default, turns the origin lock off."
  type        = string
  default     = ""
  sensitive   = true
}

variable "origin_lock_enforced" {
  description = "Refuse (403) every request without a valid X-Origin-Verify header. Set to true only after GET /__origin-check returns 200 through Akamai. Has no effect while origin_verify_secret is empty."
  type        = bool
  default     = false
}
