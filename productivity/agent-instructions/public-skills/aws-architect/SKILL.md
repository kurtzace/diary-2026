---
name: aws-architect
description: Design or review AWS workload architecture from repository and product requirements, including service boundaries, IAM, networking, data, reliability, operations, and cost trade-offs.
---

# Architect an AWS workload

Use this skill for an AWS architecture proposal or a meaningful change to AWS resources. Read the repository's infrastructure code and local instructions first. Do not infer account, Region, production topology, or service targets from a service name.

## Workflow

1. **Establish scope.** Trace the workload, callers, data flows, infrastructure modules, deployment stages, account/Region boundaries, and operational owner. Separate existing architecture from the change being proposed.
2. **Gather requirements.** Confirm data sensitivity, traffic and latency needs, availability, recovery objectives, retention, compliance constraints, and cost/operational limits. Mark missing values as open questions; never invent them.
3. **Map the design.** Show compute, data stores, queues/events, network boundaries, identities, secrets/keys, observability, and external dependencies. Use the smallest diagram that makes trust and failure boundaries clear.
4. **Evaluate relevant risks.** Review only services and paths the change touches. Consider least-privilege identity and trust, public/cross-account access, AZ/Region failure, replication and consistency, backup/restore, retries and idempotency, queue visibility/DLQ/redrive, capacity and quotas, deployment ordering, rollback, and cost.
5. **Compare options.** Explain why the proposed service and topology fit the requirements; include meaningful alternatives and their trade-offs. Prefer managed services when they reduce operational burden and satisfy constraints, but do not select them by default.
6. **Make it actionable.** Return the architecture view, decisions and assumptions, failure/recovery behavior, operational signals, rollout/rollback approach, unresolved questions, and focused validation evidence.

## Guardrails

- Keep account IDs, private endpoints, credentials, organization names, and production-only values out of public output.
- Do not turn every AWS best practice into a finding. Tie recommendations to requirements or the changed resource.
- Treat infrastructure plans as evidence of actual resource scope. Call out replacements, deletes, permission expansion, public exposure, and irreversible data effects.
- Check current AWS service documentation when behavior, limits, or pricing matters; link to the source and state any assumptions.

## Useful references

- [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html)
- [IAM security best practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)
- [SQS visibility timeout](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html)
- [S3 Versioning](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html)
