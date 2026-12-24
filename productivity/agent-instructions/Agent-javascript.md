# Agent guidance for JavaScript projects

Use this guide as a portable starting point. Follow the repository's runtime target, module system, package manager, lint rules, and existing conventions when they are more specific.

## Work safely

- Read the package scripts and adjacent code before editing. Keep changes focused and preserve observable behavior.
- Prefer small, composable functions and explicit dependencies. Avoid hidden global state and surprising work during module loading.
- Validate external input and handle rejected promises. Avoid logging credentials, tokens, or sensitive user data.
- Use parameterized database operations and safe DOM APIs. Do not build HTML from untrusted strings.

## JavaScript practices

- Match the configured ECMAScript target and module format; do not assume the newest runtime features are available.
- Use `const` by default and `let` for reassignment. Avoid `var` in new code unless local conventions require it.
- Prefer strict equality, explicit return paths, and descriptive names. Keep mutation local and visible.
- Handle async work with `async`/`await` where it improves clarity. Await important operations and make cancellation, timeout, and error behavior explicit.
- Avoid floating promises and broad catch blocks that hide errors. When an error is handled, give the caller a clear result or useful context.
- Use `Map` or `Set` when their semantics fit better than plain objects or arrays. Avoid changing shared objects in place unless that is the established contract.

## Verification

- Run the project's focused tests and configured lint, formatting, and build checks.
- Cover edge cases, asynchronous failures, and user-visible behavior. Keep tests isolated from real networks and wall-clock timing.
- Inspect generated output only when the project expects generated files to be updated; do not hand-edit build artifacts.

