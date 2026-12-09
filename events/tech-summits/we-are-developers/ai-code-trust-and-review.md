# Beyond File Dumps: Context Engineering for Coding Agents

**Speaker:** Animesh Dutta (Staff Engineer, AI Engineering & Tooling)  
**Session:** WeAreDevelopers Conference India 2026 â€” Track: AI Engineering (Stage 1 - powered by IBM)  
**Related Agenda Talk:** [1421] Beyond File Dumps: Context Engineering for Coding Agents | 14:40â€“15:10  
**Research & Resource Links:**
- [Chronicle SDK / Deterministic Context Packs](https://github.com/chronicle-sdk)
- [CodeGraph / Tree-sitter Code Intelligence](https://github.com/codegraph-ai)
- [Tokenomics and Context Window Efficiency](https://arxiv.org/abs/2307.03172)
- [Python AST (Abstract Syntax Tree) Documentation](https://docs.python.org/3/library/ast.html)
- [Anthropic: Context Caching and Prompt Engineering](https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching)

---

## 1. Overview: The Failure of "Raw Dumps" and "Token-Counting"

When AI coding agents fail to solve a bug or generate broken code, developers usually react in one of two counterproductive ways:
1. **The Raw Dump:** They copy-paste entire files, full stack traces, and 500 lines of dependencies into the prompt, hoping the LLM will find the needle in the haystack.
2. **The Naive Token Squeeze:** They aggressively truncate context to save money, stripping away the exact architectural invariants, types, and function signatures the LLM needed to generate a correct solution.

**Context Engineering** is the disciplined design of the agent's complete information environment. Because transformer attention degrades with context size ("lost in the middle", quadratic attention cost, and attention drift), dumping whole files into context causes **context rot**. 

The goal of modern context engineering is to construct a **deterministic, budget-allocated context packet** that supplies high-signal evidence while aggressively compressing repeated noise.

![ diagram 1](diagrams_rendered/ai-code-trust-and-review_diagram_1.png)

---

## 2. On-the-Ground Notes & Insights (From Handwritten Notes)

*Directly captured from Animesh Dutta's talk (Stage 1, handwritten notes p. 48):*

### 1. The 32k Token Budget Allocation
Rather than letting context grow unbounded, enforce strict **budget partitioning** across the context window (e.g., standard 32k token working window):
- **4k Tokens:** Core system instructions, guardrails, and coding style rules.
- **4k Tokens:** Recent turn state and task progression.
- **10k Tokens:** Verified, targeted evidence (AST slices, method signatures, relevant code snippets).
- **8k Tokens:** Narrow, typed tool definitions.
- **6k Tokens:** Output reserve for code generation and multi-step reasoning.

### 2. Eliminating Repetition: Error Compression & Targeted Verification
- **Compress Repeated Errors:** If an agent attempts 3 failed test runs, do not append 3 full 200-line stack traces. Compress repeated failures into single-line error summaries:
  $$\text{FailedRun}(\#1, \#2, \#3): \text{ AssertionError: expected 200 got 500 in } \texttt{test\_billing.py:42}$$
- **Re-read Changed Code Only:** When an edit occurs, re-read only the modified diff chunks and re-run strictly relevant unit tests rather than re-indexing the entire workspace.

### 3. Code + Git Signals: AST Slicing Over File Ingestion
Instead of whole-file dumps, use deterministic language intelligence tools:
- **Python AST & Tree-Sitter Parsers:**
  - Parse the file into an Abstract Syntax Tree.
  - Extract only the target class, method signatures, docstrings, and type annotations.
- **Static Call Graphs:**
  - Map caller/callee relationships. If editing function `process_payment()`, include only functions that directly call or are called by it.
- **Git Signals:**
  - Inspect recent `git diff` and commit history to detect which files change together (temporal coupling).
  - Boost nearby co-changed symbols into the context packet.

### 4. The Handoff Context Packet: `chronicle-sdk` & `codegraph.co`
- **Chronicle SDK (`chronicle-sdk`):**
  - Uses an agentic compression engine (`how compressor decides`) to package multi-repo context into standardized, verifiable context packets.
- **Context Packet Architecture:**
  $$\text{Code + Git Signals} \longrightarrow \text{Select & Match Symbols} \longrightarrow \text{Boost Nearby Calls} \longrightarrow \text{Handoff Context Packet (Files, Symbols, Why Related)}$$
- The context packet explicitly includes **why** a symbol or file is included, preventing the LLM from making false assumptions about unrelated code.

---

## 3. Comparing Context Strategies

| Feature | Raw File Dump | Naive Prompt Truncation | Context Engineering (AST + Git Signals) |
| :--- | :--- | :--- | :--- |
| **Token Efficiency** | Extremely Poor (burns 20kâ€“50k tokens per turn) | High token savings, but high failure rate | Optimal (extracts 2kâ€“4k tokens of high-density signal) |
| **Attention Focus** | Suffers from "Lost in the Middle" syndrome | Drops critical type definitions and imports | Pins exact symbols and signatures at top of context |
| **Error Handling** | Repetitive stack traces cause context blowout | Drops stack traces entirely | Compresses repeated failures into diffs and root causes |
| **Cost & Latency** | High quadratic latency and cost | Cheap, but wastes time on broken generations | Predictable latency, low cost, first-pass correctness |

---

## 4. Practical Implementation: Context Extraction Filter

```python
import ast

def extract_symbol_context(source_code: str, target_symbol: str) -> str:
    """Extract only the target function/class signature and body without full file overhead."""
    tree = ast.parse(source_code)
    for node in ast.walk(tree):
        if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef, ast.ClassDef)):
            if node.name == target_symbol:
                return ast.get_source_segment(source_code, node)
    return ""

def summarize_stack_trace(traceback_text: str) -> str:
    """Compress verbose stack traces into root-cause one-liners."""
    lines = [line.strip() for line in traceback_text.splitlines() if line.strip()]
    if not lines:
        return ""
    root_cause = lines[-1]
    last_file_frame = next((l for l in reversed(lines) if l.startswith("File ")), "Unknown location")
    return f"FAILED: {root_cause} at {last_file_frame}"
```

---

## 5. Summary & Actionable Checklist

1. **Stop dumping raw files:** Use AST parsers and tree-sitter tools to extract only relevant functions, type definitions, and call hierarchies.
2. **Partition token budgets explicitly:** Dedicate hard token limits to instructions, history, evidence, tools, and output generation.
3. **Compress stack traces aggressively:** Dedup repeated test failures to keep attention focused on root causes rather than boilerplate trace lines.
4. **Annotate context packets with intent:** Explicitly document *why* a particular file or symbol was included in the prompt.



