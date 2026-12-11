## llm observability 

Based on the article provided, Large Language Model (LLM) metrics are crucial because AI applications are non-deterministic. Unlike traditional software, they can fail silently by providing incorrect, biased, or hallucinated answers without throwing standard system errors.
## Why LLM Metrics Are Important

* Catching Silent Failures: Traditional software either works or breaks. AI can run successfully but return factual errors or hallucinations that go unnoticed without proper metrics.
* Cost and Resource Control: LLMs are compute-intensive. Tracking usage helps prevent unexpected API costs and optimizes token allocation.
* User Trust: Monitoring ensures the application remains accurate, relevant, and safe over time, preventing degradation in user experience.
* Root-Cause Analysis: When an AI output goes wrong, metrics allow engineers to pinpoint exactly where the breakdown happened (e.g., during data retrieval or during model generation).

------------------------------
## Key Signals to Study
The article outlines specific operational, financial, and quality signals you should track to maintain an effective AI application:
## 1. Performance and Efficiency Signals

* System Latency: Measures how long it takes for a prompt to travel from input to a generated response.
* Throughput: Tracks the volume of requests or tokens processed over a specific period.

## 2. Financial and Usage Signals

* Token Consumption: Tracks the exact number of input and output tokens used per request to manage billing and API limits.
* Model Invocation Costs: Monitors financial expenditures tied to specific models or endpoints.

## 3. Quality and Behavioral Signals

* Retrieval Relevance: Measures how accurately a Retrieval-Augmented Generation (RAG) system finds the right data source to answer a prompt.
* Factual Consistency: Checks whether the model's response matches the provided grounding documents to prevent hallucinations.
* Safety and Toxicity: Evaluates outputs for harmful, biased, or restricted content.



### tools 

 "How observability helps in real AI and LLM service architectures," the text breaks down how complex, non-deterministic AI systems can be monitored, evaluated, and debugged. [1, 2, 3]  
Here is a comprehensive breakdown of the core underlying technologies (OpenTelemetry, OpenLLMetry), the additional tools highlighted in the article, and how they compose a modern AI service architecture. [1]  
1. The Core Infrastructure Standards 
OpenTelemetry (OTel) • What it is: The global, vendor-neutral standard framework designed for collecting and managing classic system telemetry—specifically Traces, Metrics, and Logs (the MELT framework). 
• Role in AI: It functions as the absolute standardized baseline for the entire architecture. It captures foundational performance data like infrastructure availability, system execution paths, and HTTP backend response latencies. [1, 6, 7]  

OpenLLMetry & OpenInference • What they are: Ecosystem expansions that add specialized LLM-specific semantic conventions on top of traditional OpenTelemetry. 
• Role in AI: While standard OTel only understands web servers and raw payloads, OpenLLMetry (built by Traceloop) and OpenInference (built by Arize) auto-instrument AI frameworks to capture prompts, completions, token usage, context payloads, and model constraints. This prevents vendor lock-in while providing total transparency inside the LLM call itself. [1, 4, 8, 9, 10, 11]  

2. Breakdown of the LLM Observability Tools 
The text separates these open-source tools into distinct operational layers based on their specific utility: 

• Arize Phoenix / Phoenix: An open-source platform optimized for tracing complex LLM execution paths, visualizing reasoning chains, tracking RAG retrieval quality, and debugging embedding drifts. 
• Langfuse: A purpose-built developer platform tailored directly for LLM workflows, offering robust support for prompt tracking, system latency observation, and model interaction history. 
• Helicone: An orchestration tool that works uniquely as a proxy layer. Instead of requiring direct sdk-level code instrumentation, it sits directly in the path of your network traffic to intercept, log, and monitor model transactions natively. 
• MLflow: Originally a machine learning lifecycle manager, it is used here for experiment governance, logging prompts, and tracking how parameter shifts systematically affect live production models. 
• TruLens: An evaluation-first framework that evaluates output quality—specifically testing for hallucinations, factual correctness, and context relevance rather than just raw performance metrics. 
• OpenLIT: A lightweight tool dedicated specifically to gathering performance metrics, tracing AI application pipelines, and pinpointing costs. 
• PostHog & Lunary: Tools that tie deep product analytics and user sessions directly into your AI workloads, letting engineers contextualize how actual human interactions align with system behavior. [1]  

3. The Modern AI Architecture Diagram Breakdown 
The article outlines how a request moves across an enterprise AI system, explaining how failures cascade and where observability points sit: [15]  
Why the Architecture Requires This Setup: 1. Upstream Cascading Failures: A failure that appears to be a "model hallucination" is often caused much earlier in the pipeline by a poorly formatted prompt, corrupted vector embeddings, or out-of-date context documents inside the RAG retrieval tier. 
2. Operational vs. Semantic Layers: Traditional infrastructure metrics handle operational status (e.g., API gateway latency, CPU/GPU utilization). Specialized AI tools handle semantic validation (e.g., scoring if an answer violates safety policies or contains incorrect calculations). [2, 7, 16, 17, 18]  

Summary Takeaway: The article concludes that “the most resilient architecture is usually composable,” meaning teams should implement standard OpenTelemetry at the base infrastructure layer and stack highly specialized tools like Phoenix or Langfuse on top for rich data inspection. 

<a href="https://ibb.co/SwkdfZqK"><img src="https://i.ibb.co/s9T6WXLF/IMG-20260903-074323605-2.jpg" alt="IMG-20260903-074323605-2" border="0"></a>


refference architecture 


<a href="https://ibb.co/fYfJGGHx"><img src="https://i.ibb.co/hRb011Vm/17884022048517717205315474049728.jpg" alt="17884022048517717205315474049728" border="0"></a>


<a href="https://ibb.co/jZVsHJ9w"><img src="https://i.ibb.co/PzT0tDsW/17884025259621758914122931095583.jpg" alt="17884025259621758914122931095583" border="0"></a>

----


 here is a breakdown of the reference architecture and how implementing observability fundamentally shifts the outcomes of enterprise AI systems.
## 1. What is the Reference Architecture?
The Reference Architecture defines a production-ready, open-source-first framework designed to systematically map, capture, and evaluate multi-modal AI interactions. It breaks down an AI observability stack into a structured, four-tier hierarchy:

* Tier 1—Instrumentation Layer: Instruments individual LLM APIs, vector databases, retrieval agents, and custom tool execution paths. It leverages open frameworks like OpenTelemetry (OTel) to automate data capture without invasive code changes.
* Tier 2—Collection Layer: Utilizes a standard collector framework (such as an OpenTelemetry Collector) to safely aggregate and parse telemetry streams coming from all Tier 1 runtime services.
* Tier 3—Metrics & Performance Engine: Processes the raw logs and traces to compute critical operational signals. This includes measuring latency spikes, token usage, cost distributions, prompt/response pairs, and structural semantic traces.
* Tier 4—Visualization & Control Tower: Provides a centralized control dashboard. It handles query performance analysis, triggers automated quality or drift scoring, and acts as an executive framework loop by feeding actionable insights directly back into active engineering workflows.

------------------------------
## 2. How Observability Changes the Outcome
Implementing observability transitions an organization from flying blind to having total engineering control. The document compares the outcomes of running AI systems without versus with open-source observability:

| Use Case Category | Problem Outcome (Without Observability) | Improved Outcome (With Observability) |
|---|---|---|
| Pipeline Quality & Debugging | Complex, multi-step agent workflows break silently. Teams encounter "wrong tool selected," recursive logic loops, and silent script failures with no root-cause visibility. | Trace Retrieval Latency: Engineers can trace execution paths, inspect agent decisions step-by-step, resolve logical loops, and uncover broken dependencies instantly. |
| Production Evaluation & Drift | System output quality degrades quietly over time as models drift, prompts warp, or underlying user behavior changes without triggering standard errors. | Automated Drift Detection: Employs guardrails and evaluation metrics to capture semantic drift early, triggering alerts when response metrics fall below defined thresholds. |
| SLA Enforcement | Systems break Service Level Agreements (SLAs) due to sudden infrastructure latency or bloated processing overhead, with no clear way to trace why. | Burn-Rate Tracking: Implements real-time dashboards for latency, token consumption, and dollar burn-rate limits to preserve strict application SLAs. |
| Security & Compliance | AI applications remain highly exposed to security vulnerabilities like prompt injections, jailbreaks, data leakage, and unmonitored PII exposure. | Structured Logging & Redaction: Mandates secure logging filters via API gateways to catch malicious prompts and strip out PII before records reach persistence layers. |
| Fine-Tuning & Prompt Tracking | Teams tweak prompts blindly and lack systematic, real-world data logs to guide model fine-tuning or measure performance progression. | Prompt Registry Alignment: Feeds production telemetry data straight back to experiment registries to establish a high-quality data baseline for continuous model training. |


----


 organizing logs and traces effectively involves shifting from traditional, unstructured practices to structured, machine-readable formats that allow for quick querying and visualization.
Here is how you can organize logs and traces according to the text:
## 1. Organizing Logs

* Adopt structured logging: Instead of printing free-form strings, application logs should be emitted in a structured format, specifically JSON objects.
* Include contextual key-value pairs: Every log should contain critical contextual fields such as user_id, tenant_id, and order_id. This allows you to easily search and group logs related to a specific entity.
* Use centralized log indexing tools: Route your structured logs into dedicated tools like Elasticsearch, Loki, or OpenSearch. These tools index the data so queries return results almost instantly.
* Build dashboards: Visualize the indexed log data using a frontend tool like Grafana to easily search, filter, and monitor system behavior.

## 2. Organizing Traces

* Map the complete end-to-end journey: Use distributed tracing to follow a single request as it moves through your entire system, crossing database queries, message queues, and external service calls.
* Implement standard instrumentation: Use modern open-source standards like OpenTelemetry to automatically collect trace data without rewriting your core application logic.
* Leverage visualization tools: Pass the trace data into specialized tools like Jaeger or Tempo. These tools generate a visual timeline or "waterfall chart" that explicitly shows the exact latency and execution path of a request across all services.

----


Rundeck: Focuses primarily on runbook automation and job scheduling. It allows engineering teams to define multi-step action scripts or processes that can be triggered manually by users or automatically via APIs when webhooks pick up alerts

StackStorm: An event-driven automation platform. It relies heavily on a sensor-rule-action framework, meaning it listens for specific events or alerts from services, processes them through rules engines, and immediately executes designated operational workflows

---


## The eBPF Observability Stack

* Pixie: An application performance monitoring (APM) tool that handles automated distributed tracing. It monitors and parses application-layer traffic protocols (such as HTTP, gRPC, DNS, and database queries) right from the kernel's network buffers, collecting trace data without any code instrumentation. 
* Parca: A continuous profiling tool designed to track performance execution bottlenecks down to individual lines of code. It works by capturing and aggregating system stack traces multiple times per second, rendering them into flame graphs to show exactly which application functions are slowing down your infrastructure or hogging resources. [1, 7] 
* Cilium: A highly robust Container Network Interface (CNI) designed specifically for Kubernetes environments. It completely bypasses slower legacy routing systems (like iptables or kube-proxy) to natively control Layer 3 through Layer 7 network routing, handle load balancing, and strictly enforce security policies directly inside the kernel. [4, 6, 7, 8] 
* Hubble: The dedicated network visibility and observability engine natively integrated into Cilium. It acts as a graphical and programmatic command layer, pulling network event metadata from Cilium to produce deep real-time dependency service maps, track connection retries, audit dropped packets, and map out exactly how components communicate. 



## LangChain- Agentic AI Engineering with LangChain & LangGraph
LLMOps: langsmith to monitor langchain - not opensource

Pezzo : opensource

Threat safe: injection, access to unreasonable data


å
* Hubble: The dedicated network visibility and observability engine natively integrated into Cilium. It acts as a graphical and programmatic command layer, pulling network event metadata from Cilium to produce deep real-time dependency service maps, track connection retries, audit dropped packets, and map out exactly how components communicate.  


-----


## evals 

https://youtu.be/MltkRz94SWA?si=StoNEKza6x50-0Ge


Arize (11:46) as the primary tool to build and run AI evaluations. 

Key Components of the Workflow:
Reference Dataset: A dataset consisting of three columns: User Request, AI Answer, and Reference Answer (12:12-12:35).
LLM Judge Configuration: Within Arize, the creator chooses LLM as a judge (13:46) to evaluate the system.
Rubrics & Criteria: The user must define specific rules for the LLM judge. For the QuickCart customer support example, these included criteria for escalation (e.g., angry customers, swearing, fraud, or security concerns) (14:10-14:41).
Classification: The judge is instructed to output specific labels, such as correct or incorrect (14:54), to assess if the assistant handled the escalation correctly


----


Based on the article in the magazine pages (from Open Source For You, September 2026), AI observability requires tracking a multi-layered pyramid of metrics—going far beyond traditional server uptime—to manage performance, quality, and escalating costs.
Here are the key areas and specific signals to watch out for when monitoring AI workloads and LLM applications:

1. Infrastructure Metrics (The Foundation)

AI workloads are heavily compute-intensive, so hardware bottlenecks can severely degrade user experience. Watch for:
• GPU & CPU Utilization: Track processing load across compute nodes.
• Memory Consumption: Monitor VRAM and system RAM to prevent out-of-memory crashes during inference.
• Disk I/O & Network Throughput: Watch for data transfer bottlenecks when loading large models or moving data between services.

2. Application Performance Metrics

These track the overall health and responsiveness of the service wrapper around your models:
• Request Volume & RPS: Keep an eye on requests per second to manage traffic spikes.
• API Response Latency: Track end-to-end wait times for users.
• Error Rates & Service Availability: Monitor failed requests and uptime across external APIs and internal microservices.

3. AI Workload & LLM Metrics

AI models introduce specialized execution metrics that traditional software lacks:
• Inference Latency: The raw time the model takes to process an input and generate a response.
• Prompt Processing vs. Embedding Generation Time: Isolate where delays happen during input parsing and vector creation.
• Throughput (Tokens per Second): Measure how fast the model streams output tokens.
• Context Size & Model Invocation Frequency: Track how much context window is being filled and how often models are called.

4. Token Usage & Cost Analytics

Because AI inference scales quickly in cost, financial observability is critical:
• Input vs. Output Tokens: Track token consumption per request to spot bloated prompts or overly verbose outputs.
• Cost per Request & Cost per User: Calculate unit economics to prevent runaway spending.
• Daily & Monthly Inference Costs: Monitor aggregate spend trends to decide when to switch to smaller models or optimize prompts.

5. Retrieval Metrics (For RAG Systems)

If your application uses Retrieval-Augmented Generation (RAG), you must verify that the knowledge layer is feeding accurate data to the LLM:
• Retrieval Latency & Vector DB Query Performance: Ensure searching your knowledge base doesn't slow down the final answer.
• Top-K Retrieval Accuracy & Relevance Scores: Verify that the fetched chunks actually match the user's intent.
• Context Hit Rate: Measure how often the retrieved documents contain the necessary answer.

6. Output Quality & User Experience

A fast, cheap response is useless if the AI hallucinates or fails to answer the prompt. Watch for:
• Hallucination & Faithfulness Rates: Measure whether the output sticks strictly to the provided context and factual truth.
• Response Relevance & Task Completion: Evaluate if the AI actually solved the user's problem.
• User Feedback & Abandonment Rates: Track explicit thumbs-up/down ratings alongside implicit signals like users abandoning a chat mid-session.

Architectural Best Practices to Watch

• End-to-End Tracing: Use tools like OpenTelemetry to trace a single user request across every step—from prompt construction and vector database queries to LLM generation and caching.
• Hidden Failure Modes: Watch out for "silent" failures where your servers report 100% uptime and fast speeds, yet the model is producing degraded, inaccurate, or off-topic responses due to prompt drift or poor retrieval.


-----

Observability Tools: Combining infrastructure monitoring (OpenTelemetry, Prometheus, Grafana) with AI-specific platforms (Langfuse, Arize Phoenix, OpenLIT) gives teams end-to-end visibility into prompts, retrieved context, latency, and token usage.



------


September 2026 Open Source For You magazine article covering LLM gateways, tracing, and observability:
• LLM Gateways ("Everything goes through one door"): Recommends routing model calls through a gateway like LiteLLM, Envoy AI Gateway, or Kong AI instead of calling providers directly. It centralizes routing, caching, tracing, budgets, and alerts, making model swaps and spend limits much easier to manage.
• Traces First: Highlights OpenTelemetry semantic conventions for generative AI (such as model names, token counts, temperature, finish reasons, and tool calls). Placing LLM spans alongside HTTP and database spans (in tools like Tempo or Jaeger) gives end-to-end visibility without a separate dashboard.
• Conversation & Retrieval Observability: Notes Langfuse (self-hosted on Postgres and ClickHouse) for session grouping, prompt versioning, per-user cost tracking, and human feedback, alongside Arize Phoenix for debugging retrieval issues in RAG pipelines.
• Config & Code Snippets: Shows example YAML/JSON settings for LiteLLM (caching, budgets, alerts, fast/heavy model tiers), Docker Compose setup for Langfuse, and Python code using traceloop-sdk (Traceloop.init() and @workflow) to trace a claim summarization workflow.


# 1. LiteLLM Configuration (YAML)
```
model_list:
  - model_name: fast-tier
    litellm_params:
      model: openai/qwen2.5-7b-instruct
      api_base: http://cluster.local
      api_key: os.environ/INTERNAL_KEY

  - model_name: heavy-tier
    litellm_params:
      model: anthropic/claude-sonnet-4-6
      api_key: os.environ/ANTHROPIC_KEY

litellm_settings:
  callbacks: ["otel", "langfuse"]
  cache: true
  cache_params:
    type: redis
    host: redis.platform.svc.cluster.local
    ttl: 3600

general_settings:
  master_key: os.environ/LITELLM_MASTER_KEY
  max_budget: 250000
  budget_duration: 30d
  alerting: ["slack"]
```
---

# 2. OpenLLMetry / Traceloop Instrumentation (Python)
```
from traceloop.sdk import Traceloop
from traceloop.sdk.decorators import workflow

Traceloop.init(
    app_name="claims-assistant",
    api_endpoint="http://otel-collector.platform:4318",
)

@workflow(name="summarise_claim")
def summarise_claim(case_id: str, document: str):
    context = vector_store.search(document, top_k=5)
    return llm.invoke(
        system=SUMMARY_PROMPT,
        user=f"{context}\n\n{document}",
    )

---
```
# 3. Langfuse Docker Compose Service (YAML)
```
services:
  langfuse:
    image: langfuse/langfuse:latest
    depends_on: [postgres, clickhouse]
    ports:
      - "3000:3000"
    environment:
      DATABASE_URL: postgresql://postgres:${PG_PASS}@postgres:5432/langfuse
      CLICKHOUSE_URL: http://clickhouse:8123

```


This magazine spread from the September 2026 issue of Open Source For You outlines practical architecture, observability, evaluation, and security practices for deploying Large Language Models (LLMs) in production.

1. System Architecture & Observability

• AI Gateway (LiteLLM): Acts as a central routing layer between user-facing applications (Claims Assistant, Support Draft, Internal Search) and backend models (self-hosted vLLM/Ollama or commercial APIs), handling routing, guardrails, caching, and budgets.
• Data Residency: Verify telemetry settings on every tool you install to avoid accidentally sending usage statistics to vendor endpoints in air-gapped environments.
• Key Metrics: Track time-to-first-token (TTFT) separately from total latency, measure token counts as a distribution rather than a mean, monitor cache hit rates, check tool call depth, and watch GPU memory and KV cache utilization instead of CPU.
• Observability Stack: Tools like OpenTelemetry (OTel) Collector, Langfuse, and Prometheus/Grafana sit beneath the gateway to trace and monitor system behavior.

2. Continuous Evaluation (Evals)

• Prioritize Evals Early: Skipping evaluations early on leads to silent prompt degradation over time as multiple team members make small edits without a baseline.
• CI & Production Testing: Run a fixed evaluation dataset against every prompt change in CI (blocking merges if scores drop) and run separate evaluations in production on actual user queries.
• Recommended Tools: Use Promptfoo as a CI-friendly linter in GitHub Actions, Ragas for retrieval faithfulness and context relevance scores, and DeepEval for pytest-style testing.

3. Security & Prompt Injection Defense

• Direct vs. Indirect Injection: Direct injection comes from a user typing malicious instructions into a chat box, while indirect injection hides instructions inside external documents, web pages, emails, or databases fetched during retrieval.
• Defense-in-Depth: Keep system instructions and untrusted content in separate message roles, run classifiers like Llama Guard or Prompt Guard at the gateway, and assume malicious text will eventually get through.
• Limiting Blast Radius: Run tool calls with the end user's permissions rather than a broad service account, require confirmation for writes, enforce hard limits on deletions, sandbox code execution (using gVisor or Firecracker), and deny network egress by default from inference workloads.

---


The selected magazine spread (from Open Source For You, September 2026) highlights an end-to-end production AI architecture spanning AI gateways, model serving, observability, evaluation, and security.
Below is a breakdown of the open-source tools mentioned across the diagram and article text, complete with installation commands and basic code snippets.

1. AI Gateway & Routing

The diagram places LiteLLM at the center between applications (Claims Assistant, Support Draft, Internal Search) and model providers to handle routing, guardrails, caching, and budgets.
• LiteLLM: Acts as a unified proxy that translates OpenAI-format API calls into over 100+ LLM provider formats while tracking spend and rate limits.
• Install:bash
pip install 'litellm[proxy]'
Use code with caution.
• Usage Snippet (Proxy Config & Python):yaml# 1. LiteLLM Configuration (YAML)

```
model_list:
  - model_name: fast-tier
    litellm_params:
      model: openai/qwen2.5-7b-instruct
      api_base: http://cluster.local
      api_key: os.environ/INTERNAL_KEY

  - model_name: heavy-tier
    litellm_params:
      model: anthropic/claude-sonnet-4-6
      api_key: os.environ/ANTHROPIC_KEY

litellm_settings:
  callbacks: ["otel", "langfuse"]
  cache: true
  cache_params:
    type: redis
    host: redis.platform.svc.cluster.local
    ttl: 3600

general_settings:
  master_key: os.environ/LITELLM_MASTER_KEY
  max_budget: 250000
  budget_duration: 30d
  alerting: ["slack"]

---

# 2. OpenLLMetry / Traceloop Instrumentation (Python)
from traceloop.sdk import Traceloop
from traceloop.sdk.decorators import workflow

Traceloop.init(
    app_name="claims-assistant",
    api_endpoint="http://otel-collector.platform:4318",
)

@workflow(name="summarise_claim")
def summarise_claim(case_id: str, document: str):
    context = vector_store.search(document, top_k=5)
    return llm.invoke(
        system=SUMMARY_PROMPT,
        user=f"{context}\n\n{document}",
    )

---

# 3. Langfuse Docker Compose Service (YAML)
services:
  langfuse:
    image: langfuse/langfuse:latest
    depends_on: [postgres, clickhouse]
    ports:
      - "3000:3000"
    environment:
      DATABASE_URL: postgresql://postgres:${PG_PASS}@postgres:5432/langfuse
      CLICKHOUSE_URL: http://clickhouse:8123

# config.yaml
model_list:
  - model_name: local-llama
    litellm_params:
      model: ollama/llama3
      api_base: http://localhost:11434
Use code with caution.
python
import openai

# Point standard OpenAI client to your local LiteLLM proxy
client = openai.OpenAI(api_key="sk-1234", base_url="http://0.0.0")
response = client.chat.completions.create(
    model="local-llama",
    messages=[{"role": "user", "content": "Draft a support reply."}],
)
Use code with caution.

2. Self-Hosted Model Serving

The top-right section of the diagram shows self-hosted inference engines used alongside commercial APIs.
• vLLM: A high-throughput, memory-efficient inference engine (using PagedAttention) designed for production GPU serving.
• Install & Serve:bash
pip install vllm
vllm serve meta-llama/Meta-Llama-3-8B-Instruct --port 8000
Use code with caution.
• Ollama: A lightweight runner for packaging and serving local LLMs with minimal setup, ideal for local development or smaller deployments.
• Install & Run:bash
curl -fsSL https://ollama.com | sh
ollama run llama3
Use code with caution.

3. Observability & Telemetry

The bottom of the diagram connects the gateway to tools that track latency (Time to First Token), token distributions, cache hit rates, and GPU memory.
• Langfuse: An open-source LLM engineering platform for tracing prompts, sessions, token costs, and latency.
• Install & Snippet:bash
pip install langfuse
Use code with caution.
python
from langfuse.decorators import observe


@observe()
def run_assistant(query: str):
  # Your LLM call here is automatically traced
  return "Response"
Use code with caution.

* **OpenTelemetry (OTel) Collector:** A vendor-agnostic proxy that receives, processes, and exports telemetry data (traces and metrics) from your AI gateway to backends.
* **Run via Docker:**
  ```bash
  docker run -p 4317:4317 -p 4318:4318 \
    -v $(pwd)/otel-config.yaml:/etc/otelcol/config.yaml \
    otel/opentelemetry-collector:latest
• Prometheus & Grafana: Prometheus scrapes time-series metrics (such as vLLM KV cache usage and request latency), while Grafana visualizes them on dashboards.
• Prometheus Config Snippet (prometheus.yml):yaml
scrape_configs:
  - job_name: 'vllm'
    static_configs:
      - targets: ['localhost:8000'] # Scrapes vLLM /metrics endpoint
Use code with caution.

4. Automated Evaluation (CI/CD)

The article emphasizes running automated evals on every prompt change to prevent silent quality degradation.
• Promptfoo: A CLI-friendly testing framework designed to run prompt evaluations in CI pipelines like a linter.
• Install & Snippet:bash
npm install -g promptfoo
npx promptfoo init
Use code with caution.
yaml
# promptfooconfig.yaml
prompts: ["Summarize this ticket: {{ticket}}"]
providers: ["openai:gpt-4o-mini"]
tests:
  - vars:
      ticket: "Login fails with 500 error"
    assert:
      - type: contains
        value: "500"
Use code with caution.
• Ragas: An evaluation framework tailored for Retrieval-Augmented Generation (RAG) pipelines, measuring faithfulness and context relevance.
• Install & Snippet:bash
pip install ragas
Use code with caution.
python
from datasets import Dataset
from ragas import evaluate
from ragas.metrics import context_precision, faithfulness

data = Dataset.from_dict({
    "question": ["What is the refund policy?"],
    "answer": ["Refunds are allowed within 30 days."],
    "contexts": [["Customers may request a full refund within 30 days."]],
})
score = evaluate(data, metrics=[faithfulness, context_precision])
Use code with caution.

* **DeepEval:** A `pytest`-style unit testing framework for LLM outputs.
* **Install & Snippet:**
  ```bash
  pip install deepeval
python
from deepeval import assert_test
from deepeval.metrics import AnswerRelevancyMetric
from deepeval.test_case import LLMTestCase


def test_support_bot():
  metric = AnswerRelevancyMetric(threshold=0.8)
  test_case = LLMTestCase(
      input="Reset password", actual_output="Click Forgot Password."
  )
  assert_test(test_case, [metric])
Use code with caution.

5. Security, Guardrails & Sandboxing

The right-hand page covers defending against prompt injection and isolating untrusted code execution.
• Llama Guard / Prompt Guard: Specialized classifier models that screen user inputs and model outputs for jailbreaks, prompt injections, and unsafe content before reaching the main LLM.
• Usage via Ollama:bash
ollama run llama-guard3
Use code with caution.
• gVisor & Firecracker: Sandboxing runtimes used to isolate arbitrary code generated by AI agents so it cannot access the host OS or network.
	• gVisor (runsc): Intercepts application system calls in user space for container isolation.bash
# Run a network-isolated Docker container using the gVisor runtime
docker run --runtime=runsc --network=none alpine echo "Isolated execution"
Use code with caution.
	• Firecracker: Launches lightweight microVMs with minimal overhead for hardware-level isolation.
• Kubernetes NetworkPolicy: Restricts pod-level network traffic (such as denying egress from inference workloads to prevent data exfiltration).
• Snippet (from the article):yaml
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: agent-egress-restricted
  namespace: llm-apps
spec:
  podSelector:
    matchLabels:
      app: agent-runner
  policyTypes:
    - Egress
  egress: [] # Denies all outbound traffic by default
```


## To save money on LLM deployments, 

combine the three core strategies from the article with batch processing and output token caps across your endpoints.

Strategies from the Article ("Use less money")

• Route by difficulty: Send simple tasks like classification, extraction, routing, and reformatting to a smaller, cheaper model (such as a self-hosted 7B or 8B model). Reserve expensive frontier models strictly for complex reasoning, which routinely halves the bill.
• Implement caching: Use exact-match caching at the gateway for repeated queries to eliminate redundant costs. You can also add semantic caching with a strict similarity threshold so similar queries reuse cached answers without hurting accuracy.
• Trim your context: Audit your RAG pipelines and conversation histories to remove unnecessary data. Pulling five relevant chunks instead of twenty and summarizing older chat turns can cut input tokens by around 60 percent with no drop in quality.
• Track unit economics: Tag every gateway request with the team, service, and environment, and record input, output, and cached tokens in Prometheus and Langfuse. Set budget alerts at 70 percent and apply hard spending caps on non-production environments.

Additional Cost-Saving Habits

• Use Batch APIs for async workloads: Group non-urgent tasks—such as offline evaluations, document processing, nightly summaries, and data labeling—into batch jobs instead of real-time calls. Major providers offer a 50% discount on input and output tokens for batch requests completed within a 24-hour window.
• Cap output tokens per endpoint: Output tokens typically cost 3x to 5x more than input tokens, and runaway responses drain budgets quickly. Set a strict max_tokens (or max_output_tokens) parameter tailored to each endpoint's exact need (e.g., 15 tokens for classification, 150 for summaries) rather than leaving it unrestricted.
• Enforce concise system prompts: Pair hard token caps with explicit formatting rules like "Respond in JSON only" or "Answer in under 50 words". This prevents the model from wasting tokens on conversational filler or getting cut off mid-sentence when hitting your cap.
If you'd like to tailor this to your setup, let me know:
• Which LLM provider or self-hosted stack you are using
• Your primary endpoint workloads (e.g., chat, RAG, extraction, batch jobs)