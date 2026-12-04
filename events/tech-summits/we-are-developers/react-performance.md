# Spec-Driven Development: A Pragmatic Look

## Handwritten / OCR Notes

> Full OCR transcription for this talk is available in `ocr_transcriptions.json` under the relevant page entries (e.g., `page_21`, `page_22`).

## Research & Resource Links

- [Intent-Driven Development / Spec-Driven Development Portal](https://intent-driven.dev)
- [OpenSpec / SpecKit Specification Framework](https://github.com/openspec/speckit)
- [Kiro AI / Spec-Driven Specification Workflows](https://kiro.ai)
- [Cucumber / BDD Gherkin Reference Syntax](https://cucumber.io/docs/gherkin/)
- [Martin Fowler on Specification by Example & BDD](https://martinfowler.com/bliki/SpecificationByExample.html)
- [Google Antigravity Spec-Driven Development Guide](https://antigravity.google)

**Speaker:** Hari Krishnan (Principal Architect, Polemarch Tech / Backend Architect)  
**Session:** WeAreDevelopers Conference India 2026 â€” Track: DevEx & Productivity (Stage 4)  
**Related Agenda Talk:** [1463] Spec-Driven Development: A Pragmatic Look | 10:50â€“11:20  
**Research & Resource Links:**
- [Intent-Driven Development / Spec-Driven Development Portal](https://intent-driven.dev)
- [OpenSpec / SpecKit Specification Framework](https://github.com/openspec/speckit)
- [Kiro AI / Spec-Driven Specification Workflows](https://kiro.ai)
- [Cucumber / BDD Gherkin Reference Syntax](https://cucumber.io/docs/gherkin/)
- [Martin Fowler on Specification by Example & BDD](https://martinfowler.com/bliki/SpecificationByExample.html)
- [Google Antigravity Spec-Driven Development Guide](https://antigravity.google)

---

## 1. Overview & Core Philosophy

Spec-Driven Development (SDD) elevates specifications from passive, rotting Markdown documentation into **executable, version-controlled contracts of intent**. In the era of autonomous coding agents and LLM code generation, writing code is no longer the primary bottleneck. The bottleneck is **clear intent, architectural boundaries, and verifiable verification**.

Without an executable spec, AI-assisted development degenerates into uncontrolled "vibe coding" â€” generating voluminous implementations that look plausible but silently diverge from system invariants, business domain rules, and edge-case guarantees.

![ diagram 1](diagrams_rendered/react-performance_diagram_1.png)

SDD structures human-agent collaboration through a **three-tier lifecycle**:
1. **Discover (What):** Extract and bound business requirements, user stories, and acceptance boundaries.
2. **Design (How):** Produce technical specifications, Architecture Decision Records (ADRs), and schemas (`schema.yaml`, `openspec/changes`).
3. **Tasks (Executable Spec):** Decompose the design into narrow, deterministic tasks with explicit input/output schemas and verification suites before any code generation begins.

---

## 2. On-the-Ground Notes & Insights (From Session & Handwritten Notes)

*Directly captured from Hari Krishnan's talk (Stage 4, handwritten notes pp. 36â€“37):*

### Intent-Driven Development (`intent-driven.dev`)
- **Structured Dialogue $\rightarrow$ Shared Understanding:** SDD enforces structured interactions between the human architect and AI agent to converge on design schemas and task lists.
- **Architectural Guidelines Over Free-form Prompts:** Rather than ad-hoc prompting ($500+ unstructured skill dumps), establish formal guidelines that constrain generation.
- **Tooling Implementations:**
  - `speckit` / `kiro`: CLI tools and frameworks for generating and managing executable specifications.
  - Architecture Decision Records (ADR): Stored directly in the repository alongside specs (`openspec/changes`, `proposal`, `design`, `ADR`, `test`).
  - **Spec per Repo:** Every repository maintains its own authoritative specification.
  - **Dijkstra's Maxim:** *Text-based programming and formal specifications* prevent the cognitive drift of emergent complex software.

### Verification & The BDD Testing Harness
- **BDD with Gherkin Syntax:** Invariants are expressed in verifiable Given-When-Then syntax rather than subjective prompts:
  ```javascript
  const { Given, When, Then } = require('@cucumber/cucumber');

  Given('a user with an active subscription', async function () {
    // deterministic state setup
  });
  When('they initiate a plan upgrade to {string}', async function (newPlan) {
    // action trigger
  });
  Then('the billing schedule should reflect prorated charges within {int} ms', async function (timeout) {
    // assert invariant
  });
  ```
- **Harness Before Code (Michael Feathers' Refactoring Principle):**
  - When dealing with brownfield legacy code refactoring: **Fix the test harness first, not the bug**.
  - **Intent Harness:** Form clear ideas $\rightarrow$ translate into verifiable intent $\rightarrow$ proceed from intent to implementation.
  - **The Brownfield Reality:** **80% of real-world engineering work is brownfield**. Autonomous coding agents cannot safely operate in legacy codebases without regression-locking test harnesses.

### Enterprise Multi-Repo Agentic Context (`Entire` & `haimntica`)
- **Distributed Agent Memory & Context Handoff:** Moving context safely from one agent to another across distinct repositories without context rot or loss of architectural intent.
- **Agent Trails:**
  - Akin to an augmented Pull Request: tracks multi-repo changes, generates **confidence scores**, and flags **testing gaps**.
  - **Resume in CLI:** Ability to pick up agent sessions directly from developer terminals (`fokus by cli`).
  - **Local Memory & CI Gates:** Store agent memories locally and enforce strict verification gates in pipelines (e.g. Buildkite, Depot) before code lands in `main`.

---

## 3. Key Concepts & Deep-Dive Terminology

### Spec-Driven Development (SDD) vs. Vibe Coding
- **Vibe Coding:** Conversational, ungrounded code generation where the developer prompts an LLM with natural language, visually inspects the output, and tweaks prompts when errors arise. It lacks repeatability, auditability, and deterministic boundaries.
- **Spec-Driven Development:** A rigorous, contract-first methodology where formal specifications (JSON Schema, OpenAPI, AsyncAPI, Gherkin specs) govern LLM execution. The LLM is constrained to produce code that satisfies mathematical or contractual invariants verified by automated tooling.

### Architecture Decision Records (ADRs) as Agent Guardrails
ADRs capture the *context*, *alternatives considered*, *rationale*, and *consequences* of architectural decisions. Feeding structured ADRs into agent system prompts prevents agents from proposing deprecated patterns (e.g., re-introducing an abandoned ORM or violating multi-tenant isolation constraints).

### Michael Feathers' "Working Effectively with Legacy Code"
Feathers defines legacy code as *code without tests*. In agentic workflows, agents frequently break subtle legacy behavior. Establishing an **Intent Harness** (characterization tests that lock existing behavior prior to prompting agents) guarantees that agent refactorings preserve semantic correctness.

---

## 4. Practical Implementation Architecture

```
â”œâ”€â”€ .spec/
â”‚   â”œâ”€â”€ adr/
â”‚   â”‚   â””â”€â”€ 0004-resilient-event-bus.md
â”‚   â”œâ”€â”€ schemas/
â”‚   â”‚   â””â”€â”€ account-events.yaml
â”‚   â””â”€â”€ features/
â”‚       â””â”€â”€ billing-reconciliation.feature
â”œâ”€â”€ .agent/
â”‚   â”œâ”€â”€ guidelines.md          # Architectural boundaries & forbidden patterns
â”‚   â””â”€â”€ memory.json            # Local agent session state
â””â”€â”€ src/
    â””â”€â”€ ...
```

### Spec Verification Workflow in CI
1. **Spec Linting:** Validate that `schema.yaml` and `.feature` files conform to internal naming, validation, and contract rules.
2. **Harness Execution:** Run existing characterization tests against staging/mock dependencies.
3. **Agent Scaffold Generation:** Execute agent tasks strictly scoped to files declared in the task specification.
4. **Deterministic Gate:** Run test runner (`cucumber-js`, `jest`, or `go test`). Reject generation automatically if harness fails.

---

## 5. Summary & Actionable Takeaways

1. **Never let an agent write code without an executable harness:** 80% of enterprise software is brownfield; characterization tests must precede implementation.
2. **Standardize on formal intent:** Use OpenSpec / SpecKit / BDD Gherkin contracts to separate *what* (business logic) from *how* (technical implementation).
3. **Treat specifications as versioned code:** Check specifications and ADRs into git so agents read authoritative, updated context directly from the repository.



