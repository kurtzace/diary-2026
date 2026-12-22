---
name: java-architect
description: Map a Java application's entry point, package boundaries, request or job flow, persistence and client seams, configuration, and test strategy before a structural change.
---

# Architect a Java application

Use this skill for architecture discovery or a cross-layer design. First inspect the supported Java release, Gradle or Maven configuration, source roots, framework, and existing tests.

## Workflow

1. Locate the executable entry point. In Spring Boot, this is typically the class annotated with `@SpringBootApplication` and its `main` method; other applications may start from a CLI, servlet container, worker, or framework-specific bootstrap.
2. Trace a representative operation from entry point or transport adapter through validation, business service, persistence or remote client, mapping, and response/error handling.
3. Map package ownership. Typical boundaries include controller/adapter, service/domain, repository, client, model/DTO, configuration, and exception handling; use the project's real names.
4. Identify public contracts, transaction boundaries, configuration sources, resource lifecycle, and external dependencies that constrain the design.
5. Propose a small change at the correct layer, including compatibility and test seams. Prefer unit-testable business logic and controlled persistence/HTTP integration tests.

## Deliverable

Return the verified entry point, a concise flow and package map, relevant contracts, and the proposed change with risks. Do not copy environment names, credentials, private endpoints, or organization-specific rules into public documentation.
