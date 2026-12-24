---
name: react-validate
description: Validate a React change using the repository's own test, type-check, lint, and build scripts, with focused UI and mock-state coverage.
---

# Validate a React change

Use this skill after implementation. Read the package scripts and follow the repository's documented validation tier; do not invent commands from another project.

## Workflow

1. Run focused tests for changed behavior, then the relevant broader test suite when practical.
2. Run configured type-check, lint, formatting check, and production build commands that cover the changed files.
3. For UI behavior, verify route entry, accessible names and keyboard behavior, and relevant loading, empty, success, and error states through controlled mocks.
4. Use browser or integration checks only when required by the change and available in the project. Keep real credentials and production data out of validation.
5. Report each command and outcome accurately. Include concise failure evidence and a likely cause; do not hide or relabel a failed check.

## Completion

State what was validated, what was not run, and any remaining risk. A passing unit test does not prove a production integration or visual theme works unless that behavior was exercised.
