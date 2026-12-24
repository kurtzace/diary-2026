# Agent guidance for Java projects

Use this guide as a portable starting point. Follow the repository's build files, formatter, supported Java release, and existing conventions when they are more specific.

## Example stack and entry points

Common service stacks pair Java with Gradle or Maven, Spring Boot when an HTTP service is needed, JUnit for tests, and Mockito for isolated collaborators. Use Testcontainers or HTTP stubs only when the repository already has a suitable integration-test tier. These are examples; preserve the project’s actual framework and dependency choices.

For a Spring Boot service, begin at the class annotated with `@SpringBootApplication` and its `main` method. Typical source roots are `src/main/java`, `src/main/resources`, and `src/test/java`. A conventional package layout may include `controller/` for transport, `service/` for business operations, `repository/` for persistence, `client/` for remote calls, `model/` or `dto/` for data contracts, `config/` for framework configuration, and `exception/` for error mapping. Non-Spring applications should use their actual entry point and structure.

## Architecture and workflow

- Trace behavior from the entry point through transport, domain/service, and persistence or client boundaries before selecting a layer.
- Keep controllers thin: parse and validate transport input, call a service, and map the result to the public response contract.
- Keep business rules in services and persistence details in repositories. Use interfaces at boundaries when they improve isolation or testability.
- Keep request/response DTOs separate from persistence entities when their lifecycles or compatibility needs differ.
- Put configuration in the framework’s supported configuration mechanism and bind it to typed objects where practical.
- For persistence, use bound parameters, explicit transaction boundaries, and tests that do not require production data.

## Java project skills

The [public Java skills](public-skills/java-architect/SKILL.md) provide reusable `architect`, `implement`, and `validate` workflows. They are version-neutral and defer to the project’s build and runtime configuration.

## Work safely

- Read the nearby code and project configuration before changing behavior. Keep changes focused and preserve public APIs unless the task calls for a change.
- Prefer clear, small types and methods. Use immutability where practical, and make dependencies explicit rather than hiding work in static state.
- Validate input at system boundaries. Keep business rules out of transport and persistence code when that improves testability.
- Use parameterized database operations, safe serialization, and established cryptographic libraries. Never log secrets or sensitive payloads.

## Java practices

- Match the project's Java language level and use only APIs available at that level.
- Use `try`-with-resources for closeable resources and preserve interrupt status when handling `InterruptedException`.
- Prefer descriptive names, explicit access levels, and standard collection interfaces. Avoid premature abstractions and unnecessary inheritance.
- Use `Optional` for an explicitly optional return value where it makes the contract clearer; do not use it as a field or method parameter by default.
- Keep nullability and error behavior visible in method contracts. Do not catch broad exceptions merely to continue silently.
- Use records, sealed types, or newer language features only when supported by the configured Java release and consistent with the project.

## Verification

- Run the repository's focused unit tests and formatter or static checks for changed code.
- Add or update tests for observable behavior, boundary conditions, and regressions. Keep tests deterministic and independent of external services where possible.
- Review compatibility, resource cleanup, concurrency behavior, and error paths before finishing.

