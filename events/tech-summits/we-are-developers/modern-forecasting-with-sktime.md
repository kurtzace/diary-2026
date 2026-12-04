# Modern Forecasting with sktime â€” Foundation Models, Agents, and Benchmarks

**Speakers:** Aryan Saini, Srujan Patwardhan, Shashank Shekhar Singh, Jigyasu  
**Session:** WeAreDevelopers Conference India 2026 â€” Track: AI Models & Infrastructure (Room 9 Workshop / Stage 2)  
**Related Agenda Talks:**
- [1440] Modern forecasting with sktime - foundation models, agents, and benchmarks | 15:30â€“17:30 (Room 9)
- [1416] Agentic Forecasting with sktime: Towards Autonomous Time Series Analysis | 14:00â€“14:30 (Stage 2)  
**Research & Resource Links:**
- [sktime Official Website & Documentation](https://www.sktime.net)
- [sktime GitHub Repository](https://github.com/sktime/sktime)
- [sktime-mcp: Model Context Protocol Server for sktime](https://github.com/sktime/sktime-mcp)
- [pyportfolioops: Quantitative Portfolio Analytics](https://github.com/sktime/pyportfolioops)
- [scikit-learn Foundation](https://scikit-learn.org/)
- [Time Series Foundation Models (Chronos, TimesFM, Lag-Llama)](https://huggingface.co/blog/time-series-foundation-models)

---

## 1. Overview: The Modern Forecasting Landscape

Time-series forecasting is undergoing the same radical transformation that NLP experienced: moving from isolated statistical models (ARIMA, Exponential Smoothing) and tabular GBDTs (XGBoost, LightGBM) to **Time Series Foundation Models (TSFMs)**, **autonomous agentic forecasting loops**, and **standardized benchmark evaluations**.

However, comparing modern foundation models fairly across univariate, multivariate, and hierarchical series has historically been messy and fragmented. **sktime** provides a unified scikit-learn-compatible toolbox for machine learning, deep learning, foundation models, and autonomous LLM agents in time-series analysis.

![ diagram 1](diagrams_rendered/modern-forecasting-with-sktime_diagram_1.png)

---

## 2. On-the-Ground Notes & Insights (From Handwritten Notes)

*Directly captured from the sktime workshop and session (Room 9 / Stage 2, handwritten notes p. 47):*

### The sktime Ecosystem
- **Core Foundation:** Built upon the solid mathematical principles of the `scikit-learn` API (`fit`, `predict`, `update`).
- **Scale:** **500+ models**, **11M+ downloads**, and **532+ active open-source contributors**.
- **Supported Tasks:** Forecasting, Time Series Classification, Regression, Clustering, Anomaly Detection, and Annotation.
- **Licensing:** BSD license, community-driven, strictly **no vendor lock-in**.
- **Related Ecosystem Tools:**
  - `sktime.net`: Community portal and interactive benchmark leaderboards.
  - `pyportfolioops`: Quantitative financial portfolio risk and asset optimization tools.

### Agentic Forecasting Loop & `sktime-mcp`
- Moving beyond manual parameter tuning to an autonomous lifecycle:
  $$\text{Prepare Data} \longrightarrow \text{Explore Candidate Models} \longrightarrow \text{Automated Backtesting} \longrightarrow \text{Ensemble Evaluation}$$
- **Tooling Integrations:**
  - `sktime-mcp`: Exposes sktime forecasting estimators and transformers as typed MCP tools to Claude, Google Antigravity, and other agents.
  - **Stateful Management:** Time series context requires stateful tracking (fitted model parameters, historical window buffers, backtest fold metrics) rather than re-sending raw telemetry data on every LLM prompt turn.
- **Installing & Extending Skills:**
  ```bash
  npx skills add sktime/skills
  ```
  - Provides harnesses, skills, and MCP servers directly into agent environments.

### Real-World Case Study: Energy Load Forecasting (Day-Ahead Forecasts)
- **Problem:** Predicting peak grid energy demand 24 hours in advance to optimize generation dispatch.
- **`AutoResearchForecaster`:**
  - An autonomous agent forecaster that tests statistical baselines, tree ensembles, and foundation models in parallel.
  - Employs `check_estimator` validation to ensure data contracts and seasonal periods are honored.
- **Resilient Fallback Architectures:**
  - In production energy forecasting, foundation models running on remote GPUs can time out or face network partitions.
  - Enforce strict timeouts: **`fallback: max_timeout` $\rightarrow$ trigger deterministic local statistical callback** (e.g., Seasonal Naive or AutoETS) to ensure a forecast is *always* returned before market dispatch deadlines.

---

## 3. Comparing Forecasting Paradigms

| Feature | Classical Statistical (ARIMA, ETS) | Gradient Boosted Trees (LightGBM) | Foundation Models (Chronos, TimesFM) | Agentic Forecasting (`sktime-mcp`) |
| :--- | :--- | :--- | :--- | :--- |
| **Zero-Shot Capability** | None (must fit per series) | Poor (requires manual lag feature engineering) | Exceptional (pre-trained on billions of time points) | Orchestrates multiple zero-shot and fine-tuned models |
| **Compute Overhead** | Negligible (CPU in milliseconds) | Low (CPU in seconds) | High (GPU inference / latency) | Variable (manages API tokens + compute) |
| **Explainability** | High (coefficients, p-values) | Medium (SHAP feature importances) | Low (deep latent attention maps) | High (agent outputs reasoning, charts, and tradeoffs) |
| **Cold-Start Series** | Fails (needs history) | Fails without global meta-features | Succeeds via cross-domain pretraining | Automates zero-shot fallback |

---

## 4. Practical Code Example: Agentic Forecasting Setup

```python
import numpy as np
import pandas as pd
from sktime.forecasting.model_selection import temporal_train_test_split
from sktime.forecasting.compose import AutoResearchForecaster
from sktime.performance_metrics.forecasting import MeanAbsolutePercentageError

# 1. Load time series dataset (e.g. hourly grid demand)
y = pd.read_csv("energy_demand.csv", index_col="timestamp", parse_dates=True)["kw_load"]
y_train, y_test = temporal_train_test_split(y, test_size=24)

# 2. Instantiate AutoResearchForecaster with strict fallback
forecaster = AutoResearchForecaster(
    candidate_models=["timesfm", "auto-arima", "lightgbm"],
    cv_folds=3,
    max_timeout_seconds=15,
    fallback_model="naive_seasonal"
)

# 3. Fit and generate day-ahead forecast
forecaster.fit(y_train)
y_pred = forecaster.predict(fh=np.arange(1, 25))

# 4. Evaluate MAPE against ground truth
mape = MeanAbsolutePercentageError()
print(f"Test MAPE: {mape(y_test, y_pred):.2%}")
```

---

## 5. Summary & Actionable Takeaways

1. **Leverage Foundation Models for cold starts:** Use models like TimesFM and Chronos when historical training data is scarce or non-existent.
2. **Always enforce deterministic fallbacks:** Never let an agent or foundation model block critical operational decisions; configure fallback models on timeout.
3. **Use `sktime-mcp` for agentic integration:** Expose standard `fit`/`predict` pipelines through Model Context Protocol to allow coding agents to autonomously perform time-series analysis without writing fragile custom glue code.



