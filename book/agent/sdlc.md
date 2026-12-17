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