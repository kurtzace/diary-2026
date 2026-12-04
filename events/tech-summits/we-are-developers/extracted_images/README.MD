# WeAreDevelopers Conference India 2026 - Extracted Images

Image-by-image notes for the 50 full-page `page_XX.png` files in this folder.
Supplemental `top_36.png` through `top_50.png` detail crops are linked alongside
their matching full pages. Text is transcribed where legible; summaries are used
for tiny projected slides, and uncertain handwriting or unreadable QR payloads are
identified rather than guessed. Attendee badge names and personal QR contents are
intentionally not transcribed.

## page_01.png

![page_01.png](page_01.png)

**Cerebe - "Same pipeline. A very different outcome."** Compares code review with
and without Cerebe:

- Without: an agent writes code, commits without a check, pushes, then waits for a
  pull request and human/agent review. Problems reach the build pipeline late,
  leading to rework and defects in production.
- With: Cerebe CLI checks each commit via a Git hook; the hosted platform reviews
  each PR before merge. The pipeline runs clean and changes ship with proof.
- The CLI catches problems at the cheapest moment, lowers rework and token spend,
  and applies team standards such as test-driven development on each commit.
- Hosted Review Agents inspect every PR in an isolated sandbox. Fixed rules produce
  a signed verdict; findings include the issue, impact, and fix. Verdicts are tied
  to the exact approved code and can be verified later.

## page_02.png

![page_02.png](page_02.png)

**Cerebe - "AI made code cheap. Trusting it didn't."** Challenges: AI agents ship
faster than humans can review; code may drift from intent or hide bugs; the writing
model can share its own blind spots; quality checks may leave no evidence; teams
worry code leaves their environment or trains another model. The proposed responses
are automated PR review in minutes, checks against a written/fingerprinted spec and
team rules, independent review agents from competing model families, signed
commit-bound evidence, and isolated sandboxes. Footer: "AI writes the code. Cerebe
produces the proof."

## page_03.png

![page_03.png](page_03.png)

**Cerebe poster - "Engine for AI-Generated Code / how it works."** Three steps:
independent agents from competing model families review in isolation; fixed rules,
not a model, decide; and one signed verdict is produced per commit, with fixes for
findings. The poster claims **79%** for Cerebe versus **63%** for the best of five
others on Cerebe's "Martian's Code Review Bench, Sept 2026." QR destination:
[cerebe.ai/signup](https://cerebe.ai/signup). The poster also shows `cerebe.ai`.

## page_04.png

![page_04.png](page_04.png)

**Cerebe CLI - "Every commit checked, before it leaves the laptop."** The repo
contract consists of `AGENTS.md` (house rules read by the coding and review agents),
specs (what to build and what "done" means), and `cerebe.yml` (which Review Agents
run and which findings block a push). Flow: coding agent writes code -> commit starts
a Git-hook review -> local Cerebe CLI Review Agents read parent-commit rules and
return evidence/findings to the agent over MCP -> agent fixes and recommits until
clean -> push gate blocks unresolved findings. "All clear" lets the agent push; the
outer PR loop then uses Cerebe Hosted Platform. Claims include code stays off
Cerebe's servers, no API keys are needed, and a change cannot load its own agent
configuration. The bottom emphasizes catching issues on the laptop, feedback while
the agent still has context, and cleaner PRs.

## page_05.png

![page_05.png](page_05.png)

**Neo4j / AuraDB promotion.** "Fully managed graph database," with WeAreDevelopers
India 2026 branding. Limited-time offer: **$50 in free Aura credits** for creating
a free Neo4j Aura account before **30 November 2026**. Redeem at
[`dev.neo4j.com/WAD26IN50`](https://dev.neo4j.com/WAD26IN50) with promo code
`WAD26IN50`. QR code is also shown.

## page_06.png

![page_06.png](page_06.png)

**Attendee badge photograph.** The badge contains a personal name and a unique
contact-sharing QR code. Those personal details and the QR payload are intentionally
omitted.

## page_07.png

![page_07.png](page_07.png)

**O'Reilly book promotion - "GraphRAG: The Definitive Guide."** Subtitle:
"Patterns and Techniques for GenAI Knowledge Graph Retrieval." Authors shown:
Stephen Chin, Michael Hunger, and Jesus Barrasa. Marked "Early Release - Raw &
Unedited" and "Compliments of Neo4j." QR destination:
[neo4j.com/books/oreilly-graphrag-definitive-guide](https://neo4j.com/books/oreilly-graphrag-definitive-guide/).

## page_08.png

![page_08.png](page_08.png)

**Oracle MicroTx booth - "Orchestrate AI Agents and Microservices with confidence."**
Listed capabilities: durable workflow orchestration, distributed transaction
coordination, enterprise-ready integrations, digital-assets/Web3 orchestration, and
AI-powered automation and decision support. A demo screen is titled "Insurance
Claim Processing Workflows." The pictured flow runs `image_to_text` ->
`genai_extract_invoice_fields` -> `review_decision`. It branches to `set_final_from_ai`
for valid results, `set_default` for a default case, or `human_review` followed by
`set_final_from_human` when review is needed; it then ends the decision, persists the
invoice, and publishes `invoice_created`. A QR code says "Explore MicroTx"; its
destination is not legible here.

## page_09.png

![page_09.png](page_09.png)

**Docker booth photograph.** Display text: "Available now, local to cloud" and
"No, these aren't containers." A monitor shows a Docker Sandboxes demonstration.

## page_10.png

![page_10.png](page_10.png)

**Docker Agent Hero display.** Headline: "Trust Docker for the agents you don't."
A screen shows a "Build / tap to start" interface with agent-related controls and
project, Git, and token elements; the small labels are not reliably legible.

## page_11.png

![page_11.png](page_11.png)

**Docker booth promotion.** A limited-time launch offer advertises **$250 in cloud
sandbox credits** and includes a "Scan to claim" QR code.

## page_12.png

![page_12.png](page_12.png)

**Close-up of the Docker $250 cloud sandbox credits offer.** QR destination:
[docker.com/c/sbx-promo](https://www.docker.com/c/sbx-promo/?utm_campaign=WAD_India&utm_medium=Conference&utm_source=Brochure&utm_term=WAD_India).

## page_13.png

![page_13.png](page_13.png)

**Tenant isolation across sessions.** The diagram contrasts two sessions, each
with its own context and cache keyed by session ID, and APIs scoped to the relevant
identity/tenant. A dashed boundary calls out "no shared memory, no shared cache."
The note at the bottom says identity travels as a tool argument and that login
carries both user and session ID. Some small labels in the diagram are difficult to
read.

## page_14.png

![page_14.png](page_14.png)

**"Chapter 8: The checklist - Run this against your server."** The photographed
checklist calls for clear exceptions and error messages (what happened, why, and
what to do next); idempotent tools (one tool per effect, without near-synonyms);
limits for bursts and batch sizes; dry runs and human confirmation for destructive
actions; identity and limits from the session rather than caller-supplied arguments;
no data/cache sharing between tenants or sessions; and an evaluation suite that
runs on every change. Fine print is too small to transcribe exactly.

## page_15.png

![page_15.png](page_15.png)

**WeAreDevelopers Stage 1 photograph.** The screen shows an IBM Bob activation:
"You get 1000 HSUs/Credits." The QR code is visible but its destination is not
legible in this photograph.

## page_16.png

![page_16.png](page_16.png)

**IBM Bob free-trial QR screen.** Text: "Scan to start your free trial. Point your
phone camera at the code." The QR destination is the IBM Bob product/tutorial page:
[ibm.com/products/bob](https://www.ibm.com/products/bob?utm_source=kiosk&utm_medium=event&utm_campaign=bob-activation&utm_content=tutorials).

## page_17.png

![page_17.png](page_17.png)

**IBM Bob Studio - "Meet your New AI-Development Partner."** Invitation to explore
IBM Bob through client stories, insider perspectives, tutorials, and its partner
tools/integrations ecosystem; encourages experimenting and building with Bob.

## page_18.png

![page_18.png](page_18.png)

**WeMakeDevs hackathon poster.** "World's Most Engaging Hackathons"; invites
developers to join **250K+ developers from 40+ countries**. URL:
[wemakedevs.org](https://wemakedevs.org). The poster says it has worked with GitHub,
Meta, AWS, OpenAI, Anthropic, Sarvam, Cerebras, Together.ai, Elasticsearch,
Bright Data, CodeRabbit, Sonar, and "200+ more."

## page_19.png

![page_19.png](page_19.png)

**Flagsmith poster.** "Open-Source Feature Flags, now with Built-in
Experimentation." Main message: "Flag it. Test it. Ship it." Customer logos shown:
Wistia, Creditas, Ford, Citi, and Okta. QR destination:
[flagsmith.com](https://www.flagsmith.com/).

## page_20.png

![page_20.png](page_20.png)

**Nudgebee - "Ops agents you can trust in production."** An agentic Ops and
automation platform for cloud, SRE, FinOps, and support teams. Poster claims:
**30-40% lower cloud spend**, **68% fewer L3 escalations**, and **5x agentic
automations with the same team**. It advertises Apache 2.0 open source and
VPC/on-prem, air-gapped, and hybrid-cloud deployments, with SOC 2 Type II and
ISO 27001 listed.

- "Task-scoped agents. Policy-governed actions": tightly scoped, repeatable,
  controlled, and eval-tested actions. Examples span cost, Kubernetes, incidents,
  cloud/compliance, and databases.
- A policy engine outside the prompt governs actions (examples: restart pod in
  staging, rollback in production, delete namespace); every call is checked, with
  allow / ask first / deny outcomes, fail-closed behavior, and no credentials in
  the agent.
- Persona examples: AI-SRE (70% lower MTTR), AI-K8sOps (70% fewer Kubernetes
  tickets), AI-FinOps (30-40% lower cloud spend), AI-CloudOps (on-demand audit
  evidence), and AI-RDS-Ops (under 10 minutes to root cause, target).
- "Same agent. Different policy per environment": staging can act, development
  can notify then act, and production asks first. b-Cortex is described as a
  continuous-learning brain/memory layer; DAIM as a dynamic model router, with a
  **70-80% lower AI cost** claim.
- Footer: "Extensible, governed Agentic Ops Builder"; convert SOPs to agents or
  build custom agents under the same policy. Website: [nudgebee.com](https://nudgebee.com),
  with an invitation to start a 30-day pilot on one function.

## page_21.png

![page_21.png](page_21.png)

**Stage slide: "Act 3 - Stop at the first yes / Four questions, in order."**
Decision guide from the "Too Many Agents" talk:

1. Can the steps be written down? Write a script.
2. Is it one judgment on text or data? A single prompt will do.
3. Is it a known procedure that needs some judgment? Package it as a skill.
4. Is the path truly unknown and a mistake recoverable? Now, an agent.

Separately, if many callers will reuse the capability, expose it as a typed MCP
tool. If the action cannot be undone, the agent advises and a human approves.
Slide marker: 11/19.

## page_22.png

![page_22.png](page_22.png)

**Stage 4 photograph, slide 15/19 - "Before you add agent number two."** The speaker
suggests adding another agent only when there are different permissions (a separate
trust boundary), different context (to avoid overflow/confusion), real parallel work
(independent subtasks safe to run simultaneously), or a different owner (a team that
must build, ship, and evaluate it). If none apply, keep one agent and give it another
tool or skill.

## page_23.png

![page_23.png](page_23.png)

**"Threat model: What contains what."** A three-column table separates threats,
what bounds them, and remaining operator responsibilities. Threat examples include
untrusted commands/files, broken installs, injected tools sending data out,
malicious packages, kernel exploits, and calls to the Kubernetes API. The boundaries
listed include a repo sandbox, sandboxing/egress denial by default, a disposable
environment, a guest kernel or gVisor/Sentry, and no service-account token. Remaining
work includes keeping secrets out of the repo, denying/controlling egress, pinning
and reviewing dependencies, patching hosts/nodes, and applying RBAC to the agent.
Conclusion: "A sandbox shrinks the blast radius. It doesn't make the agent
trustworthy."

## page_24.png

![page_24.png](page_24.png)

**Stage 2 - "Docker sandboxes on your laptop."** Diagram shows an agent confined to
a sandbox around a project/repository, with selected proxy/host access and other
resources blocked by default. It contrasts sandbox access with access to host
directories such as SSH/AWS credentials, the host Docker daemon, other projects,
and raw API tokens. Small labels are not clear enough to transcribe precisely.

## page_25.png

![page_25.png](page_25.png)

**Apify booth - "Every agent needs proper tools."** Promotes connecting AI to
thousands of tools on Apify. The marketplace examples include a Google Search
Results scraper, an image-compression actor, an Instagram scraper, a BuiltWith
technology lookup, and other listed actors. The screenshot includes actor ratings
and usage counts, but the small figures are not consistently legible.

## page_26.png

![page_26.png](page_26.png)

**Attendee badge photograph.** A personal name and partner/contact QR code are
visible on the badge. They are intentionally not transcribed or decoded.

## page_27.png

![page_27.png](page_27.png)

**Traycer - "Your Software Factory. Always Evolving."** The poster says Traycer
runs repeated SDLC jobs, learns from each run, improves each job, and suggests the
next one to add. "Bring Your Own Inference" lists Claude, ChatGPT, Gemini, Grok,
and 17+ more supported models. QR destination:
[traycer.ai/software-factory](https://traycer.ai/software-factory).

## page_28.png

![page_28.png](page_28.png)

**Presentation end slide.** "Thank you." The header reads "Transforming Justice
Through AI-Based Technology Innovation" (the smallest words are somewhat soft).
A QR code is shown; its destination is not reliably readable from the image.

## page_29.png

![page_29.png](page_29.png)

**"Thank you. Questions?"** A presentation slide includes repository and blog-post
links, a free-trial QR code, and a speaker name/role line. The photographed text is
too small to transcribe the URLs or name reliably.

## page_30.png

![page_30.png](page_30.png)

**Confluent - "Confluent's Data Streaming Platform Powers Your Streamhouse."**
The diagram presents a pipeline from unifying data sources, through real-time
processing and governance, to using data across applications. It depicts Connect,
Process, and Govern/Store capabilities, Kafka-related topics, and a lakehouse/
analytics destination. Footer themes include "Complete and Unified," "Performant
and Resilient," and "Everywhere and Open." Some product labels are too small to
read.

## page_31.png

![page_31.png](page_31.png)

**Event-driven agents slide photographed sideways - "Event-Driven Agents:
High-Value Use Cases."** The chart appears to compare several agent use cases and
their value/impact. Its column details are too small and blurred in this photo to
transcribe accurately.

## page_32.png

![page_32.png](page_32.png)

**Google Cloud keynote live sprint - "Ship Zero-G Debugging Duck in 60 seconds."**
Instructions say to install on the $0 free tier with a personal Gmail account and no
credit card, build and run a micro-game on a laptop, and claim Google Cloud swag.
Install link: [antigravity.google/download](https://antigravity.google/download);
the Wi-Fi CLI command shown is
`curl -fsSL https://antigravity.google/cli/install.sh | bash`.

The prompt for the Antigravity app, IDE extension, or CLI asks for a quick command
to build an 8-bit Canvas game in which an astronaut duck avoids falling blocks,
styled with Google colors. On game over, add a button for a prefilled LinkedIn post
about WeAreDevelopers at BIEC, Bengaluru, using `#GoogleCloudatWAD`, and a reminder
to collect Antigravity credits. Attendees are told to post with that hashtag at the
Google booth to collect swag and credits. QR code is also shown.

## page_33.png

![page_33.png](page_33.png)

**Projected slide - "Three layers, no application rewrite."** A three-layer
architecture connects an application/API to a gateway/control layer and downstream
cloud/model services. The photograph is too soft to read the layer names and
endpoint labels reliably; the title's emphasis is on adding the layers without
rewriting the application.

## page_34.png

![page_34.png](page_34.png)

**"Blueprint 2: Gateway API does the delivery."** A projected code/config example
shows a gateway API routing requests toward backend services/models, with side notes
about options and routing behavior. The code and detailed labels are too blurred to
transcribe exactly.

## page_35.png

![page_35.png](page_35.png)

**Projected slide - "History vs. RAG vs. memory."** A comparison table separates
conversation history, document RAG, and agent memory across data, retrieval, scope,
and lifespan. The photographed row contents are indistinct; the visible point is
that these are different context sources and should not be treated as one undifferentiated
history dump.

## page_36.png

![page_36.png](page_36.png)
![top_36.png detail crop](top_36.png)

**Handwritten notes - intent-driven / spec-driven development.** Readable points:

- Structured dialogue creates shared understanding; capture a design schema and
  task list.
- Move from discovery/"what" to design/"how," then tasks; distinguish business
  needs from technical details.
- Treat intent as the source for architecture guidelines and specs; use architecture
  decision records and a per-repository spec.
- A possible flow is proposal -> design -> ADR -> test. The notes mention a schema
  file and open specs/changes.
- Verification references BDD and Gherkin's `Given / When / Then` format.
- The final line says roughly "80% of work is brownfield"; the surrounding note
  asks whether an agent can generate that work.

Some marginal notes and figures are too unclear to quote.

## page_37.png

![page_37.png](page_37.png)
![top_37.png detail crop](top_37.png)

**Handwritten notes - legacy code and intent harnesses.** References Michael
Feathers and legacy-code refactoring; recommends a small-section approach. The
notes distinguish a "fix harness" (diagram/structure) from an "intent harness"
(form ideas, then verify intent), ending with "intent -> implementation." A lower
section mentions distributed repositories, moving context between agents, shared
sessions, PR-like trails, multi-repo trails, confidence scores/testing gaps, resuming
in a CLI, locally stored agent memories, and CI/repository gates. Buildkite and
Depot are written as possible tools; the exact relationship is unclear.

## page_38.png

![page_38.png](page_38.png)
![top_38.png detail crop](top_38.png)

**Handwritten notes - MCP tool design and controls.** Tool descriptions should say
the intent, when to use/not use the tool, expected result/output format, and what to
do when unsure. Error messages should be actionable. The notes warn about too many
tools and suggest a harness tool, narrow limits, and splitting capabilities to limit
blast radius. Destructive tools should follow **plan -> confirm -> apply**, with
dry-run/planned changes first. They also suggest an eval suite that gates shipping,
adding incidents to evals to catch regressions, and requiring approval IDs for
higher limits. Several words in the middle and final line are illegible.

## page_39.png

![page_39.png](page_39.png)
![top_39.png detail crop](top_39.png)

**Handwritten notes - "Too many agents."** A tentative chain lists planner,
collector, analyzer, remediator, reviewer, and reporter, then warns that database
calls from all agents can cause an outage. Compare a script, MCP tool, prompt, skill,
and agent, each with bounded capability. Themes include context constraints,
budgets in code, narrow typed tools, earning autonomy, and starting evals on day one.
Suggested operations loop: replay real incidents; trace, record, measure, and replay;
track metrics/tokens/steps/budgets; capture a failed run, classify it, add it to
evals, fix the flow, rerun, and promote. Some named services at the bottom are
unclear.

## page_40.png

![page_40.png](page_40.png)
![top_40.png detail crop](top_40.png)

**Handwritten notes - sandboxing and threat models.** Mentions a threat model,
gVisor, running agents in a sandbox, denying egress by default with an allowlist,
malicious packages, kernel exploits, and no service token. A comparison sketches
containers (shared host kernel) against gVisor and microVMs/guest kernels, with
isolation and system-call mediation as the relevant distinctions. Other notes
mention security testing tools, but their names are not clear.

## page_41.png

![page_41.png](page_41.png)
![top_41.png detail crop](top_41.png)

**Handwritten notes - sandbox implementation.** Notes mention private networking/
syscalls, a separate network stack/TCP-IP, controlled file access, and a private
Docker daemon for build/run/copy. A sketch reads approximately "AI Agent: ADK +
Gemini -> SDK -> `create_sandbox()`," followed by "Sandbox Warm Pools" and a lifecycle
of claim -> warm pool -> run -> delete/recycle. gVisor is described as a user-space
kernel with rules configured at startup; networking and secrets should be
disposable/isolated. A Docker laptop example includes `sandbox exec` and a Python
runner. Command spellings are uncertain.

## page_42.png

![page_42.png](page_42.png)
![top_42.png detail crop](top_42.png)

**Handwritten notes - agent tools, infrastructure, and cost.** Topics include
scoping/listing Apify tools for agents; a serverless RunPod option and a handwritten
price/cost note (figures are ambiguous); storage, CPU/GPU, endpoints, and scaling
to a cluster; a TypeScript-to-Go migration to reduce infrastructure cost; Redis/
Dragonfly and Kubernetes; and a Kafka consumer writing to ClickHouse, with "no
joins, wide table." The notes compare Go and TypeScript as relatively easy to swap
per tool, suggest handing work to a skill/agent one task at a time, and mention
mirroring real traffic. A harness/chaos-testing note claims ClickHouse is "20x
faster, 3x cheaper"; treat this as a handwritten claim, not a verified benchmark.
Other visible strings include `barondebnath.com` and "kubes...", but the latter is
not legible enough to identify.

## page_43.png

![page_43.png](page_43.png)
![top_43.png detail crop](top_43.png)

**Handwritten notes - feature flags and streaming.** The upper notes mention
harness/chaos testing, an allowlist in `.agents/manifest.json`, and `/swarm` and
`/browser` commands. A separate LaunchDarkly section notes A/B testing, feature
flags, and telemetry. The WebSocket section says `send()` is not itself async;
messages queue in an internal/TCP buffer; use heartbeats (about every 1-2.5 seconds
in the note), reconnect after timeout, and preserve the session with a session ID
and request ID.

## page_44.png

![page_44.png](page_44.png)
![top_44.png detail crop](top_44.png)

**Handwritten notes - WebSocket delivery and streaming.** Track sequence numbers
on both sides and server replies; use heartbeats to detect slow links, acknowledgments
for chunks, a rolling latency window, and bounded buffers. The notes distinguish a
ping (alive or not) from determining how late data is. They caution that sampled
acks need not flood the channel. HTTP streaming is described as one-way delivery;
REST is not high-throughput; gRPC is noted for server-to-client streaming. Exact
timings and some protocol shorthand are uncertain.

## page_45.png

![page_45.png](page_45.png)
![top_45.png detail crop](top_45.png)

**Handwritten notes - database indexing and storage.** Topics include indexing,
B-tree and composite indexes, indexes on status/job identifiers, loose index scans
for distinct entries, recursive queries/aggregations, and deleting old entries.
Maintenance notes mention `VACUUM ANALYZE`, compaction, minimizing overhead, bulk
inserts, caching entries, and transferring strings rather than bytes. The bottom
mentions WAL (write-ahead log), page writes/write amplification, and PostgreSQL
autovacuum/replication tuning; some exact SQL and final figures are illegible.

## page_46.png

![page_46.png](page_46.png)
![top_46.png detail crop](top_46.png)

**Handwritten notes - LLM evaluation and streaming platforms.** Evaluation notes
mention Jack Fitzsimons, an LLM-as-judge, structured/JSON decisions, decision-focused
evaluation, and asking "which system would we ship?" The remaining handwritten
benchmark/score note is unclear. The lower section introduces a "Streamhouse
(better than warehouse)" idea: capture, process, govern, and serve current data to
agents, APIs, and a lakehouse. Confluent and stream processing are listed, alongside
themes of always-current, mission-critical, and decentralized data. Several named
products and use cases are too blurry to identify.

## page_47.png

![page_47.png](page_47.png)
![top_47.png detail crop](top_47.png)

**Handwritten notes - IBM Bob and agentic forecasting.** The top says IBM Bob helps
with finding queries and Confluent data, then creating a dashboard/visualization.
The main section concerns agentic forecasting and time-series analysis with
`sktime`; it lists Python, portfolio preparation, model trials, and a backtest.
Other readable terms include `sktime.net`, user skills/`sktime-mcp`, scikit-learn,
classification, regression, clustering, forecasting, energy-load/day-ahead
forecasting, and a fallback on timeout. Model-count/download figures and speaker
names are too unclear to quote.

## page_48.png

![page_48.png](page_48.png)
![top_48.png detail crop](top_48.png)

**Handwritten notes - context engineering beyond file dumps.** The notes propose
selecting relevant context rather than attaching everything. Visible token-budget
figures include "32k tokens," but the category allocations are ambiguous. Other
points: compress repeated errors; rerun relevant tests after code changes; combine
code and Git signals; use Python ASTs, static call graphs, imports, and Git changes
to select relevant symbols/files; boost nearby calls; and hand off a context map
with related files/symbols/tests. A "chronicle SDK"/historical MCP and `codegraph.co`
are written as possible context-building resources; verify the exact names.

## page_49.png

![page_49.png](page_49.png)
![top_49.png detail crop](top_49.png)

**Handwritten notes - model routing and AI gateways.** Route requests to an
appropriate model using task type, risk, context/size, and output. A sketch suggests
small/medium/large model tiers and percentages, but the numbers are not reliable.
It lists pool issues such as latency, quotas, outages, secrets, spend, and bills.
"Envoy AI Gateway" is described as Kubernetes-native/extensible, with OpenAI-format
support, agent routing, API-key/OIDC/Entra authentication, and budgets per model.
Notes also mention per-model budgets/quotas, confidence/classifier-based routing,
an `x-route-tier` header, and a default/fallback tier.

## page_50.png

![page_50.png](page_50.png)
![top_50.png detail crop](top_50.png)

**Handwritten notes - routing and memory follow-up.** The top warns that a single
prompt or forced `x-route-tier` may bypass normal routing/fallback behavior. The
rest sketches multilevel scoping and memory: storage options include vector AI,
pgvector, and graph-style storage; "smart extraction & update"; separate
conversation history and document RAG; and an `m.search()`/memory API idea. Risks
include poisoned, stale, or incorrect facts, so isolate users/organizations and
give memory a lifecycle and infrastructure. Several product names and the final
profile/link text are not clear enough to transcribe.

## QR codes and visible links

Decoded public QR destinations and clearly printed links:

- Page 03 - [cerebe.ai/signup](https://cerebe.ai/signup)
- Page 05 - [`dev.neo4j.com/WAD26IN50`](https://dev.neo4j.com/WAD26IN50), promo code `WAD26IN50`
- Page 07 - [neo4j.com/books/oreilly-graphrag-definitive-guide](https://neo4j.com/books/oreilly-graphrag-definitive-guide/)
- Page 12 - [Docker sandbox promo](https://www.docker.com/c/sbx-promo/?utm_campaign=WAD_India&utm_medium=Conference&utm_source=Brochure&utm_term=WAD_India)
- Page 16 - [ibm.com/products/bob](https://www.ibm.com/products/bob?utm_source=kiosk&utm_medium=event&utm_campaign=bob-activation&utm_content=tutorials)
- Page 18 - [wemakedevs.org](https://wemakedevs.org)
- Page 19 - [flagsmith.com](https://www.flagsmith.com/)
- Page 27 - [traycer.ai/software-factory](https://traycer.ai/software-factory)
- Page 32 - [antigravity.google/download](https://antigravity.google/download) and
  `https://antigravity.google/cli/install.sh`
- The page 32 QR also decodes to `https://bit.ly/3X6rUAD?r=qr`.
- Other QR codes are visible on pages 08, 15, 28, and 29, but their
  destinations could not be confidently read. Personal badge QR payloads are
  deliberately excluded.

## Related event notes

- [AI agent security and sandboxing](../ai-agent-security-and-sandboxing.md)
- [Agentic SDLC and agent tool sprawl](../agentic-sdlc-and-agent-tool-sprawl.md)
- [MCP in production](../mcp-in-production.md)
- [Context engineering and tokenomics](../context-engineering-and-tokenomics.md)
- [Enterprise AI memory and LLM evaluation](../enterprise-ai-memory-and-llm-evaluation.md)
