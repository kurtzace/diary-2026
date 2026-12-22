---
name: java-validate
description: Validate Java changes using the project's Gradle or Maven wrapper, unit tests, static checks, and packaging or isolated integration tier.
---

# Validate a Java change

Use this skill after implementation. Inspect the build scripts and project guidance to identify the canonical checks and supported Java version.

## Workflow

1. Run focused JUnit tests, then the project's normal unit-test task.
2. Run configured formatting, static analysis, and compilation checks that cover the changed code.
3. Run the standard packaging/assembly task when the change can affect wiring, resources, or packaging.
4. Run integration tests only when the repository provides a self-contained tier with documented prerequisites and safe test data. Do not connect tests to production services or use production credentials.
5. Report exact commands and outcomes. If a command fails, inspect the failure and report relevant output; do not retry blindly or claim success for a skipped tier.

## Completion

State what passed, what was skipped, and why. Distinguish code failures from unavailable local prerequisites without misrepresenting either result.
