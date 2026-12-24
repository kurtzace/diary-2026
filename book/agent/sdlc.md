Feature Comparison Summary

| SDLC Phase | Google Antigravity | Claude Cowork | GitHub Copilot |
|---|---|---|---|
| Requirement analysis | Automated extraction from conversations and documents | Collaborative brainstorming and structured documentation | Prototype code generation from requirements |
| Design automation | Generates architectural diagrams and artefacts | Records design meetings and formalises documents | Boilerplate code and configuration generation |
| Development assistance | Automated build orchestration and code integration | Contextual advice and peer review facilitation | Real-time code suggestions and auto-completion |
| Testing and QA | Automated test case generation and execution | Test plan management and defect coordination | Unit and integration test code suggestions |
| Operations and monitoring | Deployment automation and anomaly detection | Aggregates logs, feedback, and incident analysis | Deployment scripts and monitoring dashboard generation |
| Collaboration | Integrates with multiple tools and platforms | Optimised for distributed team interactions | Integrates with code editors and version control |



Cost Benefits and Quality Improvement

AI integration reduces costs and accelerates timelines by optimizing several key areas:
- Shifting Left: Bringing testing, security checks, and design validation into the early requirements and planning phases.
- Automation: Streamlining test generation, manual code reviews, and documentation.
- Quality Metrics: Improving critical DORA metrics such as Deployment Frequency, Lead Time for Changes, Mean Time to Recovery (MTTR), and Change Failure Rate.
- Enhanced Observability: Providing structured logging and telemetry to proactively catch anomalies before they reach production.

🔮 Future Trends in AI-Driven SDLC

The next generation of AI in software development will evolve past simple code completion tools into autonomous agents and advanced frameworks:
- AI Agents: Multi-agent architectures will collaborate to generate code, plan tasks, run tests, and reconcile outcomes against system constraints.
- Advanced RAG: Retrieval-Augmented Generation will mature into hybrid retrieval and program synthesis, using abstract syntax trees (ASTs) for precise codebase mapping.
- Model-Based Testing: Shifting toward property-based testing, fuzzing, and autonomous API contract generation.
- Policy-as-Code: Enforcing architecture rules, safety boundaries, and compliance frameworks automatically during the build process.

🛡️ Security and Privacy Considerations

While AI introduces immense efficiency, it also expands the attack surface, requiring new defensive guardrails:
- Data Leakage: Preventing proprietary source code, credentials, or sensitive customer data from being exposed through model prompts.
- Supply Chain Risks: Guarding against "AI hallucinations" that might recommend non-existent packages, leaving systems vulnerable to typosquatting or malicious package injection.
- Model Integrity: Protecting training pipelines from poisoned data and securing model weights against unauthorized access.
- Governance and Compliance: Establishing "privacy-by-design" structures, including data residency compliance, audit logging for AI actions, and human-in-the-loop validation for high-risk deployments.


# Harness engineering
Course The complete roadmap to FDE and AI Architect with Agent Harness Engineering, LangGraph, ADLC, MCP, AWS AgentCore, Evals: Udemy Ed Donner (nebula.ai/JP morgan)


FDE: Applied AI engineering

https://edwarddonner.com/2026/10/14/ai-fde-the-forward-deployed-engineer-agentic-ai-architect/

https://github.com/ed-donner/undercover/


- AI Engineering: Agent loops and tools, Frontier LLMs and agents, Model selection, Agent frameworks, Coding agents, The ADLC, Open-source & local models, Token cost, Context engineering, Harness engineering. (Technologies: OpenAI SDK, OpenRouter, LangChain, Claude Code, Claude Agent SDK)
- AI Architecture: System design, Agent architecture, Evals and observability, Cost and speed trade-offs, Agentic RAG and memory, MCP, Durable state, Human in the loop, Agent swarms, Self-improvement. (Technologies: Langfuse, Qdrant / vector db, MCP, LangGraph, Supabase)
- Forward Deployed Engineering: Customer discovery, Governance & compliance, Security and guardrails, API and MCP gateways, Enterprise context layer, Enterprise integrations, Cloud infrastructure, Production deployment, Operational handover, Adoption. (Technologies: Serverless, AWS AgentCore Gateway, AWS AgentCore Policy, AWS AgentCore Memory, AWS AgentCore Runtime)


openrouter.ai - free models

OPENROUTER_API_KEY
```
OPENROUTER_BASE_URL = "https://openrouter.ai/api/v1"
openrouter = OpenAI(base_url=OPENROUTER_BASE_URL, api_key=openrouter_api_key, timeout=120, max_retries=5)
messages = [
    {"role": "system", "content":
    user...
response = openrouter.chat.completions.create(model="openrouter/free", messages=messages)
display(Markdown(response.choices[0].message.content)) #response.model
```
```python
read_web_page_json = {
    "type": "function",
    "function": {
        "name": "read_web_page",
        "description": "Read a web page and return the text on the page",
        "parameters": {
            "type": "object",
            "properties": {
                "url": {
                    "type": "string",
                    "description": "The full URL of the web page to request"
                }
            },
            "required": ["url"]
        }
    }
}

tools = [read_web_page_json]
```

```python
def read_web_page(url):
    try:
        response = requests.get(url, timeout=10); response.raise_for_status() 
        soup = BeautifulSoup(response.text, "html.parser"); body_tag = soup.body
        body_text = body_tag.get_text(separator="\n", strip=True)
        return body_text


for step in range(1, max_steps + 1):
    response = openrouter.chat.completions.create(model=MODEL, messages=messages, tools=tools)
    message = response.choices[0].message
    print(f"Step {step} answered by {response.model}")

    text = (message.content or "").strip()
    if text:
        display(Markdown(text))

    if message.tool_calls:
        messages.append(message)
        for tool_call in message.tool_calls:
            messages.append(handle_tool_call(tool_call))
    elif text:
        return
    else:
        print("The reply was empty, so we ask again")

print("The agent ran out of steps")
```

## install
winget install xxx --version ...

uv sync

vscode plugin: python , jupyter

ctrl+backtick - terminal

shift+enter

https://github.com/ed-donner/undercover/blob/main/setup/setup.ipynb


## Def
LLM:statical pattern matcher

End App tricks: 1. Autoregression: next token. 2. Chat: conversations, RLFH. 3. Reasoning: step by step. RLVR(verifiable rewards). 4. mem 5. Context. 6. Tools

1k tokens in 750 words 

artificialanalysis.ai: benchmarking

metr.org: find bugs,bugger overflow, exploit contract, ML research codebase bug complex

Agent: LLM with tools in loop to achieve a goal. LLM+Harness . LLM controls workflow, sys can do work for you. 


> There are many agent frameworks but they largely do the same things
- Tool calling
- Agent loop
- Structured outputs
- MCP
> They sit on a spectrum from lightweight to opinionated & batteries-included (Direct LLM, Langchain, L..Graph, Strands, Agents SDK, Many(ADK/Agno/Mastra/PydanticAI), CrewAI, DeepAgent,ClaudeAgentSDK
- Built-in tools
- Guardrails
- Observability
- Sandboxes
- Human in the loop


Intel vs Cost: Pareto Frontier line https://paretonet.dev/

## response
```
class CalendarEvent(BaseModel):
    decision: Literal["no","yes"]
    ...
completion = client.chat.completions.parse( model=...",  messages=.., response_format=CalendarEvent, reasoning_effort=effort,  extra_body={"provider": {"require_parameters": True}},)
event = completion.choices[0].message.parsed
```


## jev
```
JEV = "typesafe/jev-1.13"
JEV_QUESTION = {
    "type": "choice",
    "instructions": "You are a .... Decide `claim` using `policy_wording` and...",
    "criteria": { "approve": "The wording ....",  "decline": "... does not cover the claim.",  "refer": "team needs to look at it, .....",  }, }

openrouter_decisions = OpenRouter(api_key=openrouter_api_key, timeout_ms=60_000)
    state = {"policy_wording": policy_wording, "policy": policies[claim["policy_id"]], "claim": claim}
    response = openrouter_decisions.alpha.decisions.create(model=JEV, state=state, questions={"decision": JEV_QUESTION})
    answer = response.answers["decision"]
    return {
        "claim_id": claim["claim_id"],
        "decision": answer.choice,
        "confidence": answer.confidence,
        ....
```

## langchain
`agent = create_agent(model=luna, tools=[get_policy, record_decision], system_prompt=AGENT_SYSTEM_PROMPT)`
`result = agent.invoke({"messages": [{"role": "user", "content": make_claim_prompt(claims[0])}]}); for message in result["messages"][1:]:`


## ADLC

### Harness
Claude: /login 

Kiro/Antigravity/Cursor/Vscode (copilot)

Cli:opencode/Pi/calude code/codex/gemini/cursor

Nov25: opus

5.5 opus

luna cheap


Opencode: could use openrouter or kimik3, deepseek flash. 

" Zen: pay as you go, free models.

Brief-> phases -> challenge/evidence

AGENTS.MD / Claude.md (goals/success criterial / code standards/repository conventions and validation rules - occassionally use IMPORTANT)

[example](https://github.com/ed-donner/undercover/blob/week1day3-end/AGENTS.md)

other areas
```
docs/SPEC.md: what the business needs
docs/TECH_STACK.md: the tech choices
docs/CODE_STANDARDS.md: how to write the code
docs/PROCESS.md: how to plan, build and check the work
docs/BRAND.md: the look
docs/STATUS.md: what's built so far and how to run it
```

Permission mode: Manual/Accept edits/Plan/Auto (less decision) / Bypass permission (--dangerously-skip-permissions)

/compact, /clear checkpoints / rewind / options (pros and cons)

mcp

skills (header)

```
npx @playwright/mcp@latest
npx @playwright/mcp@latest --headless --browser chromium

"playwright": {
    "command": "npx",
    "args": ["@playwright/mcp@latest"]
  }

claude mcp add --transport http notion https://mcp.notion.com/mcp
claude mcp list
```


### meat
Agent development lifecycle

AI/Agentic Development Lifecycle

3 Ps: Platform (harness:stage/skills/inte/subagents/agent teams) / Process (harden: ci-cd/andbox/gateways) / people


### harden
1. format/lint
`ruff check` for python

eslint/prettier typescript

2. pyright python, strict mode typescript

3. pytests / vitest: 80% example

4. e2e

5. lefthook (pre-commit)


hooks in claude code

### Claude
plan 
then implement

### Humans
Accountability, eval, judgements, taste, harness


### terms
Inference: predic 1 tok at a time - feed token back - auto regression

GPU: vram - video ram. 

Bandwidth of GPU: rate at which data moves between a GPU’s memory and its processing cores, typically measured in GB/s, and it directly affects how efficiently the GPU can process data-intensive workloads.


Open-source: eg: K2 - weights / training data are published. 

Open weights: training is private - but weights are free - Quwn, genna4, deep seek

Restricted: Open weights that limits commercial use: kimi k3, mistral


Open weights: mimo (xiomi),glm from z.ai (commerical warch) kimik3 nmoonshot (watch out for commercial) , deepseek flash

Cloud host: Groq (not k), cerebras. Hardware/monitoring / scaling. 

Proprietory: Soc2, Info-sec 


Muse glimmer: meta: open-weight


Dense:every weight works on every toekn: 

### Mix of experts: Moe: 
part of model is calculated: router: uses multiple specialized submodels and a learned router—or “gate”—to select which expert processes each input. This increases model capacity while activating only part of the network for each token, reducing computation compared with an equally large dense model

Qwen3-30B-A3B (30.5B total, 3.3B active). speed. cheaper train. * of 256 experts - 1 shared, 

### Quantization
16 bits - 2 bytes - 65k

2 bits - 256 (empherical)

1b param model - 2gb on disk 

RequiredVRAM(GB)=ParameterCount(Billions)×2(BytesforFP16)


VRAM (in GB) = Parameters (in billions) x (effective bits per weight ÷ 8)

Quantization aware training


File format: safe tensors: 


GGUF: llama.cpp


MLX: apple silicon

-it - intruction tuned

QAT: quant aware training

e4b : effective 

Q4_K_M is the recommended default quantization: it cuts a 7B model from 14 GB to 4.5 GB with under 1% quality loss, and runs on any 6 GB+ GPU.


Distillation: student teacher setup. reduce size/less intel




### Local


llmfit: One command to find what runs on your hardware. `llmfit recommend --json --limit 3`

`uv tool install llmfit`

ollama

LM studio


| Audience | Tool | Description | Hardware |
|---|---|---|---|
| One person | [Ollama](https://ollama.com/) | Open-source command-line and desktop app | Mac, PC, and Linux |
| One person | [LM Studio](https://lmstudio.ai/) | Free closed-source desktop app | Mac, PC, and Linux |
| Under the hood | [llama.cpp](https://github.com/ggml-org/llama.cpp) | Original C/C++ engine inside both apps | CPU and any GPU |
| Under the hood | [mlx-lm](https://github.com/ml-explore/mlx-lm) | Apple's own engine for Macs | Apple silicon only |
| Many users | [vLLM](https://github.com/vllm-project/vllm) | Standard for serving many users | NVIDIA and AMD GPUs |
| Many users | [SGLang](https://github.com/sgl-project/sglang) | vLLM's main rival for serving at scale | NVIDIA and AMD GPUs |

ollama serve
ollama list
ollama pull quan3.5:4b 
port 11434
gemma4:e2b-it-qat

### deploy
| Hardware / Option | Price | Memory | Bandwidth | Biggest model | Speed |
| --- | --- | --- | --- | --- | --- |
| **Mac Studio, M5 Ultra**
*(Most memory in one box)* | **$9,499**
*(from $5,499)* | **256 GB**
*(unified)* | **1.2 TB/s** | **400B**
*(Qwen 3.5 397B)* | **48 tok/s**
*(measured)* |
| **NVIDIA DGX Spark**
*(Suited to MoE models)* | **$4,699**
*(list price)* | **128 GB**
*(unified)* | **273 GB/s** | **200B**
*(NVIDIA's figure)* | **12 tok/s**
*(measured)* |
| **RTX 5090 PC tower**
*(700 to 900 W at the wall)* | **$8,500**
*(to $9,500 built)* | **32 GB**
*(VRAM)* | **1.8 TB/s** | **35B**
*(Qwen 3.6 35B)* | **75 tok/s**
*(measured)* |
| **Runpod**
*(Rent an RTX PRO 6000)* | **$2.09/h**
*($1,526/month)* | **96 GB**
*(VRAM)* | **1.8 TB/s** | **120B**
*(Qwen 3.5 122B)* | **75 tok/s**
*(estimate)* |


Openrouter:
-----

z.ai may not have structured output

select precision

order: 

allow_fallbacks

quantizations

5.5% card fee

### Cost
/compact /clear oftern

short agents.md

avoid resuming on full session

cache for 1 hr mostly - most providers

cheaper model


## LANGFUSE

### Cohen's kappa for agent evaluations

Accuracy can be misleading when one decision is much more common than another. For example, if 14 of 25 claims are approvals, an agent that approves every claim is 56% accurate despite never identifying a rejection. Cohen's kappa adjusts observed agreement between the agent and human handlers for the agreement expected by chance, based on each one's decision distribution:

```python
from sklearn.metrics import cohen_kappa_score

kappa = cohen_kappa_score(results["handler"], results["agent"])
```

A kappa of 1 means perfect agreement; 0 means agreement is no better than chance. Include kappa alongside accuracy and a confusion matrix when evaluating agent decisions, especially with imbalanced outcomes.

### Langfuse datasets and experiments
https://github.com/ed-donner/undercover/blob/main/labs/week2day1.ipynb
Store evaluation examples as a named Langfuse dataset so agent versions can be run against the same cases. Each item should have a stable ID (for example, the claim ID), the input, the expected output such as the handler's decision, and optional metadata such as difficulty or a small-run flag. Recreating an item with the same ID updates it in place.

```python
DATASET = "harder-claims"
langfuse.create_dataset(
    name=DATASET,
    description="Harder claims with the handlers' decisions",
)

for claim in claims:
    label = labels[claim["claim_id"]]
    langfuse.create_dataset_item(
        dataset_name=DATASET,
        id=claim["claim_id"],
        input=claim,
        expected_output={"decision": label["decision"]},
        metadata={"tiny": label["tiny"]},
    )
```

Run the agent over the dataset as a Langfuse experiment and attach scores and traces to the run. Langfuse retains each run, allowing side-by-side comparison of scores and traces across agent or prompt versions.

#### Run a baseline experiment

Define a task that runs the baseline agent for one dataset item, then pass that task and the dataset items to `langfuse.run_experiment`. Per-item evaluators score each claim; run-level evaluators can calculate aggregate metrics such as accuracy or kappa. Repeat the experiment when measuring run-to-run variability, and keep concurrency low when model limits or ordering matter.

```python
def baseline_task(*, item, **kwargs):
    return decide(baseline_agent, item.input)

baseline = langfuse.run_experiment(
    name="Baseline",
    description="The agent works out each payout itself",
    data=items,
    task=baseline_task,
    evaluators=[score_claim],
    run_evaluators=[score_run],
    max_concurrency=1,
)
print(baseline.format())
```

`run_experiment` records the item results, scores, and traces in Langfuse. Use the formatted summary and aggregate evaluator outputs to compare this baseline with later agent or prompt versions.

#### Agent task, evaluators, and run metrics

The task function calls the agent with a prompt for one claim. Passing `langfuse_handler` through the callback config records the model calls as traces. The agent result is paired with the recorded claim decision, payout, and rationale; model-call costs are summed from AI message token usage and included in the output. A fallback answer keeps the task output structured if no recorded answer exists.

```python
def decide(agent, claim):
    """Run an agent on one claim and return its decision and model-call cost."""
    result = agent.invoke(
        {"messages": [{"role": "user", "content": make_user_prompt(claim)}]},
        config={"callbacks": [langfuse_handler]},
    )
    answer = recorded.get(
        claim["claim_id"],
        {"decision": "refer", "payout": 0.0, "rationale": "Nothing recorded"},
    )
    cost = sum(
        message.response_metadata["token_usage"]["cost"]
        for message in result["messages"]
        if message.type == "ai"
    )
    return {**answer, "cost": cost}
```

`score_claim` is the item evaluator: it returns a `right` score from `is_right` and a `mistake_cost` score from `mistake_cost`. The `right` check requires the decision to match and the payout to be within one dollar. `score_table` turns item results into one row per claim, placing the agent answer beside the handler's expected decision and payout, with correctness, mistake cost, model cost, and rationale.

`score_run` is the run evaluator. It builds that table, computes aggregate metrics, and returns each metric as a Langfuse evaluation score:

- `decision_accuracy`: share of decisions matching the handler (the confusion matrix diagonal).
- `accuracy`: share of claims with both the right decision and payout within one dollar.
- `precision`: among agent approvals, share that handlers also approved.
- `recall`: among handler approvals, share the agent approved.
- `kappa`: decision agreement adjusted for chance agreement.
- `cost_of_mistakes`: sum of the business cost assigned to incorrect answers.
- `straight_through`: share of claims the agent decided to approve or reject instead of referring.
- `llm_cost`: total model-call cost for the run.

These metrics expose different trade-offs: decision agreement, payout correctness, approval quality, referrals, and operational or business cost.

#### Reading the confusion matrix and metrics

For a binary approve/reject view, put the handler's decision on the rows and the agent's decision on the columns. The diagonal cells are correct decisions; off-diagonal cells are errors. (If the agent can also return `refer`, show it as a third predicted column or report it separately.)

| Handler \ Agent | Approve | Reject |
|---|---:|---:|
| Approve | True positive (TP) | False negative (FN) |
| Reject | False positive (FP) | True negative (TN) |

- **Decision accuracy** = `(TP + TN) / (TP + TN + FP + FN)`: the share of decisions on the diagonal.
- **Precision** = `TP / (TP + FP)`: of the claims the agent approved, the share handlers approved too. Low precision means too many false approvals.
- **Recall** = `TP / (TP + FN)`: of the claims handlers approved, the share the agent caught. Low recall means too many missed approvals.
- **Cohen's kappa** = `(observed agreement - chance agreement) / (1 - chance agreement)`. It adjusts diagonal agreement for the agreement expected from the agent's and handlers' overall decision frequencies. A value of 1 is perfect agreement; 0 is chance-level agreement; a negative value is worse than chance. This helps expose misleading accuracy when one decision dominates.

For claims, a correct decision can still have the wrong payout. The `accuracy` metric in this example is stricter than decision accuracy: `is_right` requires the decision to match and the payout to be within $1 of the handler's payout. `mistake_cost` assigns a business penalty to each incorrect answer; `cost_of_mistakes` sums those penalties over the run. So the confusion matrix evaluates the decision label, while payout accuracy and mistake cost measure the financial consequence.

Precision and recall need an explicit positive class; here it is `approve`. If `approve` is not the business-critical outcome, choose and document the relevant positive class before interpreting those scores.



## Rag
embedding model / encoders - text to numbers/vector

There's different things like query rewriting when you use an LLM

to rewrite the user's question.

There's document rewriting when you break up your chunks differently,

semantic chunking.

There's query expansion, there's re-ranking, there's hierarchical RAG,

there's graph RAG, so much.

So there was a lot of frameworks and layers and abstractions

and complexities that got built around RAG just to try

and improve this retrieval process. but newest is agentic rag

Agentic rag
<img src="https://i.ibb.co/zHs5cM5v/image.png" alt="image" border="0">



https://ai-tldr.dev/learn/rag/rag-evaluation/retrieval-precision-recall-mrr/

Recall is more relevant

Recall@K measures coverage: of all the relevant chunks that exist anywhere in the corpus, what fraction did the retriever find within the top K? A recall of 0.5 means the retriever missed half the relevant material.

Precision@K is the fraction of the top-K retrieved chunks that are relevant. It is the simplest metric: count how many hits in your list are good, divide by K.


### Choosing traditional RAG, agentic RAG, or fine-tuning

These are three ways to give a model useful business knowledge or behavior:

| Approach | How it works | Strengths | Trade-offs |
|---|---|---|---|
| Traditional RAG | Retrieve context once using the user query, then generate an answer. | Simple, fast, inexpensive, and straightforward to evaluate. | A single search can miss the needed context. |
| Agentic RAG | Let the agent decide when and how to search, potentially querying multiple sources or refining searches. | More flexible retrieval and better coverage for complex questions. | More model/tool calls can increase latency and cost; evaluate the added complexity. |
| Fine-tuning | Train a model on examples to teach a skill, response pattern, or task behavior. | Can make a learned behavior faster and cheaper at inference. | Training is costly and slow, requires suitable examples, and may need refreshing as behavior or data changes. |

Use traditional RAG when one search over current source material is sufficient. Consider agentic RAG when questions need iterative search, multiple sources, or query refinement. Consider fine-tuning for stable behaviors that examples can teach; it does not replace retrieval when answers depend on changing facts or source citations. Compare approaches with representative evals for answer quality, retrieval quality, latency, and cost.

### Post-inference review loop

After inference and evaluation, use the observed failures and successes to revisit the project context: `AGENTS.md` (or `agent.md`), specifications, and plans. Check whether the agent followed the intended constraints, whether retrieval exposed the right evidence, and whether the requirements or plan omitted a needed decision. Update these artifacts when the evidence shows they are incomplete or ambiguous, then rerun the relevant evals. Keep the loop grounded in traceable examples so a prompt or plan change does not merely fit one anecdotal output.





### Mean Reciprocal Rank (MRR)

MRR evaluates how high the first relevant chunk appears in the retriever's ranked results. For one query, find the rank of its first relevant result and take the reciprocal: rank 1 scores `1`, rank 2 scores `1/2`, rank 3 scores `1/3`; if there is no relevant result in the top K, the score is `0`. Average those reciprocal ranks across the evaluation queries:

`MRR@K = (1 / number of queries) * sum(1 / rank of first relevant result)`

For example, if the first relevant chunks for three queries appear at ranks 1, 3, and 2, then `MRR@K = (1 + 1/3 + 1/2) / 3 ≈ 0.61`. A higher score means the retriever tends to surface a useful chunk earlier, where it is more likely to help the generator. MRR ignores later relevant chunks after the first hit, so pair it with recall@K when finding all relevant evidence matters; use nDCG when relevance has graded levels. See the linked guide for worked examples and comparisons.

## MCP
Tools, rsc, prompts

open std

Host: claude code, langchain apps, chatgpt

MCP Client(s) parts of the host which spawns MCP server (stdio) (may made remote API calls), or remote MCP server (streamable http). or MCP Server (SSE). Natural lang desc of tools. 


Markletplace: glama.ai

Eg: qdrant vector database mcp

```
MEMORY = Path("qdrant_data").resolve()
shutil.rmtree(MEMORY, ignore_errors=True)
MEMORY_ENV = {"QDRANT_LOCAL_PATH": str(MEMORY), "COLLECTION_NAME": "memory"}

parameters = {"transport": "stdio", "command": "uvx", "args": ["--python", "3.12.12", "mcp-server-qdrant@0.8.1"], "env": MEMORY_ENV}

client = MultiServerMCPClient({ "memory": parameters})

memory_tools = await client.get_tools()


search = [memory_tool for memory_tool in memory_tools if memory_tool.name == "qdrant-find"][0]

results = await search.ainvoke({"query": "a gadget for watching films on a wall"})
```
https://github.com/ed-donner/undercover/blob/main/labs/week2day2.ipynb 




### Memory
Short term mem

long term mem 

AWS bedrock agentcore (semantic mem/pref/summary/episodic)


## Durable execution / Langgraph

long running, stateful

book\agent\langchain.MD 


# Spec driven BMAD book By : Marlon Vidal Ferreira
v6
https://subscription.packtpub.com/book/web-development/9781808086076/

 Breakthrough Method of Agile AI-Driven Development or Build More Architect Dreams

vague instructions is not enough to build reliable and scalable systems

node > 20, py > 3.1
`npx bmad‑method install`


 if something is not present in the specifications, the code will not reflect the intended behavior

 thinking deeply about what we need to deliver 

specialized AI agents 

The BMad Method Module (BMM) is a specialized module within the BMad ecosystem that implements a structured four-phase development methodology

BMAD Builder is the meta-module of the ecosystem. It provides guided assistance for creating custom agents, structured workflows, and domain-specific modules. ( extend the BMAD framework itself.)

Creative Intelligence Suite (CIS) : Innovation Strategist, Design Thinking Coach, and Storyteller

Game Dev Studio (GDS)

Test enterprise architect (TEA): NFR/ Acceptance Test-Driven Development (ATDD)

Context engineering: structuring  info to AI before impl

```
Business goals
Historical decisions
Implicit constraints
Domain knowledge
```


upstream ctx (analyst and product manager agents): who (persona, UX, workflow , accessibili, UI density ) / why (ticket/checkout under x sec) / what (required/hard constr/explicit exclusions)

proigressive disclosure favored over sharding process

Party Mode loads all agents simultaneously,

Install : core/agile/TEA
![alt text](images/bmad-install.png)


## workflows

![alt text](images/mad-work.png)

folder at the root of the project: _bmad‑output. This is where the results of all agent sessions land: brainstorming notes, project context files, planning artifacts, implementation readiness reports





Soln: Arch/ epic/stories . Readiness

Impl: Sprint plan, create story, develop, code review, correct course ( scope changes.), retro

![alt text](images/bmad-tea-workflows.png)

teach me testign: BMAD learning track that walks you through seven guided sessions, quizzes, and hands‑on practice. It teaches how to design tests, assess risk, build automation, and evaluate release evidence

ATDD: produces test-driven development steps following the red-green approach


### Planning: PRD/UX

` /bmad‑agent‑analyst ` or `talk to Mary`

#### Analysis 
Brainstorm (business objective, and the constraints. Techniques [role play/5 Why/SCAMPER/Assump reversal/6 Hats]), Market Research (compete/customer segment/Positioning/risks), Technical Research, and Domain Research, bmad‑product‑brief (vision/pron/tgt user/diff/success creit/MVP scope/constr/risks)


Elicitations are structured reasoning methods that challenge assumptions and evaluate the product from different perspectives.


PRFAQ: Amazon Working Backward method (idea validated/preess release/Faq)

#### planning

PM John, UX Sally

epics/stores

impl readiness, correct course

req

NFR

succ scri

CU or /bmad‑ux: feed Examples, inspirations, and references, brading guidelines. Outout is ex (flows/journeyes/state stransitions/edge case/errors/interaction patterns) and design (layout/compo/hierarchy/brand aling/library map)

/bmad‑agent‑architect : winston: Output is technology stack decisions, system component breakdown, integration patterns, non-functional requirements approach, and the Architecture Decision Records (ADRs)

#### setup project-context.md
 link between the business, the product, and the technology

/bmad-generate-project-context


##### test architect

 /bmad‑tea or Murat

 test‑design, framework (scaffold), ci, atdd, automate, test-review, trace, nfr, course, GATE
AAA


#####  /bmad‑create‑epics‑and‑stories  /bmad‑check‑implementation‑readiness

pass fail concerns

### Dev
/bmad‑agent‑dev

```
DS or /bmad‑dev‑story: Implement a story
QD or /bmad‑quick‑dev: Quick dev, skipping the planning phases
CR or /bmad‑code‑review: Code review
SP or /bmad‑sprint‑planning: Sprint planning
CS or /bmad‑create‑story: Create a story
ER or /bmad‑retrospective: Epic retrospective: update the project‑context.md with the lessons learned.
IN or /bmad‑investigate: Forensic investigation
```
 acceptance criteria with AC IDs


Code review workflow: Blind hunter (logic errors/sil failu), edge case hunger, Acceptance auditor


# Book Harness Engineering 
Design Patterns for Securing Long-Horizon Multi-Agent AI Systems

Ken Huang




# TODO
```
This lab is about experimenting with different LLMs and Agents to understand the accuracy, cost and speed.
Challenge: with a goal of at least 15 / 25 correct consistently, using the agent, what is the cheapest model you can find?
 in the community_contributions folder.
```

check BMAD: https://www.scribd.com/document/1045844442/BMAD-Method-Chaos-to-Clarity and 

check Obsedian / notion / linear


Book Scale AI pair programming while keeping code maintainable


assignment of FDE:
```
find new ways to make that prompt even shorter and tighter whilst retaining accuracy

See if you can move the Pareto frontier on our diagrams. beat DeepSeek V4.1
at a lower price point?


take a local model and connect it to the product, the pilot we did yesterday?
another: is to use Runpod to rent a GPU, vLLM running on that Runpod rented GPU,

and then attach your product to that.
```


also langfuse exp
```
https://github.com/ed-donner/undercover/blob/main/labs/week2day1.ipynb
```


## todo learning
OpenAI Agents SDK
Google ADK
CrewAI
Pydantic AI