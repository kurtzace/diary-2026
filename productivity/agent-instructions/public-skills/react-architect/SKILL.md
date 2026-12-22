---
name: react-architect
description: Map a React application's entry points, component boundaries, routing, state ownership, API flow, and test seams before a structural or cross-feature change.
---

# Architect a React application

Use this skill when a task needs architecture discovery, a cross-feature design, or a reusable project map. Start from the project's actual package scripts and configuration. If it is Create React App, use its conventional files as initial landmarks: `public/index.html`, `src/index.js` or `src/index.tsx`, `src/App.js` or `src/App.tsx`, and `src/setupTests.js` or `src/setupTests.ts`. Verify they exist; do not assume a customized project still uses CRA.

## Workflow

1. Identify the runtime, React version, bundler, scripts, router, component library, query/cache library, client store, and test tools from manifests and source.
2. Trace one user-visible flow from app mount through providers and route, feature/page, hooks or API client, and data rendering.
3. Map ownership: URL state, server state, shared client state, and component-local state. Recommend one source of truth for each value.
4. Locate mock and test seams. Prefer network-boundary mocks that preserve request and response contracts; note how fixtures are reset between cases.
5. Propose the smallest architecture change that satisfies the task. Name affected boundaries and compatibility risks, and keep optional tooling clearly optional.

## Reference structure

A common, optional layout is `src/app/` for root providers and route composition, `src/features/<name>/` for feature pages and behavior, `src/components/` for cross-feature UI, `src/hooks/`, `src/api/` or `src/services/`, `src/store/`, and colocated tests. Do not reorganize a project to match this layout unless the task requires it.

Keep API data in the project's query cache. Use a client store only for shared UI state that is not better represented by the URL, query cache, or local component state. With a Material UI project, consult the official [component](https://mui.com/material-ui/) and [theming](https://mui.com/material-ui/customization/theming/) docs for current APIs.

## Deliverable

Return a short architecture map, the verified entry points, state and mock ownership, and a change proposal with key tradeoffs. Mark unknowns as unknown rather than inferring them from folder names.
