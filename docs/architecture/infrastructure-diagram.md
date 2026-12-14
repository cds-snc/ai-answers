# Infrastructure Diagram

This diagram represents the infrastructure state including the proposed Redis and S3 additions.

```mermaid
graph TD
    User((User)) -->|HTTPS| Akamai[Akamai <br/> CDN + allowlist]
    Akamai -->|HTTPS + X-Origin-Verify| ALB
    Direct((Direct caller)) -.->|403| ALB
    
    subgraph AWS_Cloud [AWS Cloud]
        subgraph VPC [VPC]
            
            subgraph Public_Subnets [Public Subnets]
                ALB[Application Load Balancer]
            end
            
            subgraph Private_Subnets [Private Subnets]
                ECS[ECS Service <br/> Node.js App]
                
                subgraph Database [Database Security Group]
                    DocDB[(DocumentDB <br/> MongoDB Compatible)]
                end
                
                
                subgraph Redis_Infra [Redis Security Group]
                    Redis[(ElastiCache Redis <br/> Single Node t3.micro)]:::new
                end
            end
            
            VPCE[VPC Gateway Endpoint <br/> S3]:::new
        end
        
        S3[S3 Bucket <br/> 'product-env-storage']:::new
        Bedrock[Amazon Bedrock <br/> Foundation Models]:::model
        ECR[Elastic Container Registry]
        CW[CloudWatch Logs]
    end

    subgraph Azure_Cloud [Azure Cloud]
        AzFoundry[Azure AI Foundry <br/> OpenAI Models]:::model
    end
    
    subgraph External_Search [External Search Services]
        Google[Google Custom Search]:::search
        CanadaCA[Canada.ca Search]:::search
    end
    
    %% Traffic Flows
    ALB -->|Port 3000| ECS
    ECS -->|Mongoose| DocDB
    
    %% New Connections
    ECS -->|Port 6379| Redis
    ECS -->|HTTPS| VPCE
    VPCE -->|Private Route| S3
    ECS -->|AWS SDK| Bedrock
    ECS -->|HTTPS| AzFoundry
    ECS -->|HTTPS| Google
    ECS -->|HTTPS| CanadaCA
    
    %% Supporting Services
    ECS -.->|Pull Image| ECR
    ECS -.->|Logs| CW

    %% Legend / Styling
    classDef default fill:#f9f9f9,stroke:#333,stroke-width:1px;
    classDef new fill:#d4edda,stroke:#28a745,stroke-width:2px,color:#000;
    classDef model fill:#e1f5fe,stroke:#039be5,stroke-width:2px,color:#000;
    classDef search fill:#fff9c4,stroke:#fbc02d,stroke-width:2px,color:#000;
    
    linkStyle default stroke:#333,stroke-width:1px;
```

### Components
1.  **Current Infrastructure**:
    *   **ECS & Load Balancer**: Standard web application setup.
    *   **DocumentDB**: The primary persistent store in the private subnet.
2.  **Redis**:
    *   Adds an **ElastiCache Redis Cluster** (Single Node, `cache.t3.micro`).
    *   Includes a dedicated **Security Group** and **Subnet Group** (in private subnets).
    *   Configured for cost savings (no snapshots).
3.  **S3 Storage**:
    *   Adds a private **S3 Bucket** named `{product}-{env}-storage`.
    *   configured with default server-side encryption (AES256) and public access blocking.
    *   **VPC Gateway Endpoint**: Enables private access from ECS to S3 without using the public internet.
    *   Includes a lifecycle rule to expire objects after 90 days.
4.  **Model Providers**:
    *   **Amazon Bedrock**: Accessed via AWS SDK/Role assumption for Foundation Models.
    *   **Azure AI Foundry**: Accessed via HTTPS using API keys for OpenAI Models.
5.  **External Search Services**:
    *   **Google Custom Search**: Provided through Google Cloud Search API for external web context.
    *   **Canada.ca Search**: Hits the Canada.ca search API for authoritative government content.

### Origin lock (Akamai to load balancer)

Production traffic comes through Akamai. Akamai adds a secret `X-Origin-Verify` header to every
request it forwards, and the load balancer only accepts requests that carry it
(`terragrunt/aws/load_balancer/`).

The lock is off until both inputs are set. Only production passes a secret.

**Current state:** on in production since v1.218.1 (December 4, 2026). A direct request to the
load balancer's DNS name gets a 403.

| Input | Set in | Effect |
|---|---|---|
| `origin_verify_secret` | GitHub secret `PROD_ORIGIN_VERIFY_SECRET`, passed as `TF_VAR_origin_verify_secret` by the production Terraform workflows | Adds `GET /__origin-check`, answered with a 200 by the load balancer itself when the header is present. Nothing else changes. |
| `origin_lock_enforced` | `terragrunt/env/production/load_balancer/terragrunt.hcl` | With the secret set, forwards only requests that carry the header. Everything else gets a 403. |

Production Terraform applies on each release (`tf_apply_production.yml`), so each step below
takes effect at the next release.

1. Generate the secret with `openssl rand -hex 32`. Hex avoids `*` and `?`, which the load
   balancer treats as wildcards in header values. The match ignores case.
2. In Akamai, add the request header `X-Origin-Verify: <secret>` to every request sent to the
   origin, for both hostnames. Activate it on the Akamai staging network, then production.
3. Add the GitHub secret `PROD_ORIGIN_VERIFY_SECRET` with the same value.
4. After the release, from an allowlisted network, request
   `https://ai-answers.alpha.canada.ca/__origin-check?nocache=1` and the same path on
   `reponses-ia.alpha.canada.ca`. Both must return `Origin header verified`. A 404 means Akamai
   is not sending the header yet: stop here.
5. Set `origin_lock_enforced = true` in its own PR. After that release, check that the site
   works through Akamai and that a direct request to the load balancer's DNS name gets a 403.

The load balancer's health checks go straight to the tasks, so the lock does not affect them.
Do not log request headers wholesale: this one carries the secret.

**Rotate:** set the GitHub secret to `old,new` and release; switch Akamai to `new` and repeat
step 4; then set the secret to `new` and release.

**Roll back:** set `origin_lock_enforced = false`. It takes effect at the next production apply.
In an emergency, someone with production AWS access can run `terragrunt apply` in
`terragrunt/env/production/load_balancer` with `-var origin_lock_enforced=false`. An empty secret
alone does not turn the lock off: with `origin_lock_enforced = true` the plan fails, so a lost
GitHub secret stops the release instead of reopening the load balancer.
