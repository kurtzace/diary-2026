---
name: react-implement
description: Implement focused React features or fixes while preserving routing, state ownership, accessible behavior, and the project's existing component and test conventions.
---

# Implement a React change

Use this skill after the requested behavior is clear. Read the project's React guide and architecture entry points before editing.

## Workflow

1. Trace the target route or component and identify the existing API, query, store, and mock conventions.
2. Keep the change within the owning feature. Reuse shared components only when their responsibility genuinely matches.
3. Keep server state in the existing query/cache layer, shared UI state in the established client store, and transient state local. Do not mirror server data into another mutable store.
4. Implement semantic, keyboard-usable UI with explicit loading, empty, success, and recoverable error states. Use the project's design system; do not add or replace libraries as incidental cleanup.
5. Add or update focused tests for behavior and use the existing mock seam. Cover boundary/error states that the change introduces.

## Handoff

Summarize behavior changed, important state or API decisions, tests added, and any checks still needed. Avoid claiming visual or browser verification unless it was actually performed.
