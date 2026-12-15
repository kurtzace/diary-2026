# Four .NET Bangalore Meetup Talks on AI Apps, Modern C#, and Agentic Delivery

*12 December 2026 · Emagine Expertise, Embassy Tech Village, Bengaluru · [Meetup agenda](https://www.meetup.com/dotnetblr/events/317286669/)*

The [17-page scan](https://1drv.ms/b/c/7f4164337edbe478/IQCZb9_c2b-1Sqbk07gL6-f-AfdMlLyDeNMdeaeGn90mz28?e=rBhPCT) follows four sessions, from a product-building story and a modern-C# demo to AI application patterns and a proposal for spec-first software delivery. Together, they move from what developers can build with .NET today to how AI may change the way teams define and ship software.

## 1. Mithun Shanbhag — How I built ComicFire

The opening session’s screen shows ComicFire’s brand-onboarding flow: it gathers a business description, audience, positioning, purpose, voice, and mascot before generating marketing content. The example uses a neighborhood dental clinic, with guidance to keep educational content on-brand and direct readers to the clinic’s own site.

![ComicFire's brand setup screen for a sample dental clinic](./assets/comicfire-demo.png)

*The demo starts with a brand brief and voice guidelines rather than a blank prompt.*

The handwritten notes add a content workflow—set brand and scene direction, preview, then edit—and mention generating assets. The useful product lesson is the structured brief: a repeatable content tool can carry brand context forward instead of asking the user to restate it for every generation.

## 2. Ravindran Keshavan — .NET 11 and Modern C#

The slide titled “Extension Indexers—Demo” and the handwritten notes point to a practical language-feature tour. Topics recorded include extension indexers, JSON polymorphism, collection expressions, LINQ joins (including full outer joins), random-number APIs, compression, and streaming JSON serialization.

![A slide from the .NET 11 and Modern C# session](./assets/dotnet-modern-csharp.png)

*The photographed slide introduces an extension-indexer example; the remaining topics are from handwritten notes.*



## 3. Akshay Shettar — Building AI-Powered Apps in .NET

The demo introduced `Microsoft.Extensions.AI` as a common interface layer for chat and embedding services. The slides focus on `IChatClient` and `IEmbeddingGenerator`: application code can depend on an abstraction while provider-specific clients supply the underlying model. The listed providers include OpenAI, Azure, Ollama, and Anthropic. A shared interface helps with composition and testing, but it does not make every provider's capabilities identical.

![Slide describing Semantic Kernel as an orchestration layer](./assets/semantic-kernel-overview.png)

*The slide groups plugins, connectors, filters, and agents under Semantic Kernel orchestration.*

The presentation then positioned Semantic Kernel above the model interface:

- **Plugins** expose application functions for a model or agent to call.
- **Connectors** link to model providers and vector stores.
- **Filters** wrap prompt rendering or function invocation.
- **Agents** combine instructions, tools, and memory.

The code demo made the ideas concrete with streamed chat responses, a logging pipeline, and a small meetup-registration scenario. C# functions exposed an agenda, remaining seat count, and attendee registration to the model. The important design point was that the application owns those functions and their checks; the model is given a way to request them.

## 4. Rakesh Jaiswal — “Beyond SDLC: Welcome to the ADLC Era”

The final deck proposes a spec-first workflow for AI-assisted software delivery. It contrasts a pre-AI model—where coding speed and coordination constrain delivery—with an AI-native model where agents produce more of the code and tests, while people define intent, review evidence, and remain accountable.

![Slide showing the specification as the source for code, tests, contracts, docs, and review evidence](./assets/spec-as-source-of-truth.png)

*The talk’s central proposal: downstream artifacts should be derived from a versioned specification.*

The suggested specification covers six areas:

1. **Outcomes** — what success means and why it matters.
2. **Boundaries** — what is in scope, out of scope, and allowed to change.
3. **Architecture** — data models, approved libraries, patterns, and prior decisions.
4. **Security** — authentication, validation, privacy rules, and threat constraints.
5. **Contracts** — API behavior, schemas, errors, and integrations.
6. **Acceptance** — positive, negative, and non-functional criteria.

![The six-step spec-first delivery loop](./assets/spec-first-delivery-loop.png)

*Define, specify, generate, validate, review, and ship; changes go back through the spec.*

The delivery loop is presented as:

1. **Define** the outcome, scope, and constraints.
2. **Specify** data, APIs, security, and acceptance criteria.
3. **Generate** an agent plan, implementation, and tests.
4. **Validate** with CI checks and spec conformance.
5. **Review** an AI first pass, followed by human approval.
6. **Ship** a bounded change to production.

When a defect or requirement changes, the proposed process updates the spec and regenerates the downstream artifacts instead of letting code, tests, and docs drift independently.

![The talk’s division of responsibility between people, specs, agents, and evidence](./assets/human-agent-review.png)

*The human sets intent and makes the release decision; agents execute against the spec and CI produces evidence.*

The deck describes lean three-person pods and two-to-three-day iterations as a possible operating model, with human accountability kept explicit. Those are proposals in the presentation, not measured outcomes or a guarantee that every team will deliver at that pace.

## What stands out

- **A stable boundary is more useful than a provider-specific call site.** The .NET demo’s abstractions make provider choice and test seams visible, while the actual provider still determines available behavior.
- **“Spec-first” only works if the spec is operational.** The six-part outline is strongest where it names contracts, security limits, and acceptance criteria—not just a feature description.
- **AI output needs evidence and a human decision.** The workflow pairs generated changes with CI/spec checks and human review instead of treating generated code as automatically releasable.
- **A product brief can be part of the interface.** ComicFire’s demo collects brand context before generating content.
- **The .NET AI abstractions are boundaries, not magic.** They can make provider choice and test seams visible, while the actual provider still determines available behavior.
- **“Spec-first” only works if the spec is operational.** The six-part outline is strongest where it names contracts, security limits, and acceptance criteria—not just a feature description.
- **AI output needs evidence and a human decision.** The workflow pairs generated changes with CI/spec checks and human review instead of treating generated code as automatically releasable.
- **The missing evidence:** the scan contains no benchmark or production case study establishing the proposed team size and delivery cadence as general results.

## Terms and further reading

The slide uses **ADLC** for its proposed AI-native delivery lifecycle. The acronym is used for different concepts elsewhere, so this recap treats the spec-first meaning as the talk’s framing rather than a standardized definition.

- [Microsoft.Extensions.AI overview and prompt-model quickstart](https://learn.microsoft.com/en-us/dotnet/ai/quickstarts/prompt-model)
- [Semantic Kernel components](https://learn.microsoft.com/en-us/semantic-kernel/concepts/semantic-kernel-components)
- [Semantic Kernel filters](https://learn.microsoft.com/en-us/semantic-kernel/concepts/enterprise-readiness/filters)
- [Semantic Kernel agent orchestration](https://learn.microsoft.com/en-us/semantic-kernel/frameworks/agent/agent-orchestration/) — the documentation labels orchestration features experimental.
- [Model Context Protocol specification](https://modelcontextprotocol.io/specification/2026-07-28)

The scan also mentions MCP in the handwritten notes, without enough context to identify a specific implementation or demo.
