# Agent guidance for Terraform projects

Use this guide for Terraform and HCL infrastructure code. Follow the project's required Terraform and provider versions and its module conventions.

## Work safely

- Read the root module, provider constraints, variables, outputs, and relevant module documentation before editing.
- Keep plans small and explain resource changes. Preserve stable resource addresses and data unless a migration is part of the task.
- Do not put secrets in configuration, state outputs, examples, or logs. Mark sensitive values appropriately, while recognizing that sensitivity flags do not remove values from state.
- Give resources least privilege and narrow network exposure. Avoid public access unless the requirement explicitly calls for it and the design is approved.
- Pin provider versions according to repository policy and commit lock-file changes when required by the workflow.

## Terraform practices

- Prefer reusable modules with clear inputs and outputs, but do not create abstractions for a single trivial use without a benefit.
- Use stable `for_each` keys for long-lived resources. Avoid index-based identities when the collection can change order.
- Add variable types, descriptions, and validation for meaningful constraints. Use preconditions or postconditions for important invariants where supported.
- Keep computed values derived from resource outputs instead of duplicating configuration.
- Use lifecycle rules carefully; prevent-destroy or ignore-changes settings can conceal drift or block legitimate changes.
- Make provider, region, and backend assumptions explicit without embedding account credentials.

## Verification

- Run formatting, initialization with the intended lock behavior, validation, and a plan using the project's approved credentials and workspace.
- Review the plan for replacements, deletions, privilege expansion, public exposure, and state-address changes.
- Do not apply infrastructure changes unless the task explicitly authorizes deployment.

