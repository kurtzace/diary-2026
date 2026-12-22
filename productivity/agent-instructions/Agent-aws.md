# Agent guidance for AWS architecture

Use this guide when designing or reviewing a workload on AWS. Start with the workload's requirements and current infrastructure code; AWS service names are examples, not a service-selection checklist.

## Architecture discovery

- Identify the workload boundary, callers, data flows, deployment environments, account and Region boundaries, and operational owners from the repository and supplied requirements.
- Establish workload needs before choosing services: traffic shape, latency, data classification, availability, recovery objectives, retention, compliance constraints, and operational capacity.
- Do not invent availability, RTO/RPO, retention, throughput, or cost targets. Record them as open decisions when the requirements do not provide them.
- Compare managed and self-managed options against the actual workload, including failure behavior, operating burden, portability needs, and cost drivers.
- Write down important trade-offs and assumptions. Use an architecture decision record for decisions with lasting impact.

## Security and boundaries

- Prefer workload roles and temporary credentials with least-privilege permissions. Review trust policies, resource policies, conditions, and cross-account access together.
- Map ingress and egress paths. Review public exposure, security-group rules, private connectivity, and service endpoints against the intended data flow.
- Protect sensitive data in transit and at rest. Keep keys and secrets in managed secret/key systems, restrict who can use them, and define rotation and recovery expectations.
- Treat infrastructure code, state, plans, logs, and deployment outputs as potentially sensitive. Do not commit credentials or expose account identifiers unnecessarily.

## Service-specific design checks

- **Compute:** choose EC2, ECS, EKS, or Lambda based on runtime, scaling, startup, state, and operational needs. Make concurrency, capacity, health checks, and shutdown behavior explicit.
- **Relational and key-value data:** compare RDS/Aurora and DynamoDB against access patterns, consistency, scaling, backup, and recovery needs. Review schema and index changes separately from service topology.
- **Queues and events:** for SQS, consider at-least-once delivery, idempotent consumers, processing duration versus visibility timeout, DLQ policy, and safe redrive. For SNS, review filter and subscriber changes as routing changes.
- **Object storage:** for S3, review versioning, lifecycle expiry, replication, encryption, and bucket/resource policies together. Consider storage growth and deletion recovery when changing lifecycle rules.
- **Keys and networking:** review KMS key-policy and grant effects, rotation and recovery; review VPC routes, NAT, endpoints, subnets, and security-group changes for reachability and cost effects.

## Reliability and operations

- Map failure domains and dependencies across Availability Zones and Regions. Design failover and failback around the workload's stated recovery objectives and data consistency requirements.
- Define how backups, point-in-time recovery, replication, and restore tests meet the required recovery behavior; replication alone is not a backup strategy.
- Review deployment ordering, configuration propagation, health signals, rollback scope, and safe handling of partial rollout states.
- Include logs, metrics, traces, alarms, quotas, capacity headroom, and cost signals for the failure and scaling modes the design introduces.
- Evaluate the design against the [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html) in context. Raise findings tied to the proposed change rather than generic recommendations.

## Review deliverable

Provide a context and data-flow diagram, the chosen services and alternatives considered, trust and network boundaries, failure and recovery behavior, cost/capacity assumptions, rollout and rollback approach, and unresolved requirements. Link to authoritative service documentation for details that change over time.

## Reference documentation

- [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html)
- [IAM security best practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)
- [SQS visibility timeout](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html)
- [S3 Versioning](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html)

