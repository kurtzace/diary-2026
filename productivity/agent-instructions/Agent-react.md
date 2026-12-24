# Agent guidance for React projects

Use this guide alongside the JavaScript or TypeScript guide used by the project. Follow the installed React version, router, state tools, and local component conventions.

## Example stack

Treat this as a menu of common choices, not a dependency mandate: React with JavaScript or TypeScript, a router such as React Router, a server-state library such as TanStack Query, a small client-state store such as Zustand when shared state is needed, Material UI for components, Jest with React Testing Library, and MSW for network-level mocks. Sass or CSS Modules can support local styling. Use the versions and tools already present in the project; do not add every option by default.

## Entry points and structure

For a Create React App project, start at its standard files:

- `public/index.html` is the HTML shell.
- `src/index.js` or `src/index.tsx` mounts the React tree.
- `src/App.js` or `src/App.tsx` is the conventional top-level app component.
- `src/setupTests.js` or `src/setupTests.ts` is the conventional Jest setup file when present.

CRA does not prescribe a router, state library, or feature architecture. A maintainable app may organize code under `src/app/` for providers and route composition, `src/features/<feature>/` for feature pages and behavior, `src/components/` for truly shared UI, `src/hooks/`, `src/services/` or `src/api/`, `src/store/`, and colocated tests. Keep the structure proportionate to the project and inspect its actual scripts and configuration before assuming it still uses CRA.

## Architecture and state

- Compose the app at the root: global providers, router, shared layout, then feature routes and pages.
- Keep page-specific behavior close to its feature. Extract shared code only when multiple features use the same behavior or contract.
- Treat API responses as server state. A query cache should own fetching, cache lifetime, refetching, and request status.
- Use a client store for cross-page UI state that is not already represented by the URL or server cache. Keep local form and temporary interaction state in the component where possible.
- Avoid storing a second mutable copy of query data. Derive display values from the cache and explicit UI state.

## Mocks

- Prefer network-boundary mocks such as MSW so application code uses the same request path in tests and local development.
- Keep fixtures small, named for the scenario, and shaped like the public API contract. Include empty, delayed, and error responses where they drive meaningful UI states.
- Avoid real credentials and live-service calls in tests. Keep mutable mock behavior isolated and reset it between tests.

## Component design

- Prefer small components with clear responsibilities. Keep rendering declarative and move reusable or complex behavior into focused hooks or utilities.
- Use function components and hooks for new code unless the project requires another pattern. Keep hook calls unconditional and at the top level.
- Derive values from props and state instead of duplicating them. Keep state as close as practical to the components that own it.
- Use stable, meaningful keys for lists. Do not use array indexes when items can be reordered, inserted, or removed.
- Keep effects for synchronization with external systems. Do not use an effect for values that can be calculated during render or for event handling that belongs in an event handler.
- Avoid unnecessary memoization. Add memoization when profiling or a clear expensive calculation or referential-stability requirement supports it.

## Accessible interface behavior

- Use semantic HTML and native controls where appropriate. Associate labels with controls, expose useful names and descriptions, and support keyboard interaction.
- Represent loading, empty, success, and error states clearly. Preserve user input when a recoverable request fails.
- Use a coherent component library or design system already selected by the project. For Material UI projects, use its documented components and theme customization rather than scattering one-off styles; see [Material UI](https://mui.com/material-ui/) and [theming](https://mui.com/material-ui/customization/theming/).
- Do not assume a library component guarantees accessibility in every composition. Check focus order, labels, contrast, and screen-reader behavior in the complete interaction.

## Verification

- Test user-visible behavior through roles, labels, and outcomes rather than implementation details.
- Cover keyboard interaction, validation, empty/loading/error states, and important responsive layouts.
- Run the repository's tests, lint, type check, and production build as appropriate. Keep network-dependent behavior behind controlled test boundaries.

