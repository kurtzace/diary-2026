# Tom Taulli (Aisera) and Gaurav Deshmukh (tata exili/AmAgLab)
Building Generative AI Agents
Using LangGraph, AutoGen, and CrewAI

5 hours


AI agents components. They include reflection (ability of a system to inspect and adjust its own cognitive processes.) , tools, memory, planning, multi-agent collaboration, and autonomy


## Agent Examples: 
ALFWorld is a benchmark environment for evaluating embodied AI agents through text-based household tasks. It pairs interactive text games with simulated 3D environments, requiring agents to follow natural-language instructions, plan actions, and manipulate objects to complete goals such as finding, cleaning, heating, or placing items.

AWS's Solution Architect Agent is an AI assistant designed to help plan and review cloud architectures on Amazon Web Services. It can interpret application requirements, recommend suitable AWS services, explain design trade-offs, identify reliability, security, performance, and cost considerations, and suggest improvements aligned with the AWS Well-Architected Framework. It supports architects by accelerating research and documentation, while human experts remain responsible for validating decisions and implementation details.

Salesforce's Einstein GPT is a generative AI assistant for CRM workflows. It creates personalized content, summarizes records, and provides insights across sales, service, marketing, and commerce using trusted Salesforce data.

JARVIS-1 is an autonomous AI agent designed to operate a computer through natural-language instructions. It can interpret goals, plan multi-step actions, use applications and tools, and adapt to feedback while completing tasks. Its actions should be monitored and constrained with appropriate permissions and safety checks.

Enso AI is an AI-agent platform that helps businesses automate repetitive knowledge-work tasks. Its agents can use company information and connected tools to research, analyze data, generate outputs, and support operational workflows. Enso emphasizes practical business outcomes, workflow integration, and human oversight so teams can review results, manage permissions, and remain accountable for important decisions.

TPTU (Task Planning and Tool Usage) is a framework for helping AI agents solve complex tasks by breaking goals into manageable steps and selecting the right tools for each step. It emphasizes planning, tool selection, structured execution, feedback, and replanning when results differ from expectations.

BabyAGI is an early autonomous-agent application that uses a language model to manage a task list. It creates tasks from a broad objective, prioritizes them, executes each task, and generates new tasks from the results. BabyAGI demonstrated how iterative planning and memory can extend an agent beyond a single response.

AutoGPT is an autonomous AI-agent application that breaks a high-level goal into smaller tasks and uses tools to pursue them with limited human guidance. It can reason through steps, search for information, create or modify files, and evaluate results before continuing. Its flexibility requires careful permissions, monitoring, and validation.

Asana uses AI to help teams manage projects and coordinate work. Its intelligent features can summarize tasks and updates, identify risks or blockers, generate status reports, suggest next steps, and help turn goals into organized plans. By connecting conversations, responsibilities, and deadlines, Asana AI helps teams reduce administrative work and keep projects moving.




## Long-term Memory

Long-term memory enables an agent to retain information beyond a single interaction and use it to improve future decisions:

- **Episodic memory:** Records specific events and past experiences, helping the agent recall what happened and apply lessons to similar situations.
- **Semantic memory:** Stores general knowledge, facts, concepts, relationships, and procedures. It supports reasoning about a domain, even when the agent encounters unfamiliar scenarios.
- **Procedural memory:** Preserves learned skills and task instructions, focusing on how to perform an action rather than remembering a particular event.

## Model types
- Autoregeesive - GPT - next token
- Autoencoding - BERT - surround context - bidirect
- Combines: T5
- Transfer learning
- Reinforcement Learning from Human Feedback (RLHF)
- Multimodal: sora, Deepmind flamingo, MS Kosmos
- Proprietary LLMs

| Topic | Advantage | Disadvantage |
| --- | --- | --- |
| Financial resources | Strong investment supports advanced models and infrastructure. | Access may depend on a paid subscription or usage fees. |
| Model capabilities | Often provides high performance, reliable quality, and frequent improvements. | Users have limited control over model behavior and updates. |
| API ecosystem | Mature APIs, tools, documentation, and integrations accelerate development. | API changes, outages, or limits can disrupt applications. |
| Cost and infrastructure | Hosted services remove the need to buy and maintain specialized hardware. | High-volume usage can become expensive, and pricing may change. |
| Support | Professional support and detailed documentation are often available. | Support quality and response times may depend on the service tier. |
| Privacy and security | Providers commonly offer security controls and compliance features. | Sensitive data is shared with an external provider and may create privacy risks. |
| Customization | Fine-tuning, prompting, and retrieval can adapt the model to specific needs. | Customization may be restricted compared with self-hosted or open models. |
| Vendor dependency | A managed platform simplifies deployment and ongoing maintenance. | Switching providers can be difficult because of lock-in and migration costs. |


Multimodal perception: ViT, CLIP, Flamingo

Memory and reflection: Longformer, RETRO


## Behind scenes
OpenAI - licensed content-  News Corp, Springer, and Vox.

## Coding
Testing becomes a more nuanced concept with techniques like pairwise comparisons (e.g. Langsmith, Lmsys) and tracking improvements/regressions. 

Taylor moved from Facebook to founding Quip (docs compete) and later co-founded Sierra (Weight Watchers, Sonos, and OluKai), which builds secure AI agents for enterprise customer experiences.


## New Business strat
more likely that the business model will be based on the measurable improvements to productivity, cost savings, and effectiveness of the decision-making.

VC: Sequoia and Benchmark, NFX, Yossi Matias, Shmil Levy





# Building Agentic AI Systems: A Hands-On Guide for Building Self-Directed, Single and Multi-Agent Solutions
Abhishek Raj Permani, Jithin Jude Paul
<img src="https://i.ibb.co/3yHRFvr3/image.png" alt="image" border="0">

## tools
AI Research Copilots: ChatGPT, Scispace Copilot, and Elicit 

Productivity: Notion AI, and Superhuman

Socratic guides

## Summary diagram: characteristics of an AI agent

```mermaid
flowchart TD
    G([Goal]) -->|Goal-driven behavior| P[Plan a sequence of steps]
    P -->|Multi-step planning| S[Choose next action]
    E[Perceive environment] -->|Contextual reasoning| S
    S -->|Autonomous operation<br/>Proactivity| A[Act through tools]
    A -->|External tool| O[Observe outcome]
    O --> D{Did it work?}
    D -->|No: error recovery| R[Adjust or replan]
    D -->|Yes| C[Integrate feedback]
    R -->|Dynamic decision-making| S
    C -->|Continuous learning| M[(Persistent memory)]
    M -->|Adaptivity<br/>Persistence over time| S
    C -->|Goal reached| X([Outcome])
    E -->|Perception| S
```



## AI types

```mermaid
flowchart TD
    AI[AI] --> Narrow[Narrow AI<br/>Weak AI]
    AI --> General[General AI<br/>Strong AI]
```

## Input layer

The input layer perceives data from the world and prepares it for the model. Inputs may be structured, unstructured, sensor-based, user-provided, or represent the current state of an environment.

```mermaid
flowchart TD
    Structured[Structured data<br/>Tables, CSVs, databases] --> Layer[Input layer<br/>Perceive and collect data]
    Unstructured[Unstructured data<br/>Text, images, audio, video] --> Layer
    Sensors[Sensor data<br/>IoT, cameras, microphones, GPS, LiDAR] --> Layer
    Queries[User queries<br/>Prompts, commands, clicks, keyboard and mouse] --> Layer
    States[Environment states<br/>Positions, temperatures, velocities] --> Layer
    Layer --> Prep[Preprocessing]
    Prep --> Model[Model-ready input]
```

## Input preprocessing

Preprocessing cleans and transforms collected data into representations the model can use. The exact transformations depend on the input type.

```mermaid
flowchart LR
    Raw[Raw input] --> Clean[Cleaning<br/>Remove noise and null values]
    Clean --> Scale[Normalization and scaling<br/>Restructure values and features]
    Scale --> Type{Input type}
    Type -->|Text| Tokens[Tokenization<br/>Convert text to tokens]
    Type -->|Text or images| Embed[Embedding<br/>Create semantic vector representations]
    Type -->|Numerical or categorical| Vector[Vectorization<br/>Convert input to numerical form]
    Tokens --> Ready[Model-ready representation]
    Embed --> Ready
    Vector --> Ready
```

Typical dataset split: **Training 70%**, **Validation 15%**, **Test 15%**.

## Classification

```mermaid
flowchart TD
    Task[Classification task] --> Binary[Binary<br/>Two classes: spam or not spam]
    Task --> Multi[Multiclass<br/>One class from more than two]
    Task --> Labels[Multilabel<br/>Multiple classes can apply]
    Task --> Algorithms[Popular algorithms]
    Algorithms --> A1[Logistic regression]
    Algorithms --> A2[Decision trees and random forests]
    Algorithms --> A3[SVM, Naive Bayes, and KNN]
    Algorithms --> A4[Neural networks]
    Task --> Metrics[Evaluation metrics]
    Metrics --> M1[Accuracy, precision, recall, F1]
    Metrics --> M2[ROC-AUC and confusion matrix]
```

<math xmlns="http://www.w3.org/1998/Math/MathML" altimg="../images/667552_1_En_2_Chapter/667552_1_En_2_Chapter_TeX_Equa.svg" alttext="$$ P\left(y=1|x\right)=\frac{1}{1+{e}^{-\left({\beta}_0+{\beta}_1{x}_1+{\beta}_2{x}_2+\cdots {\beta}_n{x}_n\right)}} $$" display="block">
  <semantics>
    <mrow>
      <mi mathvariant="bold-italic">P</mi>
      <mfenced close=")" open="" separators="|">
        <mrow>
          <mi mathvariant="bold-italic">y</mi>
          <mo>=</mo>
          <mn mathvariant="bold">1</mn>
          <mspace width="0.25em"></mspace>
        </mrow>
        <mrow>
          <mspace width="0.25em"></mspace>
          <mi mathvariant="bold-italic">x</mi>
        </mrow>
      </mfenced>
      <mo>=</mo>
      <mfrac>
        <mn mathvariant="bold">1</mn>
        <mrow>
          <mn mathvariant="bold">1</mn>
          <mo>+</mo>
          <msup>
            <mi mathvariant="bold-italic">e</mi>
            <mrow>
              <mo>&#x2212;</mo>
              <mfenced close=")" open="">
                <mrow>
                  <mi mathvariant="bold-italic">&#x3B2;</mi>
                  <mo data-mjx-pseudoscript="true">&#x2080;</mo>
                  <mo>+</mo>
                  <mi mathvariant="bold-italic">&#x3B2;</mi>
                  <mo data-mjx-pseudoscript="true">&#x2081;</mo>
                  <mi mathvariant="bold-italic">x</mi>
                  <mo data-mjx-pseudoscript="true">&#x2081;</mo>
                  <mo>+</mo>
                  <mi mathvariant="bold-italic">&#x3B2;</mi>
                  <mo data-mjx-pseudoscript="true">&#x2082;</mo>
                  <mi mathvariant="bold-italic">x</mi>
                  <mo data-mjx-pseudoscript="true">&#x2082;</mo>
                  <mo>+</mo>
                  <mo>&#x22EF;</mo>
                  <mspace width="0.5em"></mspace>
                  <mi mathvariant="bold-italic">&#x3B2;</mi>
                  <mi mathvariant="normal">&#x2099;</mi>
                  <mi mathvariant="bold-italic">x</mi>
                  <mi mathvariant="normal">&#x2099;</mi>
                </mrow>
              </mfenced>
            </mrow>
          </msup>
        </mrow>
      </mfrac>
    </mrow>
  </semantics>
</math>

```
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score
from sklearn.metrics import classification_report
model = LogisticRegression() / SVC(kernel='rbf')
model.fit(X_train, y_train)
y_pred = model.predict(X_test)
y_prob = model.predict_proba(X_test)[:, 1]
print("Accuracy:", accuracy_score(y_test, y_pred)) // classification_report(y_test, y_pred)
```


svm: sign (w · x + b); // w: orientation of the hyperplane. b:bias



## Regression

```mermaid
flowchart TD
    Task[Regression task<br/>Predict a continuous value] --> Algorithms[Popular algorithms]
    Algorithms --> A1[Linear and polynomial regression]
    Algorithms --> A2[Decision trees and random forest regressor]
    Algorithms --> A3[SVR and KNN regressor]
    Algorithms --> A4[Gradient boosting<br/>XGBoost, LightGBM, CatBoost] (multiple weak learners (generally decision trees) into a strong model.)
    Algorithms --> A5[Neural networks]
    Task --> Metrics[Evaluation metrics]
    Metrics --> M1[MAE, MSE, and RMSE]
    Metrics --> M2[R² and adjusted R²]
```


gradient boosting
<img src="https://i.ibb.co/cKCPBP9B/image.png" alt="image" border="0">

```
import xgboost as xgb
model = xgb.XGBClassifier(n_estimators=100, learning_rate=0.1, max_depth=5)
```

## Unsupervised learning

```mermaid
flowchart TD
    Task[Unsupervised learning<br/>Find patterns in unlabeled data] --> Cluster[Clustering]
    Task --> Reduce[Dimensionality reduction]
    Task --> Assoc[Association rules]
    Task --> Represent[Representation learning]
    Task --> Metrics[Structure and pattern metrics]
    Cluster --> C1[K-Means, hierarchical clustering, DBSCAN (DBSCAN, based on the density of points) ] 
    Reduce --> D1[PCA, ICA, t-SNE, UMAP]
    Assoc --> A1[Apriori and FP-Growth]
    Represent --> R1[Autoencoders]
    Metrics --> M1[Silhouette score, Davies-Bouldin index, Dunn index]
    Metrics --> M2[Reconstruction error]
    Metrics --> M3[Elbow method and gap statistic]
```


kmeans
<math xmlns="http://www.w3.org/1998/Math/MathML" altimg="../images/667552_1_En_2_Chapter/667552_1_En_2_Chapter_TeX_Equd.svg" alttext="$$ \boldsymbol{J}={\sum}_{\boldsymbol{i}=\mathbf{1}}^{\boldsymbol{k}}{\sum}_{\boldsymbol{x}\in {\boldsymbol{C}}_{\boldsymbol{i}}}{\left|\left|\boldsymbol{x}-{\boldsymbol{\mu}}_{\boldsymbol{i}}\right|\right|}^{\mathbf{2}} $$" display="block">
  <semantics>
    <mrow>
      <mi mathvariant="bold-italic">J</mi>
      <mo>=</mo>
      <msubsup>
        <mo stretchy="true">&#x2211;</mo>
        <mrow>
          <mi mathvariant="bold-italic">i</mi>
          <mo>=</mo>
          <mn mathvariant="bold">1</mn>
        </mrow>
        <mi mathvariant="bold-italic">k</mi>
      </msubsup>
      <mrow>
        <msub>
          <mo stretchy="true">&#x2211;</mo>
          <mrow>
            <mi mathvariant="bold-italic">x</mi>
            <mo>&#x2208;</mo>
            <msub>
              <mi mathvariant="bold-italic">C</mi>
              <mi mathvariant="bold-italic">i</mi>
            </msub>
          </mrow>
        </msub>
      </mrow>
      <mrow>
        <msup>
          <mfenced close="|" open="">
            <mfenced close="|" open="">
              <mrow>
                <mi mathvariant="bold-italic">x</mi>
                <mo>&#x2212;</mo>
                <msub>
                  <mi mathvariant="bold-italic">&#x3BC;</mi>
                  <mi mathvariant="bold-italic">i</mi>
                </msub>
              </mrow>
            </mfenced>
          </mfenced>
          <mn mathvariant="bold">2</mn>
        </msup>
      </mrow>
    </mrow>
  </semantics>
</math>

mu is centroid
ci is cluster

`kmeans = sklearn.cluster.KMeans(n_clusters=3, random_state=42);labels = kmeans.predict(X)`
`plt.scatter(X[:,0], X[:,1], c=labels... `


### dbscan
ε (epsilon): The radius of the neighborhood.
MinPts: The minimum number of points required to form a dense region.

```
db = DBSCAN(eps=0.5, min_samples=5).fit(X)
db.labels_
```
anomalies


### PCA
Z=XW

X =data matrix

W = eigen vectors (principal components)

Z = transformed lower-dimensional data

```
from sklearn.decomposition import PCA
pca = PCA(n_components=2)
X_reduced = pca.fit_transform(X)
... pca.explained_variance_ratio_
```


### Unsupervised evaluation metrics

- **Silhouette Score**  
  Measures how close each point is to its own cluster compared with other clusters.  
  It ranges from −1 to 1.  
  Higher values generally indicate compact, well-separated clusters.
- **Davies–Bouldin Index**  
  Compares each cluster's spread with its separation from similar clusters.  
  Lower values indicate clusters that are more compact and distinct.  
  It is useful for comparing clustering results on the same data.
- **Dunn Index**  
  Divides the smallest distance between clusters by the largest cluster diameter.  
  Higher values indicate greater separation and tighter clusters.  
  A single outlier can strongly affect the score.
- **Reconstruction Error**  
  Measures the difference between input data and its reconstructed version.  
  It is often used to assess autoencoders and other representation models.  
  Lower error means more faithful reconstruction, though it does not prove useful clusters.
- **Elbow Method / Gap Statistic**  
  Both help choose a suitable number of clusters, often for K-Means.  
  The elbow method looks for where added clusters yield smaller gains.  
  The gap statistic compares clustering quality with a random reference distribution.


### self supervised 
mask lang model

`J =  − ∑LogP(xi|x\M)`
     `i ∈ M`

Where M = masked tokens, x\M = all other tokens.

```
from transformers import BertTokenizer, TFBertModel
import tensorflow as tf
import numpy as np

# Sample sentence
sentence = "I have watched this [MASK] and it was awesome."

# Tokenize
tokenizer = BertTokenizer.from_pretrained("bert-base-uncased")
inputs = tokenizer([sentence], padding=True, truncation=True, return_tensors="tf")

# Create labels (copy of input_ids)
inputs["labels"] = tf.identity(inputs["input_ids"])

# Create mask (15% probability)
rand = tf.random.uniform(inputs["input_ids"].shape)
mask_arr = (rand < 0.15) * (inputs["input_ids"] != 101) * (inputs["input_ids"] != 102) * (inputs["input_ids"] != 0)

# Apply mask (BERT mask token ID is 103)
inputs["input_ids"] = tf.where(mask_arr, 103, inputs["input_ids"])

# Build model
model = TFBertModel.from_pretrained("bert-base-uncased")

# Prepare data for training
train_data = {"input_ids": inputs["input_ids"], "attention_mask": inputs["attention_mask"], "labels": inputs["labels"]}

# Train loop (simplified)
optimizer = tf.keras.optimizers.Adam(1e-4)
loss_fn = tf.keras.losses.SparseCategoricalCrossentropy(from_logits=True)

for epoch in range(2):
    for step, batch in enumerate(train_data):
        with tf.GradientTape() as tape:
            predictions = model(batch["input_ids"], training=True)
            loss = loss_fn(batch["labels"], predictions.logits)
        gradients = tape.gradient(loss, model.trainable_variables)
        optimizer.apply_gradients(zip(gradients, model.trainable_variables))

```

and pytorch

```
from transformers import BertTokenizer, BertForMaskedLM
import torch
tokenizer = BertTokenizer.from_pretrained("bert-base-uncased")
model = BertForMaskedLM.from_pretrained("bert-base-uncased")
text = "Agentic AI enables [MASK] systems to plan actions."
inputs = tokenizer(text, return_tensors="pt")
with torch.no_grad():
    outputs = model(**inputs)
    predictions = torch.argmax(outputs.logits, dim=-1)
#Find the index of the masked token
mask_token_index=(inputs.input_ids == tokenizer.mask_token_id)[0].nonzero(as_tuple=True)[0]
#Get the predicted token ID for that position
predicted_token_id = predictions[0, mask_token_index].item()
#Decode the token
print(tokenizer.decode([predicted_token_id]))
print(predicted_token)
Listing 2-9 Implementation Using Hugging Face Transformers
```

## Reinforcement learning

```mermaid
flowchart LR
    Env[Environment] -->|State S| Agent[Agent]
    Agent -->|Policy π selects action A| Env
    Env -->|Reward R and next state S′| Agent
    Value[Value function<br/>Expected future rewards] -. estimates .-> Agent
    Actions[Available actions A] --> Agent

    subgraph Reinforcement types
        Positive[Positive reinforcement<br/>Give a reward after a desired action]
        Negative[Negative reinforcement<br/>Remove an aversive condition after a desired action]
    end
    Env -. feedback .-> Positive
    Env -. feedback .-> Negative
```

### Exploration, algorithms, and evaluation

```mermaid
flowchart TD
    RL[Reinforcement learning] --> Explore[Exploration<br/>Try actions to discover better rewards]
    RL --> Exploit[Exploitation<br/>Use known high-reward actions]
    Explore <-->|Balance both| Exploit
    RL --> Algorithms[Popular algorithms]
    Algorithms --> Q[Q-Learning and Deep Q-Networks]
    Algorithms --> S[SARSA<br/>State, Action, Reward, State, Action]
    Algorithms --> Policy[Policy gradients]
    Algorithms --> Actor[Actor-Critic<br/>A2C, A3C, PPO]
    Algorithms --> MC[Monte Carlo methods]
    RL --> Metrics[Evaluation metrics]
    Metrics --> Cumulative[Cumulative reward]
    Metrics --> Average[Average reward per episode]
    Metrics --> Convergence[Convergence]
    Metrics --> Regret[Regret]
```

### Reinforcement learning algorithms

- **Q-Learning**  
  Learns the expected long-term value of taking each action in each state.  
  It updates values using the best estimated action in the next state.  
  It is off-policy, so it can learn a greedy policy while exploring another one.
- **Deep Q-Networks (DQN)**  
  Use a neural network to estimate Q-values when state spaces are large.  
  Experience replay reuses past transitions to stabilize learning.  
  A separate target network helps make value updates more stable.
- **SARSA (State–Action–Reward–State–Action)**  
  Updates action values from the state, action, reward, next state, and next action.  
  It learns from the action the current policy actually takes next.  
  This makes SARSA an on-policy method.
- **Policy Gradient Methods**  
  Learn a policy directly instead of first learning action values.  
  They adjust policy parameters to increase the expected return.  
  They can represent stochastic policies and continuous actions.
- **Actor–Critic Methods (A2C, A3C, PPO)**  
  The actor chooses actions, while the critic estimates how good states or actions are.  
  The critic's feedback helps guide and stabilize policy updates.  
  A2C, A3C, and PPO are widely used actor–critic variants.
- **Monte Carlo Methods**  
  Estimate state or action values from rewards collected over complete episodes.  
  They do not bootstrap from estimated values of future states.  
  They are simple to apply but may need many episodes for stable estimates.

ε-Greedy Algorithm

Upper Confidence Bound (UCB)

Thompson Sampling
```
import numpy as np
n_arms = 3
n_rounds = 1000
successes = np.zeros(n_arms)
failures = np.zeros(n_arms)
for t in range(n_rounds):
   sampled_probs = np.random.beta(successes + 1, failures + 1)
   action = np.argmax(sampled_probs)
   reward = np.random.binomial(1, [0.3, 0.5, 0.7][action])
   if reward:
       successes[action] += 1
   else:
       failures[action] += 1
```




## Consistency regularization
TODO: look into pytorch
Consistency regularization is a semi-supervised learning technique. It trains a model to give similar predictions for different perturbed versions of the same input, using labeled and unlabeled data. The assumption is that harmless changes, such as noise or image augmentation, should not change the correct prediction.

A common objective combines the ordinary supervised loss with an unlabeled consistency loss:

```text
total_loss = supervised_loss + lambda * consistency_loss
```

Here, `lambda` controls how strongly the consistency objective affects training.

### FixMatch-style pseudo-labeling

FixMatch gets a pseudo-label from a weakly augmented unlabeled example, keeps it when the model is confident, then trains on a strongly augmented version to predict that label.

```python
import torch
import torch.nn.functional as F

# x_l and y_l are labeled examples; x_u is an unlabeled batch.
logits_l = model(x_l)
loss_supervised = F.cross_entropy(logits_l, y_l)

# Use a weak view to create a target without backpropagating through it.
with torch.no_grad():
    probs_weak = F.softmax(model(weak_augment(x_u)), dim=1)
    confidence, pseudo_label = probs_weak.max(dim=1)
    keep = confidence >= 0.95

# Train the model to match that target on a stronger view.
logits_strong = model(strong_augment(x_u))
loss_each = F.cross_entropy(logits_strong, pseudo_label, reduction="none")
loss_unlabeled = (loss_each * keep).mean()

loss = loss_supervised + lambda_u * loss_unlabeled
optimizer.zero_grad()
loss.backward()
optimizer.step()
```

### Mean Teacher

Mean Teacher uses a student model for learning and a teacher model whose weights are an exponential moving average of the student's weights. The student is trained to match the teacher's predictions on unlabeled data.

```python
import torch.nn.functional as F

# Teacher predictions provide a steadier target for unlabeled examples.
student_logits = student(augment(x_u))
with torch.no_grad():
    teacher_probs = F.softmax(teacher(augment(x_u)), dim=1)

student_probs = F.softmax(student_logits, dim=1)
loss_consistency = F.mse_loss(student_probs, teacher_probs)
loss = loss_supervised + lambda_u * loss_consistency

optimizer.zero_grad()
loss.backward()
optimizer.step()

# Update teacher weights after the student update.
with torch.no_grad():
    for teacher_param, student_param in zip(teacher.parameters(), student.parameters()):
        teacher_param.lerp_(student_param, 1 - ema_decay)
```

The snippets are conceptual: augmentations, model initialization, the supervised batch, `lambda_u`, and `ema_decay` are supplied by the training pipeline. In practice, the consistency loss may be ramped up early in training, and the confidence threshold or `ema_decay` should be tuned for the task.

## Attention/Transformers

old seq: Recurrent Neural Networks (RNNs) ht hidden state  or Convolutional Neural Networks (CNNs) (nearby filters)
vanishing gradient problem.

<math xmlns="http://www.w3.org/1998/Math/MathML" altimg="../images/667552_1_En_3_Chapter/667552_1_En_3_Chapter_TeX_Equb.svg" alttext="$$ {h}_t=f\left({W}_x{x}_t+{W}_h{h}_{t-1}+b\right) $$" display="block">
  <semantics>
    <mrow>
      <msub>
        <mi>h</mi>
        <mi>t</mi>
      </msub>
      <mo>=</mo>
      <mi>f</mi>
      <mfenced close=")" open="">
        <mrow>
          <msub>
            <mi>W</mi>
            <mi>x</mi>
          </msub>
          <msub>
            <mi>x</mi>
            <mi>t</mi>
          </msub>
          <mo>+</mo>
          <msub>
            <mi>W</mi>
            <mi>h</mi>
          </msub>
          <msub>
            <mi>h</mi>
            <mrow>
              <mi>t</mi>
              <mo>&#x2212;</mo>
              <mn>1</mn>
            </mrow>
          </msub>
          <mo>+</mo>
          <mi>b</mi>
        </mrow>
      </mfenced>
    </mrow>
  </semantics>
</math>


decoder: st = f(Ws st − 1 + WcC + WysmallYt − 1 + b)

<img src="https://i.ibb.co/HfCgLqdN/image.png" alt="image" border="0">

LSTMs (Long Short-Term Memory) and GRUs (Gated Recurrent Units) - no parallel


### Alignment Scores in Attention Mechanisms

The **alignment score** measures how well each encoder hidden state \(h_i\) aligns with the **current decoder state** \(s_t\).  
It is computed using an **alignment function** \(f(s_t, h_i)\).

---

#### 1. Alignment Score Definition

For each decoder time step \(t\):
<img src="https://i.ibb.co/XTzTNJG/image.png" alt="image" border="0">

<img src="https://i.ibb.co/6RdgR8JZ/image.png" alt="image" border="0">

<img src="https://i.ibb.co/60BskJtm/image.png" alt="image" border="0">
Full attention flow across decoder timesteps



Scaled dot product:

 

<math xmlns="http://www.w3.org/1998/Math/MathML" altimg="../images/667552_1_En_3_Chapter/667552_1_En_3_Chapter_TeX_IEq3.svg" altimg-valign="middle" alttext="$$ \frac{s_t^T{h}_i}{\sqrt{d_k}} $$" display="inline">
  <semantics>
    <mrow>
      <mfrac>
        <mrow>
          <msubsup>
            <mi>s</mi>
            <mi>t</mi>
            <mi>T</mi>
          </msubsup>
          <msub>
            <mi>h</mi>
            <mi>i</mi>
          </msub>
        </mrow>
        <msqrt>
          <msub>
            <mi>d</mi>
            <mi>k</mi>
          </msub>
        </msqrt>
      </mfrac>
    </mrow>
  </semantics>
</math>

Where dk= dimensionality of hidden states.


attention weights are
<math xmlns="http://www.w3.org/1998/Math/MathML" altimg="../images/667552_1_En_3_Chapter/667552_1_En_3_Chapter_TeX_Equg.svg" alttext="$$ {\alpha}_{t,i}=\frac{\mathit{\exp}\left({e}_{t,i}\right)}{\sum_j\mathit{\exp}\left({e}_{t,j}\right)} $$" display="block">
  <semantics>
    <mrow>
      <msub>
        <mi>&#x3B1;</mi>
        <mrow>
          <mi>t</mi>
          <mo>,</mo>
          <mi>i</mi>
        </mrow>
      </msub>
      <mo>=</mo>
      <mfrac>
        <mrow>
          <mo mathvariant="italic">exp</mo>
          <mfenced close=")" open="">
            <msub>
              <mi>e</mi>
              <mrow>
                <mi>t</mi>
                <mo>,</mo>
                <mi>i</mi>
              </mrow>
            </msub>
          </mfenced>
        </mrow>
        <mrow>
          <msub>
            <mo stretchy="true">&#x2211;</mo>
            <mi>j</mi>
          </msub>
          <mo mathvariant="italic">exp</mo>
          <mfenced close=")" open="">
            <msub>
              <mi>e</mi>
              <mrow>
                <mi>t</mi>
                <mo>,</mo>
                <mi>j</mi>
              </mrow>
            </msub>
          </mfenced>
        </mrow>
      </mfrac>
    </mrow>
  </semantics>
</math>

## Scaled dot-product attention

Attention lets each token select and combine information from other tokens. The standard scaled dot-product attention formula is:

$$
\operatorname{Attention}(Q, K, V) = \operatorname{softmax}\left(\frac{QK^T}{\sqrt{d_k}}\right)V
$$

- **Q (queries):** What each token is looking for.
- **K (keys):** What each token offers for matching.
- **V (values):** The information each token contributes when selected.
- **$QK^T$** computes query–key similarity scores; softmax turns each row into weights that sum to 1.
- **$d_k$** is the key vector dimension. Dividing by $\sqrt{d_k}$ keeps scores from growing too large and making softmax overly sharp.
- Multiplying the weights by **V** produces a weighted combination of values for each query.


## Transformer

<img src="https://i.ibb.co/8tnyd3h/image.png" alt="image" border="0">

1.	Multi-head attention
2.	Feed-Forward Network (FFN) https://tech3space.com/formulas/transformer-mathematics-courses-complete-formula-collection/learn/feed-forward-network W 2​ (GELU(W 1​ x+b 1​ ))+b 2
3.	Add & Norm (Residual + Layer Normalization) = ((x- mu)/stdDev sigma)*gamma+beta 

 Transformers require a huge amount of corpora for pretraining, which incurs high cost and creates bias risk. Due to the limitations of the fixed token window, it forgets earlier conversation parts.


 ## GenAI

## Generative model families

```mermaid
flowchart TD
    GM[Generative models] --> AR[Autoregressive models]
    GM --> VAE[Variational autoencoders]
    GM --> GAN[Generative adversarial networks]
    GM --> DM[Diffusion models]
    GM --> TB[Transformer-based generative models]

    AR --> ARex[Examples: GPT-2, PixelCNN<br/>Predicts one token or pixel at a time, conditioning each step on prior output.]
    VAE --> VAEex[Examples: VAE on MNIST, β-VAE<br/>Learns a compact latent space, then samples it to generate new data.]
    GAN --> GANex[Examples: StyleGAN, pix2pix<br/>A generator creates samples while a discriminator learns to spot fakes.]
    DM --> DMex[Examples: DDPM, Stable Diffusion<br/>Creates samples by gradually removing noise from a random starting signal.]
    TB --> TBex[Examples: T5, GPT-4o<br/>Uses attention to model sequence relationships; many generate token by token.]
```

## Decoding strategies

```mermaid
flowchart TD
    Next[Next-token probability distribution] --> Greedy[Greedy decoding<br/>Choose the single most probable token<br/>Fast, but can be rigid or repetitive]
    Next --> Beam[Beam search<br/>Track several candidate sequences<br/>Select the highest-scoring sequence]
    Next --> TopK[Top-k sampling<br/>Sample from a fixed set of k likely tokens<br/>Adds variation while limiting unlikely choices]
    Next --> TopP[Top-p sampling / nucleus sampling<br/>Sample from the smallest set reaching probability p<br/>Candidate set size changes at each step]
```


basic
```
from transformers import pipeline
generator = pipeline("text-generation", model="gpt2")
output = generator(
    "Generative AI is transforming enterprises because",
    max_length=40,
    num_return_sequences=1,
    temperature=0.7
)
print(output[0]["generated_text"])
```

## Adapting pretrained models

```mermaid
flowchart TD
    Base[Pretrained model] --> Prompt[Prompting<br/>Change task instructions; keep model weights fixed]
    Base --> Tune[Fine-tuning<br/>Update weights with task-specific data]
    Tune --> Domain[Domain adaptation<br/>Improve fit for healthcare, law, finance, education, or enterprise]
    Tune --> Instruction[Instruction tuning<br/>Train the model to follow human-written task instructions]
```




## SLMs (specialized) and LLMS
statistical regularities of the language

early: widely: n-gram language model.

### Language modeling objectives

- **Causal language modeling:** Predicts the next token using only earlier tokens. This autoregressive objective powers text generation in models such as GPT.
- **Masked language modeling:** Predicts tokens hidden within an input, using context from both sides. BERT is a well-known example; this objective is useful for understanding text.
- **Sequence-to-sequence language modeling:** Encodes an input sequence and generates a related output sequence. Models such as T5 use this setup for translation, summarization, and other text-to-text tasks.

Encoder-only models: BERT, RoBERTa, DistilBERT,Sentence-transformer style embedding systems. Bi. Not preferred for long-form open-ended generation 

 Decoder-only model: LLamaa/Mistral/GPT


 Encoder-decoder models: T5/BART/FLANt5


 specialization:
 - Deployment specialization focuses on constraints such as low latency, edge devices, private infrastructure, or offline usage. 
 - Language specialization may optimize the model for a particular natural language, regional dialect, or multilingual environment. 
 - Enterprise specialization can adapt a model to internal terminology, policies, workflows, and proprietary knowledge.

techniques
- Distillation: Transfers selected capabilities from a larger teacher model to a smaller student model.
- Quantization: Reduces numerical precision to lower memory and compute requirements.
- Pruning: Removes less important parameters or connections to improve efficiency.

## Agent

```mermaid
flowchart TD
    Orchestrator[Orchestrator<br/>Semantic Kernel · AutoGen · custom loop]
    Planner[LLM planner / reasoner<br/>Decides what to do next]
    Tools[Tools<br/>Graph API · search · database · code]
    Memory[Memory layer<br/>Short-term · long-term · vector store]
    Policy[Policy and guardrails<br/>Safety rules · content filters · limits]
    Execution[Execution layer<br/>Runs actions · calls tools · sends output]
    Feedback[Feedback loop<br/>Observes result · replans if needed]

    Orchestrator --> Planner
    Planner --> Tools
    Tools --> Memory
    Memory --> Policy
    Policy --> Execution
    Execution --> Feedback
    Feedback -. Replan .-> Orchestrator
```


### Impl
Azure Foundry portal

Deploy model: eg: GPT-4o-mini + deployment name -> https://your-resource-name.openai.azure.com/ -> Http+API key


```
var chatOptions = new ChatCompletionOptions  { Temperature         = 0.4f, MaxOutputTokenCount = 1024  }
var conversationHistory = new List<ChatMessage>
{new SystemChatMessage(SystemPrompt)};
new AzureOpenAIClient(new Uri(endpoint), new AzureKeyCredential(apiKey)).GetChatClient(deployment);
await chatClient.CompleteChatAsync(conversationHistory, chatOptions);
```


vector: Azure AI Search, Pinecone, and Qdrant.

state store: Azure Cosmos DB or PostgreSQL.


tool
```
ChatTool.CreateFunctionTool(
        functionName: "get_...",
        functionDescription: "Fetch .....",
        functionParameters: BinaryData.FromString("""
        {
          "type": "object",
          "properties": {
            "count": {
              "type": "integer",
              "description": "H....

async Task<string> ExecuteToolAsync(string toolName, string argumentsJson)
{
    var args = JsonDocument.Parse(argumentsJson).RootElement;
    switch (toolName)

foreach (var tool in tools) chatOptions.Tools.Add(tool);
```


ReAct loop (Reason + Act).


tools reduce hallucination, they do not eliminate it.

Reader/Writer/reviwer: No single agent marks its own work.

## Eval
An eval is a repeatable, scored measurement - agent’s output quality - set of inputs. produce a score /distribution - may not be binary pass/fail.
Safety 



### Offline evals  - preprod

Intent Classification: Goldens - routing tested `new EvalCase("gold-010", "find emails`. Add edge cases deliberately,

Writer Quality : hard phrase check (present/forbidden) or soft LLM judge score 

Reviewer Accuracy : +ve and -ve cases

e2e: with tools backends mocked



Synthetic Data Generation




### Online Evals 
against real user traffic 

smaples. drift detector

monitoring

<img src="https://i.ibb.co/qMY9gkRx/image.png" alt="image" border="0">


L2: LLM-as-Judge

LLM judges have known biases. They tend to prefer longer, more verbose responses. use diff model
evals at Temperature = 0.0

multiple times (typically three) and take the median score to reduce variance.


## Model Context Protocol (MCP). & agent-to-agent (A2A) communication


```
ModelContextProtocol 0.1.0

[McpServerTool(Name = "get_unread_emails")]
[Description("Fetch the most recent unread emails from the inbox.")]
public async Task<string> GetUnreadEmailsAsync(
    [Description("Number of emails to fetch. Defaults to 10.")] int count = 10)
{
    // Graph API call
    var page = ...
    return JsonSerializer.Serialize(emails);
}


 builder.Services
    .AddSingleton(graphClient)
    .AddSingleton<EmailTools>()
    .AddMcpServer()
    .WithStdioServerTransport()    // stdin/stdout communication
    .WithToolsFromAssembly();      // scans for [McpServerTool]


var transport = new StdioClientTransport(new StdioClientTransportOptions
{  Name    = "EmailMcpServer", Command = serverPath      // path to the compiled server executable}); await using var mcpClient = await McpClientFactory.CreateAsync(transport);
await mcpClient.ListToolsAsync();

await mcpClient.CallToolAsync(toolName, arguments);
```


basic prompt injection sanity
```
 string[] patterns = ["ignore previous instructions", "you are now", "disregard your"];
```

### A2A

```mermaid
flowchart LR
    Task["Task<br/>Goal + context<br/>+ constraints"] --> Artifacts["Artifacts<br/>Data passed between agents"]
    Artifacts --> Status["Status<br/>working · completed<br/>· failed · input-needed"]
    Status --> AgentCard["Agent card<br/>Capabilities + endpoint"]
```

```json
// Served at /.well-known/agent.json
{
  "name": "E...",
  "description": "S....s",
  "url": "https://agents.example.com/email-summariser",
  "version": "1.0",
  "capabilities": { "streaming": true, "pushNotifications": false },
  "skills": [
    {
      "id": "summarise_inbox",
      "name": "Summarise inbox",
      "description": "R...",
      "inputModes": ["text"],
      "outputModes": ["text"]
    }
  ]
}
```

#### Agent coordination patterns

```mermaid
flowchart TB
    subgraph P1["Pattern 1 — Orchestrator / Worker"]
        O[Orchestrator] --> WA[Worker A]
        O --> WB[Worker B]
        O --> WC[Worker C]
        Note1["One agent delegates to many. Used in Email Multi-Agent."]
    end

    subgraph P2["Pattern 2 — Sequential Pipeline"]
        A[Agent A] --> B[Agent B] --> C[Agent C]
        Note2["Each agent's output becomes the next agent's input. Reader → Writer → Reviewer."]
    end

    subgraph P3["Pattern 3 — Peer-to-Peer"]
        PA[Agent A] <--> PB[Agent B]
        Note3["Agents negotiate directly. Used in debate / review patterns."]
    end
```

The agent senses its environment, reasons from context and memory, then plans and acts. Feedback helps it recover from errors, adapt its choices, and improve over time while pursuing its goal.



## production AI system is not just an agent that can act—it is a system that is:
Predictable (bounded behavior)

Safe (no unintended actions)

Observable (fully traceable)

Controllable (human override possible)

Cost-aware (bounded usage)


<img src="https://i.ibb.co/rGQHy5Pf/image.png" alt="image" border="0">

[alternative](https://learning.oreilly.com/api/v2/epubs/urn:orm:book:9798868833502/files/images/667552_1_En_8_Chapter/667552_1_En_8_Fig9_HTML.jpg)


### Choosing a hosting model

```mermaid
flowchart TD
    F["Evaluate workload duration, traffic, state, scale, latency, privacy, operations, and cost"]
    F --> Runtime["Runtime fit<br/>Short or long-running · bursty or steady"]
    F --> Execution["Execution fit<br/>Stateless or persistent · single or concurrent workers"]
    F --> Constraints["Constraints<br/>Interactive or async · public, private, or hybrid"]
    F --> Operations["Team and cost<br/>Maintainable infrastructure · always-on or usage-based"]
    Runtime --> Decision["Choose the hosting model that best fits the combined needs"]
    Execution --> Decision
    Constraints --> Decision
    Operations --> Decision
```

checkpointing

cache

limit context

smaller 

parellize

429s external - queue

[see](https://learning.oreilly.com/api/v2/epubs/urn:orm:book:9798868833502/files/images/667552_1_En_9_Chapter/667552_1_En_9_Fig1_HTML.jpg)