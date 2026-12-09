# Too Many Agents: Deciding When to Use Agents, MCP Tools, Skills, Prompt or Just a Script

## Handwritten / OCR Notes

> Full OCR transcription for this talk is available in `ocr_transcriptions.json` under the relevant page entries (e.g., `page_21`, `page_22`).

## Research & Resource Links

- [Model Context Protocol (MCP) Specification](https://modelcontextprotocol.io/)
- [Anthropic Building Effective Agents Guide](https://www.anthropic.com/research/building-effective-agents)
- [OpenAI Swarm / Multi-Agent Orchestration Patterns](https://github.com/openai/swarm)
- [LangChain LangGraph: Multi-Agent Architectures](https://langchain-ai.github.io/langgraph/)
- [Comcast Open Source Technology](https://github.com/Comcast)
- [FastMCP Framework for Python & TypeScript](https://github.com/jlowin/fastmcp)

**Speaker:** Suriyaa Thiyagarajan (Principal Engineer / Architect, Comcast)  
**Session:** WeAreDevelopers Conference India 2026 â€” Track: AI Agents (Stage 4)  
**Related Agenda Talk:** [1454] Too Many Agents: Deciding When to Use Agents, MCP Tools, Skills, Prompt or Just a Script | 12:50â€“13:20  
**Research & Resource Links:**
- [Model Context Protocol (MCP) Specification](https://modelcontextprotocol.io/)
- [Anthropic Building Effective Agents Guide](https://www.anthropic.com/research/building-effective-agents)
- [OpenAI Swarm / Multi-Agent Orchestration Patterns](https://github.com/openai/swarm)
- [LangChain LangGraph: Multi-Agent Architectures](https://langchain-ai.github.io/langgraph/)
- [Comcast Open Source Technology](https://github.com/Comcast)
- [FastMCP Framework for Python & TypeScript](https://github.com/jlowin/fastmcp)

---

## 1. Overview & Problem Statement

As multi-agent systems exploded into mainstream engineering, teams began turning every software task into an autonomous agent loop. The result has been catastrophic operational overhead: runaway token expenses, cascading database connection exhaustion, non-deterministic latency spikes, and unmaintainable multi-agent meshes.

At Comcast, an outage caused by unconstrained autonomous agents bombarding databases highlighted the fundamental lesson: **Most workflows do not need an agent.** Engineering teams must employ a rigorous, disciplined decision hierarchy to select the simplest, safest, and most deterministic abstraction.

![ diagram 1](diagrams_rendered/career-and-leadership-ai-era_diagram_1.png)

---

## 2. On-the-Ground Notes & Insights (From Slides & Handwritten Notes)

*Directly captured from Suriyaa Thiyagarajan's talk (Stage 4, slide photos pp. 21â€“22, handwritten notes pp. 38â€“39):*

### Act 3: Stop at the First Yes â€” The Four Questions (in Order)
1. **Can I write the steps down?** $\rightarrow$ **Write a script.**
2. **Is it one judgment on text or data?** $\rightarrow$ **A single prompt will do.**
3. **Is it a known procedure that needs some judgment?** $\rightarrow$ **Package it as a skill.**
4. **Is the path truly unknown, and a mistake recoverable?** $\rightarrow$ **Now, an agent.**
- *Separately:* **Will many callers reuse it?** $\rightarrow$ **Expose it as a typed MCP tool.**
- *The Golden Safety Rule:* **Can't undo it? The agent advises. A human approves.**

### Act 4: Multi-Agent Decisions â€” Before You Add Agent Number Two
Run through four strict boundary tests before splitting into multiple agents:
- **Test 1: Different permissions?** A separate trust/authorization boundary justifies a separate agent.
- **Test 2: Different context?** Work that would overflow or confuse a single context window.
- **Test 3: Real parallel work?** Independent subtasks that can safely execute concurrently.
- **Test 4: Different owner?** A team that must independently build, ship, and evaluate it on its own.
- **Rule of Thumb:** *Passed none? Keep one agent and give it another tool or a skill.*

### Real-World Incident Case Study: Comcast Outage
- Architecture had decomposed operations into six distinct agents: **Planner $\rightarrow$ Collector $\rightarrow$ Analyzer $\rightarrow$ Remediator $\rightarrow$ Reviewer $\rightarrow$ Reporter**.
- During an incident triage, all agents independently queried production databases in uncontrolled retry loops, saturating connection pools and CPU, triggering a massive downstream outage.
- **Key Takeaways:**
  - Enforce **bounded capabilities** and **budgets in code** (hard limits on max LLM turns, tool invocation counts, retry ceilings, and spend).
  - Use **narrow typed tools** instead of open-ended database or shell access.
  - Implement **stop orders** and circuit breakers.

### Tool & MCP Hygiene (pp. 38â€“39)
- **Tool Descriptions:** Must clearly articulate *intent*, *when to use*, *when NOT to use*, *expected result format*, and *what to do when unsure*.
- **Structured Error Messages:** Return machine-parseable error responses to guide agent recovery without hallucination:
  ```json
  {
    "error": "INSUFFICIENT_FUNDS_OR_INVALID_TIER",
    "message": "User balance $42.00 is below minimum transaction threshold $50.00.",
    "why": "Transaction rejected by core payment ledger.",
    "retryable": false,
    "next_steps": ["Prompt user for alternative payment method", "Abort checkout flow"],
    "do_not": ["Do not retry payment with the same card"]
  }
  ```
- **Harnessing & Splitting Tools:**
  - Avoid tool sprawl (e.g., exposing 11 distinct refund tools confuses LLM tool choice).
  - Bundle into a single harness tool: `refund(action: 'full' | 'partial' | 'to_wallet')`.
  - Split single vs. bulk actions to **limit blast radius**.
- **Destructive Operations:**
  - Enforce **Plan $\rightarrow$ Confirm $\rightarrow$ Apply** pattern.
  - Generate a `plan_id` via a dry-run tool with an expiration time (e.g., expires in 5 minutes).
  - Executing tool requires `plan_id` and explicit human approval token (`approval_id`).

### The Agentic Lifecycle: Trace, Record, Measure, Replay
- Agents must **earn autonomy** through real-world evaluation benchmarks:
  $$\text{Capture trace of failed run} \longrightarrow \text{Classify error} \longrightarrow \text{Add to Eval suite} \longrightarrow \text{Fix in code/tool} \longrightarrow \text{Rerun} \longrightarrow \text{Promote to higher autonomy}$$
- Record token burn, retries, step latency, and budget compliance across every run.

---

## 3. Deep-Dive Comparison: Abstraction Matrix

| Abstraction | Latency | Determinism | Cost / Run | Best For | Failure Mode |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Script (Bash/Python/Go)** | Sub-millisecond | 100% Deterministic | \$0.00 | Data formatting, API syncing, file transformations | Syntax errors, unhandled exceptions |
| **Single Prompt** | 500ms â€“ 2s | High (with JSON Schema) | \$0.0005 â€“ \$0.01 | Summarization, sentiment analysis, entity extraction | Hallucinated facts, prompt drift |
| **Skill (SOP / Recipe)** | Variable | Medium-High | \$0.01 â€“ \$0.05 | Structured multi-step workflows guided by human steps | Step skips, misinterpreting instructions |
| **MCP Tool** | Fast (RPC/HTTP) | Deterministic code execution | \$0.00 | Providing external read/write capabilities to LLMs | Schema mismatch, permission escalation |
| **Autonomous Agent** | Seconds to minutes | Low (Probabilistic) | \$0.05 â€“ \$2.00+ | Truly open-ended exploration with ambiguous paths | Infinite loops, token exhaustion, DB hammering |

---

## 4. Architectural Patterns & Guardrails

### The Circuit Breaker & Budget Guard
```python
class AgentExecutionBudget:
    def __init__(self, max_turns=10, max_cost_usd=0.50, max_retries=3):
        self.max_turns = max_turns
        self.max_cost_usd = max_cost_usd
        self.max_retries = max_retries
        self.current_turns = 0
        self.current_cost = 0.0

    def record_turn(self, tokens_in: int, tokens_out: int, cost_per_1k: float):
        self.current_turns += 1
        self.current_cost += ((tokens_in + tokens_out) / 1000) * cost_per_1k
        if self.current_turns > self.max_turns:
            raise RuntimeError("BudgetExceeded: Maximum agent turns reached.")
        if self.current_cost > self.max_cost_usd:
            raise RuntimeError("BudgetExceeded: Spend ceiling reached.")
```

---

## 5. Summary & Actionable Checklist

1. **Default to the lowest abstraction:** If it can be a script, write a script. Only escalate to an agent when the path is unknown and errors are non-fatal.
2. **One agent until proven otherwise:** Do not add a second agent unless you have differing trust boundaries, disjoint context spaces, true parallel execution, or separate team ownership.
3. **Equip tools with descriptive, defensive schemas:** Explain when not to use them and return structured recovery guidance on failures.
4. **Implement Plan-Confirm-Apply for destructive actions:** Never give autonomous agents direct mutation rights without human-in-the-loop confirmation.



