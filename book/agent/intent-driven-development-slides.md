# Intent-Driven Development — Slide Outline

## Story

Move from an idea to dependable software by making intent explicit, versioned, testable, and available to both people and agents. Agents accelerate execution; specifications and verification keep the result aligned with the goal.

## Slides

### 1. Intent-Driven Development

**Subtitle:** From human intent to verified software with AI agents.

- Set up the central idea: code generation is fast; clear intent and dependable verification are the hard parts.
- Use the cover image: `image/intent-to-software-cover.png`

### 2. Make intent explicit

- Start with who the user is, what outcome they need, and why it matters.
- Record constraints, exclusions, business rules, and acceptance boundaries.
- Contrast an open-ended prompt with a concrete, testable requirement.
- Treat the specification as a version-controlled contract, not documentation that drifts away from the product.

### 3. Discover → Design → Tasks

- **Discover — What:** clarify needs, user stories, business rules, and boundaries.
- **Design — How:** define architecture, schemas, technical choices, and ADRs.
- **Tasks — Executable work:** break the design into narrow tasks with explicit inputs, outputs, file scope, and verification.
- Emphasize that the agent should get a clear task and checks before it generates code.

### 4. Keep the repository authoritative

- Keep specs and decisions beside the code: for example, `.spec/adr/`, `.spec/schemas/`, and `.spec/features/`.
- Keep agent guidelines clear about architectural boundaries and forbidden patterns.
- Give each repository an authoritative, current specification; use ADRs to explain decisions and prevent repeated or reversed choices.
- Mention tools such as OpenSpec/SpecKit and Kiro as workflow options, not as the methodology itself.

### 5. Turn acceptance into executable examples

- Show how a human-readable Given–When–Then scenario makes a business invariant verifiable.
- Use the generated Gherkin snippet image: `book/agent/images/intent-contract-bdd.svg`
- Example: an active subscriber upgrades a plan; the billing schedule must include the prorated charge.

### 6. In brownfield code, establish the harness first

- Before asking an agent to change legacy behavior, make the existing behavior observable with characterization/regression tests.
- Fix gaps in the test harness before delegating the change.
- Explain the “intent harness”: clarify intent → encode it in checks → implement against those checks.
- Avoid presenting the notes’ “80% brownfield” estimate as a universal statistic; frame it as the talk’s observation.

### 7. Let agents work inside clear boundaries

- Provide relevant context, architecture rules, and task-specific file scope.
- Have the agent implement, run the verification suite, and report what passed, failed, or remains uncertain.
- Track testing gaps and confidence as review signals—not substitutes for review.
- Use the lifecycle image: `image/agent-development-lifecycle.png`

### 8. Put deterministic gates in CI

- Validate specification and schema formats.
- Run existing characterization tests, generated tests, and project checks.
- Gate changes on deterministic results; reject or revise work when the harness fails.
- Connect this to the three Ps from the SDLC notes: **Platform** (harness and tools), **Process** (checks and gates), **People** (judgment and accountability).

### 9. Human accountability, security, and learning

- People own requirements, architectural judgment, high-risk approvals, and release decisions.
- Include privacy, sensitive-data handling, auditability, and supply-chain checks in the harness.
- Feed review findings and retrospectives back into specs, ADRs, and agent guidelines.
- Close with the principle: **agents can accelerate implementation; executable intent and human accountability make it dependable.**

## Visual assets

- Cover: `image/intent-to-software-cover.png`
- Agent lifecycle: `image/agent-development-lifecycle.png`
- Exact Gherkin snippet image: `book/agent/images/intent-contract-bdd.svg`

## Source notes

- `book/agent/sdlc.md` — ADLC, harness engineering, BMAD, quality gates, security, and human roles.
- `events/tech-summits/we-are-developers/react-performance.md` — executable specifications, Discover/Design/Tasks, BDD, ADR guardrails, brownfield harness-first workflow, and CI verification.
