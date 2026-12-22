# Agent guidance for Groovy projects

Use this guide as a portable starting point. Follow the project's Groovy and JVM versions, build tool, framework, and established style.

## Work safely

- Inspect the build configuration and nearby Java or Groovy code before editing. Keep the change focused and compatible with the configured runtime.
- Keep domain logic separate from framework wiring and I/O where practical.
- Validate untrusted input and use parameterized database operations. Do not log secrets or sensitive payloads.
- Use resource-safe constructs such as `withCloseable` for closeable resources.

## Groovy practices

- Prefer explicit types at public boundaries and where inference would be unclear; use dynamic typing only when it improves the design.
- Use Groovy collection operations when they make intent clearer, but avoid long chains that obscure intermediate values or error handling.
- Be deliberate about null behavior, truthiness, coercion, and overloaded operators; these can make concise code behave unexpectedly.
- Keep closures short and name reusable behavior. Avoid closures with hidden side effects when a named method is clearer.
- Follow the project's conventions for Java interoperability, package structure, and generated code.

## Verification

- Run focused tests and the configured compile, lint, and formatting checks.
- Test null, empty, invalid, and boundary inputs as well as expected behavior.
- Check compatibility at Java/Groovy API boundaries and ensure exceptions are not swallowed.

