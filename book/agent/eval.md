## DeepEval — The Framework

https://rahulshettyacademy.com/practice Udemy course

DeepEval is an open-source Python framework for evaluating LLM applications. It provides five core capabilities:

* **Metrics:** Pre-built evaluation criteria such as answer relevancy, faithfulness, and tool correctness, plus custom metrics that can be built with G-Eval.
* **Test cases (goldens):** Structured test inputs with expected outputs and other expected values. These let you compare an application's behavior against a known reference.
* **Judge LLM:** A separate LLM can score or assess the application's outputs against the selected criteria.
* **Tracing and instrumentation:** Hooks into frameworks and providers such as LangChain and OpenAI can capture tool calls, intermediate steps, and retrieved documents for inspection.
* **Test runner:** Run evaluations with `pytest` or use DeepEval's standalone `evaluate()` and `evals_iterator()` methods.

Together, these capabilities support repeatable evaluation of LLM applications and agent workflows: define representative test cases, score outputs against explicit metrics, inspect execution traces, and run the evaluations as part of a test workflow.




### Task Completion Metric: Black-Box Agent Evaluation

app.confident-ai.com

TaskCompletion
e2e, whitebox (tools/components)

`TaskCompletionMetric` evaluates whether an agent completed the user's task from its input and final output, without requiring access to the agent's internal tool calls or components. This makes it useful for end-to-end, black-box testing. For component-level or tool-use checks, use a white-box metric such as `ToolCorrectnessMetric` instead.

```python
from deepeval import evaluate
from deepeval.metrics import TaskCompletionMetric
from deepeval.test_case import LLMTestCase

from agent_instrumented import support_agent

user_input = "Where is my order ORD-1042?"
actual_output = support_agent(user_input)

test_case = LLMTestCase(
    input=user_input,
    actual_output=actual_output,
)

evaluate(
    test_cases=[test_case],
    metrics=[TaskCompletionMetric(threshold=0.7, model="gpt-4o")],
)
```

The metric uses an LLM judge (here, `gpt-4o`) to score task completion. The threshold sets the minimum passing score; provide a relevant test input and the agent's actual response for each case.


## Evals iterator
### Goldens: Evaluation Dataset and `evals_iterator`

Goldens are curated examples used to evaluate an AI system. Each golden can capture a representative input and, when available, expected output or other context. A collection of goldens forms a reusable evaluation dataset: run it after prompt, model, or agent changes to compare behavior against the same examples and catch regressions.

For agent evaluations, capture execution traces as well as final answers when possible. A shared LangChain callback handler can record LLM calls, tool calls, and chain steps for DeepEval to inspect. Pass it through the agent invocation's callback configuration:

```python
from deepeval.callback import CallbackHandler

deepeval_callback = CallbackHandler()

result = agent.invoke(
    {"messages": [{"role": "user", "content": user_input}]},
    config={"callbacks": [deepeval_callback]},
)
reply = reesult["messages"][-1].content
update_current_trace(output=reply)
```

`evals_iterator` can then iterate over captured evaluations/traces so they can be inspected or scored incrementally, instead of treating the whole run as one opaque result. This is useful for diagnosing which agent steps or tool interactions contributed to a result. Keep the golden inputs representative of real tasks and include expected outputs or criteria that make success assessable.

### Build a Golden Dataset for Agent Evaluation

DeepEval's `EvaluationDataset` groups `Golden` examples into a reusable set. The `@observe` decorator records a function's execution as a trace, making agent calls available for tracing-aware evaluation. Pair an end-to-end `TaskCompletionMetric` with `ToolCorrectnessMetric` when you also want to assess the agent's tool use.

```python
from deepeval.contextvars import get_current_golden
from deepeval.dataset import EvaluationDataset, Golden
from deepeval.test_case import ToolCall
from deepeval.metrics import TaskCompletionMetric, ToolCorrectnessMetric
from deepeval.tracing import observe, update_current_trace

from agent_instrumented import support_agent as _support_agent


@observe(name="support_agent")
def support_agent(user_input: str) -> str:
    # Attach the golden's expected values to this trace for evaluation.
    golden = get_current_golden()
    if golden:
        if golden.expected_tools:
            update_current_trace(expected_tools=golden.expected_tools)
        if golden.expected_output:
            update_current_trace(expected_output=golden.expected_output)

    return _support_agent(user_input)


task_completion = TaskCompletionMetric(threshold=0.7, model="gpt-4o")
tool_correctness = ToolCorrectnessMetric()

dataset = EvaluationDataset(goldens=[
    Golden(
        input="Where is my order ORD-1042?",
        expected_tools=[ToolCall(name="get_order_status")],
    ),
    Golden(
        input="What is the refund policy for electronics?",
        expected_tools=[ToolCall(name="get_refund_policy")],
    ),
])

for golden in dataset.evals_iterator(metrics=[task_completion, tool_correctness]):
    support_agent(golden.input)
```

`evals_iterator` runs each golden through the evaluation workflow; invoking the observed `support_agent` for each input captures its trace for the metrics. Add representative scenarios that exercise different tools or escalation paths so the dataset covers both task completion and correct agent behavior.




Imagine if you dont have access to langchain code base:

```
test_case = LLMTestCase(
    input="Where is my order TN-1001?",
    actual_output="Your order has shipped.",
    tools_called=[ToolCall(name="track_order", input_parameters={"order_id": "TN-1001"})],
    expected_tools=[ToolCall(name="track_order")],
)
```

### Prompt Alignment Metric

`PromptAlignmentMetric` checks whether an agent's response follows its system prompt instructions. Set the instructions and pass the metric to `evals_iterator` to score each golden in the evaluation dataset.

```python
from deepeval.metrics import PromptAlignmentMetric

prompt_alignment = PromptAlignmentMetric(
    prompt_instructions=[
        "You are a friendly customer-support agent.",
        "Keep replies short and helpful.",
    ],
    threshold=0.7,
    model="gpt-4o",
)

dataset = EvaluationDataset(goldens=[
    Golden(input="Where is my order ORD-1042?"),
    Golden(input="What's the refund policy for electronics?"),
    Golden(input="I want to return order ORD-2099, what should I do?"),
])

for golden in dataset.evals_iterator(metrics=[prompt_alignment]):
    support_agent(golden.input)
```

A low score indicates that the response did not adequately follow the supplied instructions. Review the metric's reason alongside the trace to see whether the agent used the available tools and kept its answer within the requested style.



### step efficiency

`StepEfficiencyMetric(threshold=0.5, model="gpt-4o")`
