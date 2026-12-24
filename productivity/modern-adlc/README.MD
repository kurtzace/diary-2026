# Harness Engineering, ADLC

- [Harness Engineering, ADLC](#harness-engineering-adlc)
- [Except from practices of Current Company| by Karan Bhandari](#except-from-practices-of-current-company-by-karan-bhandari)
- [PR should reflect Outcomes](#pr-should-reflect-outcomes)
- [Example Outcomes](#example-outcomes)
- [BMAD](#bmad)
- [Modern Observability](#modern-observability)
  - [Codex engineering concepts](#codex-engineering-concepts)
- [Limited Laptop?](#limited-laptop)
- [Auto PR Reviews](#auto-pr-reviews)
- [Tools](#tools)
  - [Common MCPs](#common-mcps)
  - [MCP integrations](#mcp-integrations)
  - [Multi-agent orchestration](#multi-agent-orchestration)
  - [AWS AI/ML services](#aws-aiml-services)
  - [Security and CI/CD](#security-and-cicd)
  - [Visualization and data tools](#visualization-and-data-tools)
- [DeepEval](#deepeval)
- [Autonomous](#autonomous)
- [Intent-Driven Development](#intent-driven-development)
- [In-House Prompt manager](#in-house-prompt-manager)
- [Links](#links)



[PPT version](https://1drv.ms/p/c/7f4164337edbe478/IQBQoqSlcBK1R41ur1aulMzfAapdoqSv7zumYUZJ_cMOgrI)

![](img/Harness%20Engineering%20ADLC0.png)

*ADLC overview: an AI-driven lifecycle from requirements and planning through implementation, testing, and delivery.*

# Except from practices of Current Company| by Karan Bhandari

Linkedin QR code     / R image from [spritle\.com](https://www.spritle.com/blog/adlc-vs-traditional-sdlc-how-ai-changes-requirement-gathering-from-day-one/)

# PR should reflect Outcomes

Code and tests\, while people define intent\, review evidence\, and remain accountable\.

![](img/Harness%20Engineering%20ADLC1.png)

*Requirement discovery and task planning turn user needs into actionable engineering work.*

![](img/Harness%20Engineering%20ADLC2.png)

*An agent workflow coordinates planning, tool use, and execution to complete a task.*

![](img/Harness%20Engineering%20ADLC3.png)

*Observability dashboards track service health and performance signals.*


![alt text](img/image.png)

*Code quality and security scan results provide evidence for review.*
![alt text](img/image-1.png)

*Automated review checks show findings and validation status for a change.*

# Example Outcomes

NFR Impact

User Impact

![](img/Harness%20Engineering%20ADLC4.png)

*Example outcomes combine user-facing evidence with service-level quality, security, and functional validation.*

Service Impact

# BMAD

![alt text](img/image-2.png)

*BMAD organizes agent work into repeatable planning and delivery workflows.*

# Modern Observability

![](img/Harness%20Engineering%20ADLC5.png)

*Observability captures what an AI system is doing through logs, traces, and outputs.*

![](img/Harness%20Engineering%20ADLC6.png)

*Repository context and project structure help agents locate instructions, code, and validation steps.*

![](img/Harness%20Engineering%20ADLC7.png)

*Agent controls define boundaries, checks, and handoffs for safe execution.*

![Codex advanced engineering concepts](img/codex-advanced-engineering-concepts.png)

*Codex workflow concepts: task contracts, context, safety, reusable execution, parallel work, verification, integration, and autonomy.*

## Codex engineering concepts

Build repeatable, parallel, secure, and verifiable agentic software workflows.

1. **Task contracts:** Provide the goal, context pointers, and constraints. Define completion and acceptance criteria, plus evidence-based stop and escalation conditions.
2. **Context architecture:** Use `AGENTS.md` for global, repository, and directory guidance. Treat the prompt as the task and `config.toml` as defaults and profiles. Skills package reusable procedures; MCP provides live context.
3. **Governance and safety:** Use sandbox modes and narrowly scoped writable roots. Define `.rules` for risky commands and approval gates. Use hooks for deterministic checks, audit, and policy.
4. **Reusable execution:** Package steps, scripts, and references as skills. Use ExecPlans or `PLANS.md` for multi-stage work, and goal mode for measurable long-running tasks.
5. **Parallel agent work:** Give sub-agents bounded roles, ownership, and handoffs. Use custom agents for repeatable specialist roles. Git worktrees isolate branches; `/fork` explores alternatives.
6. **Verification loops:** Define a verification contract covering builds, tests, UI, and diff review. Repeat review, repair, and validation. Turn failures into regression checks with traces and evals.
7. **Integration and orchestration:** Use MCP to connect approved tools and live systems. The Codex SDK embeds Codex in backend or CI workflows; the Codex MCP Server supports agent-to-agent delegation.
8. **Autonomy and operations:** Schedule stable, repeatable workflows with automations. Use status and compaction support for long-running sessions. Promote autonomy gradually from supervised to bounded to integrated.

**Principle:** Clear intent, durable context, least privilege, isolated execution, and evidence before completion.

# Limited Laptop?

CODEX Cloud \- L

Docker / Openshell sandbox \- L

Cursor Automation / Cursor cloud \- R

Ensure you setup enviornments

![alt text](img/image-3.png)

![alt text](img/image-4.png)
![alt text](img/image-5.png)
# Auto PR Reviews

![alt text](img/image-6.png)

![alt text](img/image-7.png)

Entire\.com PR reviews \- L

Codex Cloud Reviews – L

Claude Code Action \- R

![](img/Harness%20Engineering%20ADLC8.jpg)

*Example pull request review with automated feedback and suggested changes.*

# Tools

## Common MCPs

The shared MCP configuration in [`productivity/my-mcps.json`](../my-mcps.json) includes Storybook, Context7, Playwright, Jenkins, Memory, GitHub, Atlassian (Jira and Confluence), and Figma integrations. These provide UI context, documentation lookup, browser automation, CI access, persistent memory, repository operations, project knowledge, and design context.

## MCP integrations

- **Git MCP** — repository operations
- **Jira MCP** — issue and project workflows
- **Confluence MCP** — documentation and knowledge access
- **Memory MCP** — persistent learning
- **Onboarding MCP** — AWS knowledge base
- **Prompt Manager MCP** — Bedrock MCP wrapper
- **Context7 MCP** — cross-service intelligence
- **Figma MCP** — design automation
- **Playwright MCP** — browser automation

## Multi-agent orchestration

- **CrewAI** — role-based agent collaboration with hierarchical task delegation
- **LangGraph** — state machine workflows for complex agent interactions
- **LangChain** — agent chains, memory management, and tool integration
- **LangFlow** — visual workflow builder for agent pipelines

## AWS AI/ML services

- **AWS Bedrock Agents** — serverless agent runtime with knowledge bases
- **Amazon SageMaker** — model training, deployment, and inference
- **Guardrails** — content filtering, PII detection, topic blocking, and hallucination detection

## Security and CI/CD

- OWASP Top 10 scanning with Sonar and Trivy
- OWASP LLM attack prevention
- Secure coding practices and automated vulnerability remediation
- Security compliance dashboards
- CI/CD scanning: Corona Scan (reactive) and Trivy Scan (proactive)

## Visualization and data tools



- Langflow and n8n for visual workflow orchestration
- Kubeflow, Airflow, or Apache NiFi for data preprocessing
- Claude Code running on EC2 or Jenkins
- Agent SDKs and DeepAgent
- Docker and NVIDIA OpenShell sandboxes

# DeepEval

DeepEval can evaluate agent trajectories and individual components:

- **Agent trajectory metrics:** `PlanQualityMetric` checks whether a plan is logical, complete, and efficient; `PlanAdherenceMetric` checks that execution follows the generated plan; `TaskCompletionMetric` checks whether the task is completed; `StepEfficiencyMetric` identifies redundant steps.
- **Component-level metrics:** `ToolCorrectnessMetric` checks whether the correct tool was selected, and `ArgumentCorrectnessMetric` checks whether tools received the correct arguments.
- **LLM response metrics:** `AnswerRelevancyMetric` measures relevance, while `GEval` supports criteria-based checks such as correctness.

DeepEval tests can be defined as `LLMTestCase` instances, grouped in an `EvaluationDataset`, and run with `assert_test` in pytest. Hyperparameters such as model and prompt template can also be logged for tracking.

## Formal verification references

Test suites can pass while a design still violates an important property. Formal methods make those properties explicit and check them systematically:

- [Beyond LLM-Generated Code: Hard-Rule Checking with Quint and Lean](https://dev.to/nishikantaray/beyond-llm-generated-code-hard-rule-checking-with-quint-and-lean-40hi) — using Quint and Lean to check generated code against hard rules.
- [Green Tests, Broken Design: Formal Verification 101](https://github.com/itsnoobj/green-tests-broken-design-formal-verification-101) — an introduction to finding design flaws that ordinary passing tests can miss.

![](img/Harness%20Engineering%20ADLC10.png)

*DeepEval example: define test cases and evaluate outputs with metrics.*

![](img/Harness%20Engineering%20ADLC11.png)

*Placeholder image asset.*

![](img/Harness%20Engineering%20ADLC12.png)

*Placeholder image asset.*

# Autonomous

![](img/Harness%20Engineering%20ADLC13.png)

*Autonomous agent operation and progression.*

![](img/Harness%20Engineering%20ADLC14.png)

*An incident response flow routes alerts through triage, remediation, and learning.*

![alt text](img/image-8.png)

*Visual map of an agentic software development lifecycle.*

# Intent-Driven Development
![alt text](img/image-9.png)

*Gherkin example expresses an acceptance scenario in readable Given/When/Then steps.*
\`speckit\` / \`kiro\`: CLI tools and frameworks for generating and managing executable specifications\.

Architecture Decision Records \(ADR\): Stored directly in the repository alongside specs \(\`openspec/changes\`\, \`proposal\`\, \`design\`\, \`ADR\`\, \`test\`\)

* __BDD \(the workflow\)__
  * Discovery \(what problem are we solving?\)\, formulation \(concrete examples\)\, and automation \(living specs\)\.
* __Gherkin \(the language\)__
  * Business\-readable syntax using keywords like Feature\, Scenario\, Scenario Outline\, Background\, Given\, When\, Then\, And\, and But \(localized across dozens of languages\)\.
* __Cucumber \(the runner\)__
  * Reads \.feature files\, matches each line to step definitions \(in Java\, JS/TS\, Ruby\, etc\.\)\, runs the code\, and reports pass/fail results\.

![](img/Harness%20Engineering%20ADLC15.png)

*BDD automation connects acceptance scenarios to executable step definitions.*
![alt text](img/image-10.png)

*Code review discussion illustrates human review of AI-assisted changes.*
# In-House Prompt manager

![](img/Harness%20Engineering%20ADLC16.png)

*Prompt manager architecture centralizes prompt templates and related services.*

<img src="img/Harness%20Engineering%20ADLC17.png" alt="LinkedIn QR code" width="180">

*Scan to open the Codex Advanced Tricks guide on GitHub.*

# Links

[Linkedin](https://www.linkedin.com/in/kurtzace)

[Slides](https://1drv.ms/p/c/7f4164337edbe478/IQBQoqSlcBK1R41ur1aulMzfAapdoqSv7zumYUZJ_cMOgrI)

[Codex Advanced tricks](https://github.com/kurtzace/diary-2026/blob/main/book/agent/codex.md)


<img src="img/Harness%20Engineering%20ADLC19.png" alt="QR code" width="180">

*Scan to open the Harness Engineering slides on OneDrive.*

<img src="img/Harness%20Engineering%20ADLC9.png" alt="LinkedIn QR code" width="180">

*Scan to open Karan Bhandari’s LinkedIn profile.*

