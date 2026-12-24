# Agent guidance for TypeScript projects

Use this guide as a portable starting point. Follow the repository's TypeScript version, compiler options, runtime target, and established conventions when they are more specific.

## Work safely

- Read `tsconfig` and package scripts before editing. Treat compiler strictness and module settings as part of the project's contract.
- Keep changes focused, preserve API behavior, and model external data as unknown until it has been validated.
- Validate input at system boundaries. Types do not validate JSON, network responses, environment variables, or database values at runtime.
- Avoid logging secrets and sensitive values. Use parameterized database operations and safe DOM APIs.

## TypeScript practices

- Prefer precise types over `any`. Use `unknown` at untrusted boundaries, then narrow with validation or type guards.
- Prefer unions and discriminated unions for finite states. Use generics when they express a real relationship between inputs and outputs.
- Avoid type assertions that merely silence errors. If an assertion is required at an integration boundary, document the invariant and validate it where practical.
- Use `readonly` for values that should not be mutated, and keep optional properties distinct from properties that can be explicitly `undefined` when that distinction matters.
- Let inference handle straightforward local variables; annotate public APIs and complex shapes where it helps readers and callers.
- Keep runtime logic independent from type-only constructs. A type declaration does not replace runtime validation.

## Verification

- Run the configured compiler, tests, linter, and formatter for changed code.
- Test invalid and incomplete external data, state transitions, and async error paths.
- Check that exported types remain compatible with callers and that generated declarations or clients are updated only through the documented process.

