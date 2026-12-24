# Agent guidance for Python projects

Use this guide as a portable starting point. Follow the project's supported Python version, dependency manager, formatter, and existing conventions when they are more specific.

## Work safely

- Inspect the package configuration and nearby code before editing. Keep changes focused and preserve documented behavior.
- Separate I/O from core logic where practical. Use small functions with explicit inputs and return values.
- Validate untrusted input at boundaries. Use parameterized database queries and safe serialization; never log secrets or sensitive payloads.
- Avoid global mutable state. Use context managers for files, locks, and other resources that need cleanup.

## Python practices

- Follow the codebase's type annotation style. Add useful annotations to public functions and complex interfaces without obscuring simple code.
- Raise specific exceptions with actionable context. Catch only errors the current layer can handle, and preserve causes with `raise ... from err` when translating errors.
- Prefer standard library tools and established dependencies already in use. Avoid adding a dependency for a small, easily maintained helper.
- Keep imports explicit and modules cohesive. Avoid import-time network access, filesystem mutation, or other surprising side effects.
- Use `pathlib` for filesystem paths and avoid shell-string construction when a subprocess API can accept an argument list.
- Make async boundaries consistent: do not block an event loop with synchronous I/O, and do not introduce async code without an asynchronous requirement.

## Verification

- Run focused tests plus the project's formatter, type checker, and linter when configured.
- Test normal behavior, invalid input, and failure paths. Use temporary directories and controlled fakes instead of depending on a developer's machine or live services.
- Check that tests do not rely on ordering, current time, or network availability unless the test explicitly controls those conditions.

