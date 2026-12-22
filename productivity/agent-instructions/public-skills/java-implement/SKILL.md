---
name: java-implement
description: Implement focused Java changes in the correct application layer while preserving API and data contracts, resource safety, and project conventions.
---

# Implement a Java change

Use this skill when the requested behavior is clear and code changes are needed. Read the project's `AGENTS.md`, build configuration, and relevant architecture notes first.

## Workflow

1. Locate the owning layer: transport/command entry, service or domain logic, repository, remote client, mapper, or configuration.
2. Make the smallest change that preserves existing public contracts and supported Java compatibility.
3. Validate inputs at boundaries, use bound parameters, keep transaction and resource lifetimes explicit, and avoid logging sensitive data.
4. Add focused JUnit tests for behavior and meaningful branches. Use mocks for unit-level collaborators and the repository's established isolated integration tools for data or HTTP boundaries.
5. Do not alter generated outputs, broad dependency versions, or unrelated modules as incidental cleanup.

## Handoff

Summarize the behavior and layer changed, compatibility considerations, tests added, and checks to run. Do not claim build or test success without execution evidence.
