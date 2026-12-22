# Agent guidance for Clojure projects

Use this guide as a portable starting point. Follow the project's Clojure and ClojureScript versions, build tool, and established namespace conventions.

## Work safely

- Read the namespace, dependency configuration, and nearby tests before editing. Keep changes focused and preserve public function behavior.
- Prefer pure functions for domain logic and isolate I/O at clear boundaries.
- Use immutable data transformations and standard collection functions. Make state changes explicit and narrow.
- Validate data entering the system and return errors in the shape expected by callers. Avoid silently dropping malformed values.
- Keep secrets out of source, logs, and test fixtures. Use parameterized queries and safe serialization.

## Clojure practices

- Use descriptive, idiomatic kebab-case names and keep namespaces cohesive.
- Prefer small functions with clear argument and return contracts. Use destructuring where it improves readability, not to hide required fields.
- Use `let` for local bindings and avoid deeply nested conditionals; consider `cond`, `case`, or a small helper when they make branches clearer.
- Use `with-open` or the appropriate resource helper for closeable resources.
- Keep macros for cases where they provide a meaningful language abstraction; ordinary functions are easier to compose and debug.
- Treat specs or schemas as useful validation tools where adopted, but do not assume compile-time declarations validate runtime input automatically.

## Verification

- Run focused tests and the configured formatter or static checks.
- Test transformations with representative, boundary, and malformed data. Prefer deterministic tests without external services.
- Check namespace loading and public function compatibility after changing shared code.

