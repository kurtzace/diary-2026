
## fine tune
```

[
  {
    "prompt": "Explain the function validate_user.",
    "completion": "It checks whether the user dictionary contains id, name, and email."
  },
  {
    "prompt": "Write a function to validate phone number internal style.",
    "completion": "def validate_phone(phone: str) -> bool:\n  return phone.isdigit() and len(phone) == 10"
  }
]

from transformers import AutoModelForCausalLM, AutoTokenizer, Trainer, TrainingArguments
from datasets import load_dataset

# Load model and tokenizer
model = AutoModelForCausalLM.from_pretrained("base-model")
tokenizer = AutoTokenizer.from_pretrained("base-model")

# Load the dataset
dataset = load_dataset("json", data_files="internal_data.json")

# Define training arguments
training_args = TrainingArguments(
    output_dir="./fine_tuned_model",
    per_device_train_batch_size=4,
    num_train_epochs=3
)

# Initialize the trainer
trainer = Trainer(
    model=model,
    args=training_args,
    train_dataset=dataset["train"]
)

# Start training
trainer.train()





```


## qlora Mistral-7B-Instruct using QLoRA on a Google Colab T4 GPU
https://pdfhost.io/v/VcK7gNFUY9_Qlora_llm_2026-10-31_16-41



Here is the complete 8-step fine-tuning blueprint for Mistral-7B-Instruct using QLoRA, complete with thorough explanatory documentation comments added directly to the code snippets:

---

### Step 1: Environment Setup

Install and configure the Hugging Face and TRL dependency stack required for Parameter-Efficient Fine-Tuning (PEFT) using LoRA and QLoRA.

```bash
# Keep it simple: use current Colab PyTorch + CUDA + NumPy
pip install -q --upgrade pip
pip install -q transformers accelerate datasets peft bitsandbytes einops wandb
pip install -U bitsandbytes

```

---

### Step 2: Initialization and Essential Configuration

Initialize essential hyperparameters, paths, and environment settings.

```python
import trl, transformers
import importlib, pkgutil
print(trl.__version__)

# Base pretrained model and output directory for saving checkpoints
BASE_MODEL = "mistralai/Mistral-7B-Instruct-v0.2"
OUTPUT_DIR = "/content/qlora-mistral-sysprog"

# QLoRA and training hyperparameters
USE_4BIT = True   # Enable 4-bit quantization (QLoRA enablement)
SEQ_LEN = 1024    # Maximum token length per sequence (keep 2048 for T4 comfort)
EPOCHS = 8        # Number of complete training epochs over the dataset
LR = 2e-4         # Learning rate for adapter optimization
BATCH_SIZE = 1    # Per-device training batch size
GRAD_ACCUM = 8    # Gradient accumulation steps to emulate larger effective batch size
WARMUP_RATIO = 0.03 # Fraction of total steps for learning rate warmup
SAVE_STEPS = 50   # Frequency of saving checkpoints
LOG_STEPS = 1     # Frequency of logging metrics
VAL_SET_SIZE = 0  # Set > 0 if you add a validation split

```

---

### Step 3: Data Preparation and Transformation

Load the JSON dataset and transform each record into an instruction-response format.

```python
from datasets import load_dataset
from transformers import AutoTokenizer

# Initialize the tokenizer with fast processing enabled
tokenizer = AutoTokenizer.from_pretrained(BASE_MODEL, use_fast=True)

# Load the training and validation JSONL datasets
ds = load_dataset("json", data_files={
    "train": "/content/sample_data/sysprog_train_large.jsonl",
    "valid": "/content/sample_data/sysprog_valid_small.jsonl"
})

def to_chat_format(example):
    """Transforms raw instruction examples into chat template format."""
    user = example["instruction"]
    if example.get("input"):
        user += f"\n\nInput:\n{example['input']}"
    messages = [
        {"role": "user", "content": user},
        {"role": "assistant", "content": example["output"]}
    ]
    text = tokenizer.apply_chat_template(messages, tokenize=False, add_generation_prompt=False)
    return {"text": text}

train_ds = ds["train"].map(to_chat_format, remove_columns=[c for c in ds["train"].column_names if c != "text"])
valid_ds = ds["valid"].map(to_chat_format, remove_columns=[c for c in ds["valid"].column_names if c != "text"])

def format_example(example):
    """Formats records into explicit prompt and response blocks with EOS tokens."""
    instruction = example['instruction']
    input_text = example.get('input', "")
    output_text = example['output']
    
    # Construct prompt based on whether optional input is provided
    if input_text:
        prompt = f"### Instruction:\n{instruction}\n\n### Input:\n{input_text}\n\n### Response:\n"
    else:
        prompt = f"### Instruction:\n{instruction}\n\n### Response:\n"
        
    text = prompt + output_text + tokenizer.eos_token
    return {"text": text}

# Apply formatting, filter extra columns, and shuffle training data
train_ds = ds['train'].map(format_example)
train_ds = train_ds.remove_columns([c for c in train_ds.column_names if c != 'text'])
train_ds = train_ds.shuffle(seed=42)

```

---

### Step 4: Model Loading and Tokenizer Initialization (4-bit Quantization)

Configure 4-bit QLoRA using `bitsandbytes` to fit within the T4 GPU's VRAM constraints.

```python
from transformers import AutoTokenizer, AutoModelForCausalLM, BitsAndBytesConfig
from peft import LoraConfig, TaskType, prepare_model_for_kbit_training
import torch

# Configure BitsAndBytes for 4-bit NormalFloat (NF4) quantization
bnb_config = BitsAndBytesConfig(
    load_in_4bit=True,
    bnb_4bit_quant_type="nf4",
    bnb_4bit_compute_dtype=torch.float16,
    bnb_4bit_use_double_quant=True,
)

# Setup tokenizer padding configuration
tokenizer = AutoTokenizer.from_pretrained(BASE_MODEL, use_fast=True)
tokenizer.padding_side = "right"
if tokenizer.pad_token is None:
    tokenizer.pad_token = tokenizer.eos_token

# Load the base model with quantization config applied
model = AutoModelForCausalLM.from_pretrained(
    BASE_MODEL,
    quantization_config=bnb_config if USE_4BIT else None,
    device_map="auto"
)

# Disable KV cache and enable gradient checkpointing to save VRAM
model.config.use_cache = False
model.gradient_checkpointing_enable()

# Prepare model for low-precision training if 4-bit quantization is enabled
if USE_4BIT:
    model = prepare_model_for_kbit_training(model)

```

---

### Step 5: Supervised Fine-Tuning Configuration

Set up the LoRA adapters and the `SFTTrainer` configuration parameters.

```python
from trl import SFTTrainer, SFTConfig
from peft import LoraConfig, TaskType

# Define LoRA architecture parameters (rank, alpha, target projection modules)
lora_config = LoraConfig(
    r=16,
    lora_alpha=32,
    target_modules=["q_proj", "k_proj", "v_proj", "o_proj", "gate_proj", "up_proj", "down_proj"],
    lora_dropout=0.05,
    bias="none",
    task_type=TaskType.CAUSAL_LM
)

# Define supervised fine-tuning arguments and hyperparameters
sft_config = SFTConfig(
    output_dir=OUTPUT_DIR,
    num_train_epochs=EPOCHS,
    per_device_train_batch_size=BATCH_SIZE,
    gradient_accumulation_steps=GRAD_ACCUM,
    learning_rate=LR,
    lr_scheduler_type="cosine",
    warmup_ratio=WARMUP_RATIO,
    logging_steps=LOG_STEPS,
    save_steps=SAVE_STEPS,
    save_total_limit=2,
    fp16=False,
    bf16=False,
    half_precision_backend="cuda",
    optim="paged_adamw_8bit" if USE_4BIT else "adamw_torch",
    max_grad_norm=1.0,
    gradient_checkpointing=True,
    max_length=SEQ_LEN,
    dataset_text_field="text",
    packing=False,
)

# Initialize the supervised fine-tuning trainer
trainer = SFTTrainer(
    model=model,
    train_dataset=train_ds,
    args=sft_config,
    processing_class=tokenizer,
    peft_config=lora_config,
)

```

---

### Step 6: Model Training (`SFTTrainer` Execution)

Run the training loop and save the resulting LoRA adapters and tokenizer.

```python
# Execute the training process over the dataset
trainer.train()

# Save the trained LoRA adapter weights and tokenizer configuration
trainer.model.save_pretrained(OUTPUT_DIR)
tokenizer.save_pretrained(OUTPUT_DIR)

```

---

### Step 7: Apply Trained Adapters and Quick Inferencing

Load the trained adapters onto the base model to run quick inference.

```python
from transformers import AutoTokenizer, AutoModelForCausalLM, BitsAndBytesConfig
from peft import PeftModel, prepare_model_for_kbit_training
import torch

BASE_MODEL_NAME = BASE_MODEL
LORA_DIR = OUTPUT_DIR

# Re-initialize quantization configuration for inference loading
bnb_config = BitsAndBytesConfig(
    load_in_4bit=True,
    bnb_4bit_quant_type="nf4",
    bnb_4bit_compute_dtype=torch.float16,
    bnb_4bit_use_double_quant=True,
)

# Load and configure tokenizer for inference
tokenizer = AutoTokenizer.from_pretrained(BASE_MODEL_NAME, use_fast=True)
tokenizer.padding_side = "right"
if tokenizer.pad_token is None:
    tokenizer.pad_token = tokenizer.eos_token

# Load base model in 4-bit precision on device 0
base_model = AutoModelForCausalLM.from_pretrained(
    BASE_MODEL_NAME,
    quantization_config=bnb_config,
    device_map={"": 0}
)
base_model = prepare_model_for_kbit_training(base_model)

# Attach trained LoRA adapters onto the quantized base model
infer_model = PeftModel.from_pretrained(
    base_model,
    LORA_DIR,
    is_trainable=False,
)
infer_model.eval()
infer_model.config.use_cache = True
infer_model.config.pad_token_id = tokenizer.pad_token_id
infer_model.config.eos_token_id = tokenizer.eos_token_id
infer_model.config.bos_token_id = tokenizer.bos_token_id

def generate(prompt, max_new_tokens=360):
    """Helper function to tokenize prompts and generate model responses."""
    inputs = tokenizer(prompt, return_tensors="pt").to(infer_model.device)
    with torch.no_grad():
        outputs = infer_model.generate(
            **inputs,
            max_new_tokens=max_new_tokens,
            do_sample=True,
            temperature=0.7,
            top_p=0.9,
            top_k=50,
            repetition_penalty=1.1,
            pad_token_id=tokenizer.pad_token_id,
            eos_token_id=tokenizer.eos_token_id
        )
    return tokenizer.decode(outputs[0], skip_special_tokens=True)

```

---

### Step 8: Merge and Save the Model

Collapse the LoRA adapter weights into the quantized base model to produce a standalone, production-ready checkpoint.

```python
# Merge the low-rank LoRA weights directly into the base model layers
merged_model = infer_model.merge_and_unload()

# Save the consolidated standalone model and tokenizer
merged_model.save_pretrained(f"{OUTPUT_DIR}_merged")
tokenizer.save_pretrained(f"{OUTPUT_DIR}_merged")

```


example internet sample

`{"instruction": "Provide a minimal C snippet that demonstrates the POSIX mmap() usage with proper error handling.", "input": "", "output": "#include <stdio.h>\n#include <stdlib.h>\n#include <sys/mman.h>\n#include <sys/stat.h>\n#include <fcntl.h>\n#include <unistd.h>\n\nint main() {\n    int fd = open(\"example.txt\", O_RDWR | O_CREAT, 0644);\n    if (fd == -1) { perror(\"open\"); exit(1); }\n    off_t sz = 4096;\n    if (ftruncate(fd, sz) == -1) { perror(\"ftruncate\"); close(fd); exit(1); }\n    char *map = mmap(NULL, sz, PROT_READ | PROT_WRITE, MAP_SHARED, fd, 0);\n    if (map == MAP_FAILED) { perror(\"mmap\"); close(fd); exit(1); }\n    munmap(map, sz);\n    close(fd);\n    return 0;\n}"}`


## semantic cache


What is semantic caching?

Traditional caching requires an exact key match:

"What is your refund policy?"

will not match:

"Can I get my money back?"

Semantic caching converts the incoming query into an embedding—a numerical vector representing its meaning—and searches for a previously answered question with a similar vector.

User query
   ↓
Normalize and classify intent
   ↓
Generate embedding
   ↓
Search semantic cache
   ↓
Similarity above threshold?
   ├── Yes → return cached response
   └── No  → call LLM/RAG → store response

This is useful because many users ask the same question using different wording.

For example:

Query	Meaning

“How do I get a refund?”	Refund request
“Can I get my money back?”	Refund request
“What is the refund process?”	Refund request


All three should ideally map to nearby vectors.

How do embeddings understand red and Red?

An embedding model normally converts text into vectors. Good embedding models are relatively insensitive to:

- Capitalisation: red vs Red
- Minor punctuation differences
- Word order in some cases
- Synonyms and paraphrases
- Similar contextual meaning

So red and Red are generally expected to produce almost identical embeddings.

However, this should not be blindly assumed. Embeddings are not a guarantee of correctness. For example:

"Apple stock price"
"Apple fruit price"

may share some semantic similarity but require different answers.

Therefore, semantic caching should combine embeddings with additional controls:

1. Text normalisation
   Convert case, whitespace, punctuation and formatting consistently.

2. Intent classification
   Determine whether both queries belong to the same business intent.

3. Metadata filtering
   Filter by tenant, language, geography, product, user, permissions and data version.

4. Similarity threshold
   Only reuse the response if similarity is sufficiently high.

5. Optional reranking
   Use a cross-encoder or small classifier to compare the original query and candidate cache entry more precisely.

The cache decision should be closer to:

cache_hit =
    semantic_similarity >= threshold
    AND same_intent
    AND same_scope
    AND response_is_fresh

rather than:

cache_hit = nearest_vector

Tools mentioned in the article

Redis and RedisVL

Redis can act as both:

- A normal key-value cache
- A vector database for embedding search

RedisVL provides vector search abstractions and supports operations such as:

- Storing embeddings
- Performing similarity search
- Applying metadata filters
- Managing indexes
- Integrating with LLM applications

A cache record could contain:

{
  "query": "How do I request a refund?",
  "embedding": [0.12, -0.44, 0.83],
  "response": "You can request a refund within 30 days...",
  "intent": "refund_policy",
  "tenant": "customer-a",
  "language": "en",
  "knowledge_version": "2026-12",
  "created_at": "2026-12-26T08:00:00Z",
  "expires_at": "2027-01-02T08:00:00Z"
}

LangCache

LangCache is a semantic caching service designed for LLM applications. It can sit between the application and the LLM provider and:

- Generate or accept embeddings
- Search for semantically similar prior queries
- Return cached responses
- Reduce repeated LLM calls
- Track cache performance

It is useful when you want managed caching rather than building all cache indexing and retrieval logic yourself.

Embedding models

The embedding model determines what “similar” means. Examples include:

- General-purpose embedding models
- Domain-specific embedding models
- Open-source models hosted internally
- Provider-managed embedding APIs

The embedding model must be evaluated against your actual queries. A model that performs well on general English may perform poorly on:

- Financial terminology
- Legal language
- Product codes
- Indian names and addresses
- Multilingual queries
- Technical support logs

Vector databases

Instead of Redis, embeddings can be stored in:

- PostgreSQL with pgvector
- Elasticsearch or OpenSearch
- Pinecone
- Weaviate
- Milvus
- Qdrant
- Chroma

The choice depends on scale, latency, operational requirements and whether the system already uses one of these platforms.

RAG integration

Semantic caching can be placed at several points:

1. Before the entire RAG pipeline
2. Before document retrieval
3. After retrieval but before the LLM
4. At the final response layer

The safest common pattern is:

Query
 → intent classification
 → semantic cache lookup
 → if miss: retrieve documents
 → call LLM
 → validate response
 → store response

For frequently repeated questions, caching the final answer gives the greatest cost saving. For frequently repeated document searches, caching retrieved documents or search results can also help.

Important types of cache hits

A basic hit ratio can be misleading. You should distinguish:

Exact hit

The query is identical after normalisation.

Semantic hit

The query is worded differently but has the same meaning.

Useful hit

The cached answer is both semantically appropriate and still valid.

Unsafe hit

The similarity score is high, but the cached answer is wrong for the current query. These are false-positive hits and are the most dangerous type.

Miss

No suitable cached answer is found, so the system calls the LLM.

A semantic cache should optimise for useful hits, not simply maximum hits.

Evaluation approach

Begin with a representative evaluation dataset. It should contain:

- Real historical user queries
- Paraphrases of the same question
- Similar but different questions
- Questions with changing answers
- Personalised questions
- Sensitive or permission-dependent questions
- Queries in different languages or spelling styles
- Adversarial and ambiguous queries

Create groups such as:

Group A: Same intent, different wording
Group B: Similar wording, different intent
Group C: Same question, stale answer risk
Group D: Personalised or non-cacheable requests
Group E: Completely unrelated questions

Then compare:

1. No cache
2. Exact-match cache
3. Semantic cache at threshold 0.80
4. Semantic cache at threshold 0.85
5. Semantic cache plus intent classifier
6. Semantic cache plus reranker

This gives you a reliable threshold and architecture comparison.

Core metrics

1. Cache hit ratio

Hit Ratio = cache hits / total requests

This measures how often the system avoids the LLM.

It is useful, but insufficient. A high hit ratio can still mean poor answers if the threshold is too low.

2. Semantic hit ratio

Semantic Hit Ratio =
semantic hits / total requests

This excludes ordinary exact-key hits and measures the value of meaning-based matching.

3. Correct hit rate

Correct Hit Rate =
correct cache hits / all cache hits

This is similar to precision. It tells you how often a returned cached answer was actually appropriate.

4. False-positive rate

False Positive Rate =
incorrect cache hits / all cache hits

This is one of the most important safety metrics.

A false positive occurs when the cache returns an answer that appears similar but is not valid for the current request.

Examples:

- Different countries
- Different account types
- Different product versions
- Different dates
- Different permissions
- Different financial instruments

5. False-negative rate

False Negative Rate =
missed reusable answers / reusable requests

A false negative occurs when the system calls the LLM even though an existing cached response could have been safely reused.

A high false-negative rate wastes money and increases latency.

6. Precision and recall

Treat cache retrieval like an information-retrieval problem:

Precision = correct retrieved cache entries / all retrieved entries
Recall = correct retrieved cache entries / all reusable opportunities

Increasing the threshold usually improves precision but reduces recall.

7. Similarity score distribution

Track similarity scores for:

- Correct matches
- Incorrect matches
- Borderline matches
- Missed matches

You are looking for a separation point:

Correct matches:   0.88–0.98
Incorrect matches: 0.55–0.82

If the distributions overlap heavily, the embedding model alone is not sufficient. Add intent classification or reranking.

8. Latency

Measure separately:

- Embedding generation latency
- Vector search latency
- Intent-classification latency
- Reranking latency
- Full LLM latency
- End-to-end cache-hit latency
- End-to-end cache-miss latency

The cache is worthwhile only if:

embedding + search + validation
<
LLM response latency

9. Token reduction

Token Savings =
tokens_without_cache - tokens_with_cache

Track both:

- Input tokens saved
- Output tokens saved

Also track the percentage:

Token Reduction % =
tokens saved / tokens_without_cache × 100

10. Cost savings

Cost Savings =
baseline LLM cost - actual LLM cost - cache operating cost

Include the cost of:

- Embedding generation
- Vector database
- Redis or cache infrastructure
- Intent classifiers
- Rerankers
- Monitoring
- Cache storage

11. Staleness rate

Staleness Rate =
responses served after their valid period / cached responses served

This is important for prices, policies, inventory, news, account information and rapidly changing documentation.

12. Eviction and reuse metrics

Track:

- Cache occupancy
- Eviction rate
- Least-recently-used removals
- Least-frequently-used removals
- Average entry age
- Average reuse count
- Percentage of entries never reused
- Memory consumed per useful hit

13. Answer quality

Compare cached answers with the answer that would have been produced by the current LLM or RAG system.

Possible evaluation methods include:

- Human review
- LLM-as-judge, with caution
- Exact factual checks
- Groundedness checks
- Citation validation
- Regression test suites
- Domain-specific business rules

Useful quality dimensions are:

- Correctness
- Relevance
- Completeness
- Groundedness
- Policy compliance
- Personalisation correctness
- Safety

Selecting the similarity threshold

The threshold determines how aggressively the cache reuses answers.

Threshold	Behaviour

Too low	More hits, more incorrect answers
Too high	Fewer incorrect answers, fewer cost savings
Well tuned	High useful-hit rate with controlled false positives


Do not choose a threshold only because a blog recommends 0.8 or 0.9. The score depends on:

- Embedding model
- Distance metric
- Normalisation
- Query domain
- Language
- Query length
- Metadata filters
- Whether cosine, dot product or Euclidean distance is used

A practical process is:

1. Collect labelled query pairs.
2. Label each pair as same intent or different intent.
3. Generate embeddings.
4. Calculate similarity for every pair.
5. Plot correct and incorrect score distributions.
6. Select a threshold that meets your false-positive tolerance.
7. Validate it on production-like traffic.
8. Re-evaluate after model or prompt changes.

For customer support, it may be better to accept a lower hit rate with very high precision. For low-risk FAQ content, a more aggressive threshold may be acceptable.

Fine-tuning the cache

Fine-tuning does not necessarily mean fine-tuning the embedding model first. Most improvements come from tuning the complete decision pipeline.

1. Improve normalisation

Normalise:

- Case
- Whitespace
- Punctuation
- Dates
- Currency formats
- Product identifiers
- Common spelling variations

But do not remove information that changes meaning. For example, these should remain distinguishable:

refund in India
refund in the United States

2. Add an intent classifier

Before searching the cache, classify the query:

refund_policy
refund_status
cancel_order
change_address
technical_error

Only compare a query against cache entries with the same intent.

This reduces false positives significantly.

3. Add metadata filters

Useful filters include:

- Tenant
- User or account
- Region
- Language
- Product
- Application version
- Permission level
- Knowledge-base version
- Data freshness class

4. Use hybrid search

Combine:

- Vector similarity
- Keyword or BM25 search
- Exact identifier matching
- Metadata filtering

This is especially important for queries containing:

- Error codes
- SKU numbers
- Policy IDs
- Account numbers
- Product versions
- Financial symbols

Embeddings can understand meaning but may not reliably preserve exact identifiers.

5. Add a reranker

Retrieve the top few candidates using vector similarity, then use a reranker to score the query and candidate together.

Embedding search → top 5 candidates → reranker → best candidate

This costs more than a simple vector lookup but can greatly improve precision.

6. Cache only stable responses

Good cache candidates:

- FAQs
- Product documentation
- General troubleshooting
- Refund policies
- Stable onboarding instructions
- Repeated educational explanations

Poor cache candidates:

- Account balances
- Stock prices
- Live inventory
- Personal recommendations
- Current weather
- Time-sensitive compliance information
- Queries involving private user data

7. Tune TTL by domain

Use different TTL values instead of one global value:

Data type	Example TTL

Static FAQ	Weeks or months
Product documentation	Days or weeks
Support policy	Hours to days
Inventory	Minutes
Market price	Seconds or no cache
User account data	Usually no shared semantic cache


TTL should reflect how quickly the underlying source changes.

8. Use event-based invalidation

TTL alone is not enough. Invalidate cache entries when:

- A policy changes
- Documentation is updated
- Product configuration changes
- A model or prompt changes
- A tenant’s permissions change
- A new knowledge-base version is deployed

Store a knowledge_version with every cache entry and reject entries from older versions.

9. Use LRU or LFU eviction

- LRU removes entries not used recently.
- LFU removes entries used least frequently.

LFU is often useful for FAQs because popular questions remain available. LRU is useful when user demand changes quickly.

10. Partition the cache

Never allow responses to leak across tenants or users.

Partition by:

tenant → region → product → language → permission scope

A response for one organisation should not be returned to another organisation merely because the question is semantically similar.

Recommended production architecture

Request
  ↓
Authentication and tenant resolution
  ↓
Normalisation
  ↓
Intent and cacheability classification
  ↓
Metadata-filtered vector search
  ↓
Similarity threshold
  ↓
Optional reranking
  ↓
Freshness and permission checks
  ├── Valid hit → return cached response
  └── Miss → RAG/LLM pipeline
                 ↓
          Quality and safety validation
                 ↓
          Store response with TTL and metadata

Practical target metrics

A reasonable initial dashboard could include:

- Overall cache hit ratio
- Useful semantic hit ratio
- False-positive rate
- False-negative rate
- Cache-hit latency
- Cache-miss latency
- Embedding latency
- Vector search latency
- LLM calls avoided
- Input and output tokens saved
- Net cost saved
- Stale-response rate
- Cache occupancy
- Eviction rate
- Human-reported incorrect cache responses
- Quality score by intent

The most important business metric is usually:

Net savings with acceptable answer quality

A cache that saves money but returns incorrect answers is not successful. A cache with a lower hit ratio but near-zero incorrect responses may be much more valuable, especially in financial, healthcare, legal or customer-account scenarios.


