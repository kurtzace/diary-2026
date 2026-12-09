# WeAreDevelopers Conference India 2026 — Summary, Notes & Video

📺 **YouTube Walkthrough:** [WeAreDevelopers 2026: 13 Engineering & AI Sessions Explained](https://youtu.be/T3oHgGrH7io)

Bengaluru, Wed 25 – Thu 26 Nov 2026. Event id 19, agenda source: [about.md](about.md).

## Visited Sessions & Notes

| Session | Notes & Research | Diagram |
|---|---|---|
| Spec-Driven Development: A Pragmatic Look | [react-performance.md](react-performance.md) | [Diagram](diagrams_rendered/react-performance_diagram_1.png) |
| Too Many Agents: Deciding When to Use Agents, MCP Tools, Skills, Prompt or Just a Script | [career-and-leadership-ai-era.md](career-and-leadership-ai-era.md) | [Diagram](diagrams_rendered/career-and-leadership-ai-era_diagram_1.png) |
| From TypeScript to Go: How We Cut Infra Cost 26x Without Rewriting Everything | [enterprise-ai-memory-and-llm-evaluation.md](enterprise-ai-memory-and-llm-evaluation.md) | [Diagram](diagrams_rendered/enterprise-ai-memory-and-llm-evaluation_diagram_1.png) |
| Designing Resumable WebSockets | [designing-resumable-websockets.md](designing-resumable-websockets.md) | [Diagram](diagrams_rendered/designing-resumable-websockets_diagram_1.png) |
| Lessons learned after 6.7T events through PostgreSQL queues | [context-engineering-and-tokenomics.md](context-engineering-and-tokenomics.md) | [Diagram](diagrams_rendered/context-engineering-and-tokenomics_diagram_1.png) |
| Modern forecasting with sktime - foundation models, agents, and benchmarks | [modern-forecasting-with-sktime.md](modern-forecasting-with-sktime.md) | [Diagram](diagrams_rendered/modern-forecasting-with-sktime_diagram_1.png) |
| Beyond File Dumps: Context Engineering for Coding Agents | [ai-code-trust-and-review.md](ai-code-trust-and-review.md) | [Diagram](diagrams_rendered/ai-code-trust-and-review_diagram_1.png) |
| Build a Zero-Cost AI Agent in Your Browser | [zero-cost-ai-agent.md](zero-cost-ai-agent.md) | [Diagram](diagrams_rendered/zero-cost-ai-agent_diagram_1.png) |
| Agentic SDLC & Agent Tool Sprawl | [agentic-sdlc-and-agent-tool-sprawl.md](agentic-sdlc-and-agent-tool-sprawl.md) | — |
| AI Agent Security & Sandboxing | [ai-agent-security-and-sandboxing.md](ai-agent-security-and-sandboxing.md) | — |
| MCP in Production | [mcp-in-production.md](mcp-in-production.md) | — |
| Observability & SRE for AI Systems | [observability-and-sre-for-ai-systems.md](observability-and-sre-for-ai-systems.md) | — |

### Assets
- **Video:** `we-are-developers-final.mp4` ([Watch on YouTube](https://youtu.be/T3oHgGrH7io))
- **Narration Scripts:** [audio_script_tags.txt](audio_script_tags.txt) (ElevenLabs v4 tags) | [audio_script.ssml](audio_script.ssml) (SSML)
- **Remotion Project:** [remotion-project/](remotion-project/)

---

## Original Plan (22 — 15 original + 7 Plan B fills)

Bengaluru, Wed 25 â€“ Thu 26 Nov 2026. Event id 19, agenda source: [about.md](about.md).
Planned against my resume (17y full-stack: Java/Spring, React, Python, AWS/DevOps, and
recent MCP/Agentic AI work at Cisco â€” FastMCP onboarding agent, Bedrock prompt management,
AI code review, observability).

## Selected sessions (22 â€” 15 original + 7 Plan B fills, see below)

Several workshops below turned out "Fully booked / Waitlist full" in the app. Since regular
Stage/Mainstage talks are open-seating (no booking needed), the fix is to fill that freed-up
time with a regular talk instead â€” see **Fully booked workshops â†’ Plan B** section. Rows below
marked **(Plan B)** are the added talks.

### Wednesday 25 Nov

| Time | ID | Session | Why it fits |
|---|---|---|---|
| 10:00 | 1539 | Official Opening of WeAreDevelopers Conference India | Sets context for both days. |
| 10:10 | 1503 | From the IT Revolution to the Agentic Era (Thomas Dohmke, GitHub) | Mainstage keynote on IDE â†’ agent shift, frames your own move into MCP/agent tooling. |
| 10:50 | 1485 | Your Software Factory Never Sleeps: Automating Development with AI Agents **(Plan B, replaces fully-booked 1467)** | GitHub agentic automations â€” direct fit for your CI/CD & release automation work at Cisco. |
| 11:30 | 1419 | Autopsy of an Autonomous Incident: When the Agent Made It Worse **(Plan B, replaces fully-booked 1467)** | AI SRE war-story; ties to your Observability & Reliability Engineering + AI-Assisted Bug Investigation hackathon. |
| 12:10 | 1457 | What I Got Wrong Shipping an MCP Server for Live Infrastructure | You built 2 MCP servers (FastMCP onboarding + prompt mgmt) â€” this is the production war-story. |
| 12:50 | 1454 | Too Many Agents: Deciding When to Use Agents, MCP Tools, Skills, Prompt or Just a Script | Decision framework for the exact tool sprawl (MCP, prompts, Bedrock automations) you're navigating. |
| 13:30 | 1429 | From Profiler to Production: React & React Native | Matches your daily Cisco reporting-UI React work; real perf metrics vs. vanity scores. |
| 14:10 | 1515 | Your Agent Just Ran rm -rf: Sandboxing AI Agents (Docker â†’ GKE Agent Sandbox) | Security + agent tooling overlap (Cisco security work + your own coding-agent usage). |
| 14:50 | 1484 | Your AI Wrote the Code. Who Vouches for It? | Direct extension of your AI Code Review project (Bedrock/Claude/Jenkins). |
| 15:30 | 1523 | The Last Generation to Learn It the Hard Way: What Comes Next for Engineering in India | Panel on repositioning a long India engineering career as AI commoditizes delivery speed. |
| 16:10 | 1449 | Supply Chain Security for the Everyday Engineer | Maps to your "Secure Connectivity & Dependency Maintenance" work. |
| 16:50 | 1456 | We Deleted Our Observability Stack and Rebuilt It with OTEL (12â†’4 engineers, 20K+ clusters) | Matches your Observability & Reliability Engineering work (Splunk, Prometheus, PagerDuty). |

### Thursday 26 Nov

| Time | ID | Session | Why it fits |
|---|---|---|---|
| 10:00 | 1446 | Shipping MCP to Real Users: Scaling, Auth, and the PII Leak You Didn't See Coming | Near-exact overlap: MCP servers + PII cleaning for log exports, both things you've shipped. |
| 12:00 | 1452 | Did the Model Improve, or Just the Score? A Developer's Guide to LLM Evaluation | Relevant to evaluating your Bedrock/Claude AI code-review and bug-investigation prototypes. |
| 12:40 | 1476 | Modernize with Confidence: Secure Legacy Modernization in Action **(Plan B, replaces fully-booked 1470)** | Legacy-to-modern migration + security â€” mirrors your SocGen .NET Core modernization and Cisco dependency work. |
| 13:20 | 1501 | Migrating 47 TB in Under 48 Hours: Lessons from the Front Lines **(Plan B, replaces fully-booked 1470)** | Large-scale data migration war-story, fits your AWS RDS/backend modernization work. |
| 14:00 | 1479 | Stop Counting Tokens, Start Making Them Count | Cost side of the agentic tools (Bedrock, prompt management) you've shipped. |
| 14:40 | 1421 | Beyond File Dumps: Context Engineering for Coding Agents | Context-feeding strategy relevant to your RAG onboarding assistant. |
| 15:20 | 1513 | What Did the Human Actually Approve? Binding Approval to AI Agent Actions **(Plan B, replaces fully-booked 1497)** | Agent approval/audit trails â€” ties to your Data Loss Prevention project and AI code review trust work. |
| 16:00 | 1427 | Enterprise AI Memory at Scale | Direct follow-on from your Bedrock Knowledge Bases + Titan embeddings onboarding assistant. |
| 16:40 | 1450 | Teaching AI Coding Agents to Build It Right the First Time **(Plan B, replaces fully-booked 1497)** | Coding-agent output quality â€” same theme as your AI Code Review project. |
| 17:20 | 1488 | 5 Things in Tech That Matter Now - 2026 Edition (Christian Heilmann) **(Plan B, replaces fully-booked 1497 + good closer I'd missed)** | Mainstage closer by the same speaker who opened Wednesday â€” strong bookend for the event. |

### Session ids to paste into the WAD app

Final list â€” Plan B fills included, 22 total:

```
1539,1503,1485,1419,1457,1454,1429,1515,1484,1523,1449,1456,1446,1452,1476,1501,1479,1421,1513,1427,1450,1488
```

## Runner-up alternatives (same time slot as a pick above)

- 10:50 Wed vs 1485 "Your Software Factory Never Sleeps" (GitHub agentic automations) â€” skipped, also strong.
- 11:30 Wed: 1419 "Autopsy of an Autonomous Incident", 1468 "Beyond vibe coding" (mainstage), 1420 "Beware of Strangers Bearing Code" â€” all strong, no pick made this slot to keep total â‰¤15.
- 12:10 Wed vs 1457: 1521 "Reviewing, Hosting, and Collaborating: Agentic Git Forge"
- 12:50 Wed vs 1454: 1436 "How We Cut Our API's p99 Latency"
- 13:30 Wed vs 1429: 1533 "Govern the runtime. Not the agent. (Docker)"
- 14:10 Wed vs 1515: 1478 "Ship Happens: Guardrails for AI-Written Code", 1461 "Architecting Secure and Encrypted Microservices in K8s"
- 14:50 Wed vs 1484: 1498 "From TypeScript to Go: How We Cut Infra Cost 26x"
- 15:30 Wed vs 1523: 1516 "Your AI Agents Are Bleeding Tokens", 1455 "ULTRON: Your Agent Has No Hands"
- 16:10 Wed vs 1449: 1462 "From Monolith to Phases: Restructuring Terraform Deployments"
- 16:50 Wed vs 1456: 1442 "Prompt Debt: Why Your AI System Is Frozen in Time" (also matches your Prompt Management project)
- 10:00 Thu vs 1446: 1435 "How is SWE & EM roles are changing in the age of AI", 1438 "Java is Coming for Python's Lunch"
- 12:00 Thu vs 1452: 1538 "Panel: AI in Production - What It Takes to Ship"
- 14:00 Thu vs 1479: 1471 "Decision models for developers who use LLMs"
- 14:40 Thu vs 1421: 1528 "Panel: Rebuilding Engineering Around Agents"
- 16:00 Thu vs 1427: 1506 "Spring Boot Beyond the Defaults" (matches your Spring background), 1499 "IAM as a Platform Service"

## Fully booked workshops â†’ Plan B

All workshops at this event fill up fast â€” by the time I checked, every workshop in my
original "book separately" list (and most others on the agenda) showed "Fully booked Â·
Waitlist full" in the app. Regular Stage/Mainstage talks don't need booking (open seating),
so the fix per workshop is below. Keep checking the app occasionally â€” waitlists do move if
someone cancels.

| Workshop (fully booked) | Time | What it would've covered | Plan B |
|---|---|---|---|
| [1467] Beyond Vibe Coding: Mastering SDD with Google Antigravity & Cloud Run MCP | Wed 10:50-12:50, Room 9 | Spec-driven development, Antigravity, Cloud Run MCP | Attend 1485 (10:50) + 1419 (11:30) instead â€” both added to the table above. |
| [1448] Speed or Security? Why Not Both for Your Coding Agents (Docker) | Wed 13:15-15:15, Room 5 | Docker sandboxing for coding agents | No change needed â€” your existing picks 1429 (13:30) and 1515 (14:10) already cover this window and 1515 covers similar ground (agent sandboxing). |
| [1524] Build Otto: Ship an AI Agent Without Redeploying (LaunchDarkly) | Wed 15:30-17:30, Room 5 | Feature-flagged agent runtime config | No change needed â€” 1523 (15:30), 1449 (16:10), 1456 (16:50) already fill this window. |
| [1470] CI. CD. AI. Welcome to Continuous AI | Thu 12:30-14:30, Room 6 | Continuous AI / CI-CD-for-agents patterns | Attend 1476 (12:40) + 1501 (13:20) instead â€” both added to the table above. |
| [1497] From Spring Boot to Spring AI: A Java Developer's Journey into Agentic Systems | Thu 15:10-17:10, Room 7 | Java/Spring Boot â†’ Spring AI agentic systems | Attend 1513 (15:20) + 1450 (16:40) instead, plus 1488 (17:20) as a closer â€” all added to the table above. This window didn't actually conflict with 1427 (16:00) either way since the workshop would have overlapped it. |

If any workshop seat frees up on the waitlist and you'd rather take the hands-on session over
the Plan B talk, go for the workshop â€” these substitutions are just insurance, not a downgrade
you need to defend.

## Research notes (background reading before the talks)

- [mcp-in-production.md](mcp-in-production.md) â€” sessions 1457, 1446
- [agentic-sdlc-and-agent-tool-sprawl.md](agentic-sdlc-and-agent-tool-sprawl.md) â€” sessions 1503, 1454
- [ai-agent-security-and-sandboxing.md](ai-agent-security-and-sandboxing.md) â€” sessions 1515, 1449
- [ai-code-trust-and-review.md](ai-code-trust-and-review.md) â€” session 1484
- [observability-and-sre-for-ai-systems.md](observability-and-sre-for-ai-systems.md) â€” session 1456
- [context-engineering-and-tokenomics.md](context-engineering-and-tokenomics.md) â€” sessions 1421, 1479
- [enterprise-ai-memory-and-llm-evaluation.md](enterprise-ai-memory-and-llm-evaluation.md) â€” sessions 1427, 1452
- [react-performance.md](react-performance.md) â€” session 1429
- [career-and-leadership-ai-era.md](career-and-leadership-ai-era.md) â€” session 1523



