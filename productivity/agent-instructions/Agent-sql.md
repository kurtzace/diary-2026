# Agent guidance for SQL projects

Use this guide for schema, query, and migration work. Follow the target database's dialect, version, and migration framework.

## Query safety

- Bind values through the database driver or query builder. Never concatenate untrusted values into SQL.
- Allowlist identifiers such as table names, column names, and sort directions when they must be selected dynamically; bind parameters generally cannot represent identifiers.
- Select only the data needed. Scope reads and writes to the intended tenant, owner, or partition where the data model requires it.
- Use explicit columns in durable queries instead of relying on `SELECT *` or positional assumptions.
- Review query plans and indexes for large or latency-sensitive paths. Do not add an index without considering write cost and existing indexes.

## Schema and transaction practices

- Make migrations explicit, ordered, and compatible with the application's rollout sequence.
- Consider lock duration, table size, backfill cost, and rollback strategy before changing large tables.
- Use transactions where multiple operations must succeed or fail together. Keep transaction scope short and define isolation expectations where correctness depends on them.
- Add appropriate constraints for invariants that the database can enforce. Consider nullability, uniqueness, foreign keys, and default behavior deliberately.
- Treat destructive changes and data transformations as high-impact; preserve data and document operational prerequisites.

## Verification

- Validate syntax against the intended dialect and run migration checks in a disposable or isolated environment.
- Test expected results, empty sets, duplicate or invalid values, and transaction rollback behavior.
- Review query plans for performance-sensitive changes and check compatibility with existing application versions.

