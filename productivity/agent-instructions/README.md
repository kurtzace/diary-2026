# Practical Agent Instructions for Any Codebase

AI coding agents work best when a repository tells them how to make a safe, reviewable change. A short `AGENTS.md` can establish that context: how to inspect a project, where conventions live, which checks matter, and what risks deserve attention.

![Overview of project discovery, architecture, implementation, validation, language guides, and reusable skills](diagrams/agent-guide-overview.png)

## Quick-access grid

Use these guides as portable starting points. Each link is relative to this blog file.

| Language / framework guides | What they cover | Link |
|---|---|---|
| Java | JVM practices, service boundaries, tests | [Agent-java.md](Agent-java.md) |
| Python | Types, resource handling, testable I/O | [Agent-python.md](Agent-python.md) |
| JavaScript | Async behavior, runtime boundaries, tests | [Agent-javascript.md](Agent-javascript.md) |
| TypeScript | Runtime validation, types, API compatibility | [Agent-typescript.md](Agent-typescript.md) |
| React | CRA entry points, architecture, state, mocks | [Agent-react.md](Agent-react.md) |
| Clojure | Pure functions, immutable data, namespaces | [Agent-clojure.md](Agent-clojure.md) |
| Groovy | JVM integration, typing, closures, tests | [Agent-groovy.md](Agent-groovy.md) |
| Shell | Safe arguments, cleanup, portability | [Agent-shell.md](Agent-shell.md) |
| Terraform | Modules, state safety, plan review | [Agent-terraform.md](Agent-terraform.md) |
| SQL | Query safety, migrations, transactions | [Agent-sql.md](Agent-sql.md) |
| AWS architecture | Workload boundaries, IAM, networking, data, reliability, and operations | [Agent-aws.md](Agent-aws.md) |

| Workflow skills | React | Java |
|---|---|---|
| Architect | [Map entry points, state, routes, and mocks](public-skills/react-architect/SKILL.md) | [Map packages, request flow, and test seams](public-skills/java-architect/SKILL.md) |
| Implement | [Make focused, accessible UI changes](public-skills/react-implement/SKILL.md) | [Change the correct layer and preserve contracts](public-skills/java-implement/SKILL.md) |
| Validate | [Run UI, type, lint, and build checks](public-skills/react-validate/SKILL.md) | [Run tests, static checks, and packaging](public-skills/java-validate/SKILL.md) |

| AWS architecture skill | What it does | Link |
|---|---|---|
| Architect | Maps workload scope, evaluates service-specific risks and trade-offs, and records open requirements | [aws-architect](public-skills/aws-architect/SKILL.md) |

The diagram shows how repository discovery leads to architecture decisions, focused implementation, and evidence-based validation. The language guides and skills support those steps with reusable practices.

The goal is not to write a second handbook. Good agent instructions are concise, specific to the project, and useful at the moment a change is being made. The language guides in this bundle provide a reusable foundation for that work.

## Start with the repository

An agent should first read the project’s own instructions, build configuration, and nearby code. A language guide cannot know a repository’s supported runtime, framework version, formatter, test command, or generated-file policy. Those facts should come from the repository itself.

This makes a good division of responsibility: language guidance describes durable coding practices, while project guidance explains local architecture and workflows. If they disagree, the project’s actual configuration and documented contract should lead.

## Prefer small, explainable changes

Small changes are easier to reason about and review. An agent should identify the behavior that needs to change, trace the relevant call path, and avoid unrelated cleanup. It should preserve public interfaces unless the task requires a change and explain any unavoidable compatibility impact.

Clear boundaries help too. Keep input validation near system edges, isolate I/O from core logic where practical, and make error behavior visible to callers. Avoid abstractions that add indirection without solving a real reuse or testing problem.

## Make safety part of ordinary engineering

Security guidance belongs beside everyday coding guidance. Validate untrusted input, bind SQL parameters, use safe DOM APIs, and keep secrets out of source code and logs. For infrastructure, review permissions and network exposure. For scripts, quote values and make destructive targets explicit.

Tests should cover observable behavior, including invalid input and failure paths. Prefer deterministic tests that do not depend on live services, wall-clock timing, or a developer’s workstation. Then run the project’s configured checks rather than inventing a new validation process.

## Treat UI behavior as a complete interaction

Frontend guidance should cover semantics and behavior, not only component syntax. Controls need labels, keyboard support, and a sensible focus order. Loading, empty, and error states should be understandable and should preserve user work when recovery is possible.

Use the design system already chosen by a project. In a Material UI application, its component and theming documentation gives developers a consistent starting point for composition and customization ([components](https://mui.com/material-ui/), [theming](https://mui.com/material-ui/customization/theming/)). A component library still needs to be checked in context for labels, focus behavior, contrast, and screen-reader support.

For a Create React App project, begin with the conventional `public/index.html`, `src/index.js` (or `src/index.tsx`), and `src/App.js` (or `src/App.tsx`). From there, a feature-based layout can separate route composition, feature pages, shared components, API access, state, and mocks. Keep server state in the query cache and reserve a client store for shared UI state. Network-level mocks help exercise loading, empty, success, and error states without coupling UI tests to a live service.

## Keep agent instructions maintainable

Instructions become less useful when they grow into exhaustive catalogs or duplicate other documents. Keep the root guide focused on shared rules and link to deeper references for architecture, workflows, or specialized checks. Remove stale commands and outdated assumptions as the project evolves.

Before publishing guidance, review it for internal names, private URLs, credentials, customer details, and environment-specific procedures. Public examples should be reproducible without access to a particular organization’s systems.

## A useful starting bundle

This bundle includes guidance for Java, Python, JavaScript, TypeScript, React, Clojure, Groovy, shell, Terraform, and SQL. Each file can be copied into a project and tailored to its runtime and toolchain. The [index](Agent-guides-index.md) links to each guide.

The index also links to reusable React and Java skills for architecture discovery, implementation, and validation. Their workflows help agents locate real entry points and contracts, make focused changes, and report exactly which checks passed or failed.

The most useful agent instructions do not attempt to make an agent omniscient. They help it discover the local truth, make a bounded change, protect important contracts, and show how the result was checked.

## A repeatable agent workflow

Architecture, implementation, and validation work best as a short loop. Start by learning the repository and locating the actual entry point. Make a focused change at the right boundary, then run the checks the project defines. When a check fails, investigate the failure before deciding whether it is a code issue or an unavailable prerequisite.

![Agent workflow from repository discovery through validation](diagrams/agent-workflow.png)

## React: entry points, architecture, and state

In a Create React App project, the HTML shell is `public/index.html`; `src/index.js` or `src/index.tsx` mounts the React tree; and `src/App.js` or `src/App.tsx` conventionally holds the top-level app. CRA does not prescribe a router or state-management design. A feature-oriented structure can keep route composition and providers near the app root, feature pages and behavior together, and shared components, API access, and tests in clear locations.

Keep remote data in a query cache and reserve a client store for shared UI state. Local, temporary state can stay with its component. Mock requests at the network boundary so loading, success, empty, and error states can be exercised without a live backend.

![React application entry points, feature route, query cache, client store, and mocks](diagrams/react-architecture.png)

## Java: follow a request across layers

A common Java service flow begins at an application entry point and crosses an adapter or controller, input validation, business logic, and a repository or remote client. Mapping and error handling turn the result into the public response. This separation gives unit tests a clean seam around business behavior while persistence and HTTP integration tests can exercise isolated boundaries.

![Java service request flow through validation, business logic, persistence, and response mapping](diagrams/java-service-flow.png)


## About the post

An agent needs more than a capable model. The AI Development Lifecycle (ADLC) also needs a harness: project instructions, architecture context, safe changes, and checks that show what works.

A small part of ADLC involves curation of Agent.MDs - I have shared a few starter generic Agent.md guide for Java, React, AWS, and more. It starts with concrete questions: Where does a Java request enter? Which React file mounts the app? Does an AWS queue retry safely, and can data be restored?

It is the beginning of harness engineering in practice: help agents understand a codebase, make a bounded change, and report validation evidence.

Try it on your next task: name the entry point, expected behavior, and one check that would prove the change works.

Of course many more aspects are involved - like BMAD framework, Cucumber based Spec validation, UTs, DeepEvals, Quints and much more - but wanted to be focused on one aspect - Agents md curation.  

https://github.com/kurtzace/diary-2026/tree/main/productivity/agent-instructions
