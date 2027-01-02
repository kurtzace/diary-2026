
Hands-On RAG for Production
Ofer Mendelevitch, Forrest Sheng Bao


<img src="https://i.ibb.co/B5ts1sWW/image.png" alt="image" border="0">

## Cicd

```mermaid
flowchart TD
    A[Source data changes --> B[Event-driven ETL]
    B --> C[Ingest documents]
    C --> D[Chunk]
    D --> E[Embed]
    E --> F[Index knowledge base]

    G[Version-controlled prompts and components<br/>embedding model · chunking logic · LLM] --> H[Reproducible releases and safe rollback]
    I[Automated RAG evaluation in CI/CD] --> J{Quality maintained?}
    J -- Yes --> K[Deploy model, prompt, or data change]
    J -- No --> L[Block deployment]
    H --> I
    F --> I

    K --> M[Observability and monitoring]
    M --> N[Trace requests across the RAG pipeline]
    M --> O[Track component performance and cost<br/>ingestion · retrieval · generation · cost per query]
    N --> P[Debug poor responses]

    subgraph Performance and scalability
        Q[Optimize databases<br/>indexing · sharding · caching]
        R[Auto-scaling inference endpoints]
        S[Provision throughput for embeddings, reranking, and generation]
        Q --> T[Improve latency and scale]
        R --> T
        S --> T
    end

    subgraph Security and governance
        U[Data-centric RBAC]
        V[Encrypt data at rest and in transit]
        W[Validate inputs<br/>mitigate prompt injection]
        X[Filter outputs<br/>redact PII and sensitive data]
        U --> Y[Protect user data and responses]
        V --> Y
        W --> Y
        X --> Y
    end

    T --> M
    U --> F
    W --> I
    X --> K
```

## snippet
```
from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_openai import OpenAIEmbeddings, ChatOpenAI
from langchain_community.vectorstores import LanceDB
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
from langchain_core.runnables import RunnablePassthrough

pdf_url = "https://www.adobe.com/be_en/active-use/pdf/Alice_in_Wonderland.pdf"
loader = PyPDFLoader(pdf_url)
pages = loader.load()

text_splitter = RecursiveCharacterTextSplitter(
    chunk_size=1000,
    chunk_overlap=200,
    length_function=len,
)
chunks = text_splitter.split_documents(pages)
embeddings = OpenAIEmbeddings(model="text-embedding-3-small")
vectorstore = LanceDB.from_documents(chunks, embeddings)
llm = ChatOpenAI(model="gpt-4o-mini", temperature=0)
retriever = vectorstore.as_retriever(search_kwargs={"k": 3})

def format_docs(docs):
    return "\n\n".join(doc.page_content for doc in docs)

prompt = ChatPromptTemplate.from_template(
    """Answer the question based only on the following context:

{context}

Question: {question}"""
)

rag_chain = (
    {"context": retriever | format_docs, "question": RunnablePassthrough()}
    | prompt
    | llm
    | StrOutputParser()
)
Query = "Describe the Mad Hatter's tea party."
answer = rag_chain.invoke(q)
print(answer)
```

## other approaches
limitations of large context sizes
- document selection
- cost
- latency
- Confidently hallucinates a non existent document citing a generic brochure
- Number of tokens	Latency
200 tokens	31 ms
5000 tokens	406 ms
10000 tokens	1833 ms

limit of fine tune
- access control
- freshness
- GPU cost
- Retrieval aware guardrails no statistical guarantee of reliability
- no scope for inverted indexes or keyword based indexing
- Dot product or in a product or scala product is not considered
- years of research of keyword search or sparse retrieval not considered
- not using search techniques like sterm frequency inverse document frequency and BM25
- May introduce overfitting regression in general competencies of LLM advertently introducing biases


## Agentic rag

Agentic RAG iteratively retrieves and refines context, calls external tools when useful, and applies reasoning or specialized subagents to solve complex queries.

```mermaid
flowchart TD
    A[User query] --> B[Agent analyzes query]
    B --> C[Decompose task and plan retrieval]
    C --> D[Retrieve from RAG knowledge base]
    C --> E[Choose external tool<br/>web search · API]
    E --> F[Gather external information]
    D --> G[Combine available context]
    F --> G
    G --> H[Validate information and assess sufficiency]
    H --> I{Enough reliable context?}
    I -- No --> J[Refine query or retrieval strategy]
    J --> C
    I -- Yes --> K[Coordinate specialized subagents if needed]
    K --> L[Generate response]
    L --> M[Return answer]
```

## injestion

<img src="https://i.ibb.co/rfqbchxQ/image.png" alt="image" border="0">

scanned images, which require techniques like optical character recognition (OCR) 

improve searchability without transforming the data representation or format, such as using inverted indices or keyword-based indexing




## query
Modern embedding models can also generate vectors representing words or phrases for matching purposes. To distinguish such vectors from dense embedding vectors -  sparse vectors.

reranking.

hybrid search

 maximum marginal relevance (MMR) reranker, which balances relevance with diversity to reduce redundancy among selected chunks,

 do not fully exploit the attention mechanism that underlies LLMs.

 PDFs exclude the coordinates from RAG ingestion, but also, the characters need to be concatenated into words or sentences based on their coordinates. 


 PostScript language, the PDF : pypdf (including PyPDF2, PyPDF3, and PyPDF4—it’s a crazy history!), PyMuPDF, and pdfminer.six Unstructured.io. OCR, such as Reducto.ai.

 DOCX and HTML files, such as python-docx for DOCX files and Beautiful Soup for HTML files,

  record the class as metadata,

  PDF files with PyMuPDF, parsing DOCX files with python-docx,

```
with pymupdf.open("sample_data/sample_data.pdf") as doc:
  for page in doc:
    text: str = page.get_text()

  # or
  text: str = page.get_text("blocks")
    for block in text:
      print(block[4], end="---\n")

  # or
  tables = page.find_tables()
    for i, table in enumerate(tables):
      print (f"Table {i+1}")
      print(table.extract(), end="\n\n")

  # or
  image_list = page.get_images()
   for img_idx, img in enumerate(image_list):
     # Extract image data
     xref = img[0]
     base_image = doc.extract_image(xref)
     image_bytes = base_image["image"]

     # Display the image directly in Jupyter notebook
     display(Image(data=image_bytes))
```


docx

```
from docx import Document
from IPython.display import display, Image

document = Document('sample_data/sample_data.docx')

# extract text 
for para in document.paragraphs:
  print(para.text)

# extract tables
for table in document.tables:
  print("\n--- Table ---")
  for row in table.rows:
    row_text = [cell.text for cell in row.cells]
    print(row_text)
```

zip
```
import zipfile

zipf = zipfile.ZipFile('sample_data/sample_data.docx')
filelist = zipf.namelist()

for fname in filelist:
  _, ext = os.path.splitext(fname)
```


gpt
```
from openai import OpenAI

client = OpenAI()

file = client.files.create(
    file=open("sample_data/sample_data.pdf", "rb"),
    purpose="user_data"
)
completion = client.chat.completions.create(
    model="gpt-5.1",
    messages=[
        {
            "role": "user",
            "content": [
                {
                    "type": "file",
                    "file": {
                        "file_id": file.id,
                    }
                },
                {
                    "type": "text",
                    "text": """Extract the text content from the file. Exclude 
                    texts from tables or images.""",
                },
            ]
        }
    ]
)

print(completion.choices[0].message.content)
```

## LLM infrastructure: GPUs, VRAM, cost, and latency

An LLM server needs GPU memory for the model weights, runtime buffers, and the KV cache (the attention state kept for prompt and generated tokens). The model must fit in VRAM, or be split across GPUs / partially placed in host RAM. More VRAM lets you serve larger models, longer contexts, or more concurrent requests. Memory bandwidth affects how quickly the GPU can move those weights and cached tokens; it is a major factor in inference speed.

| Accelerator | VRAM per GPU | Peak memory bandwidth | Practical note |
| --- | ---: | ---: | --- |
| NVIDIA H100 SXM | 80 GB HBM3 | 3.35 TB/s | Common high-end training and serving GPU. The AWS `p5.4xlarge` is a single-H100 instance with 80 GB GPU memory. |
| NVIDIA H200 SXM | 141 GB HBM3e | 4.8 TB/s | More memory and bandwidth than H100; useful for larger models, longer context, and higher concurrency. |
| AMD Instinct MI300X | 192 GB HBM3 | 5.3 TB/s | Large memory capacity for inference and training; uses AMD ROCm software. |
| AMD Instinct MI325X | 256 GB HBM3e | 6.0 TB/s | Larger capacity than MI300X, which can reduce the need to split some models across GPUs. |

These are per-GPU vendor specifications; real throughput depends on the exact board, software stack, model, precision, batch size, and workload. Sources: [NVIDIA HGX H100/H200 specifications](https://docs.nvidia.com/reference-architectures/hgx-ai-factory-h100-h200-b200/components), [AWS accelerated instance types](https://aws.amazon.com/ec2/instance-types/accelerated-computing/), and [AMD MI300 series specifications](https://rocmdocs.amd.com/en/docs-7.2.4/how-to/rocm-for-ai/inference-optimization/workload.html).

### How much model fits in VRAM?

A rough lower bound for model weights is `parameter count × bytes per parameter`. For example, 70 billion parameters at 16-bit precision need about 140 GB just for weights. That leaves no room for the KV cache or runtime, so an 80 GB H100 cannot hold that model at FP16 as a single-GPU deployment. Quantization reduces weight memory (for example, 4-bit weights are roughly one quarter the size of 16-bit weights before overhead), while multi-GPU sharding spreads weights across devices. The KV cache grows with context length and concurrent sequences, so a model that loads successfully can still run out of VRAM under load.

### Instance cost and TTFT

The `p5.4xlarge` is AWS's single-H100 P5 size. At the example rate of **$6.88/hour**, GPU instance cost is about **$0.00191/second** while it runs; hourly rates vary by region, purchase option, and availability. This is compute cost only, before storage, networking, and application costs. Compare deployments using cost per generated token or per completed request alongside latency and throughput, rather than GPU hourly price alone.

**TTFT (time to first token)** is the elapsed time from request submission until the first generated token arrives. It includes queueing and prompt processing (prefill), then the start of decoding. Long prompts, busy queues, model size, and slow prompt processing can increase TTFT. Keep TTFT distinct from **inter-token latency** (time between generated tokens) and **throughput** (tokens served per second across requests). Measure all three under realistic prompt lengths and concurrency.

> **H300 naming:** “H300” is not a model covered by the NVIDIA H100/H200 specifications linked above. Confirm the intended accelerator name before attaching capacity or pricing numbers; the comparable NVIDIA product here is H200.

```mermaid
flowchart LR
    A[Request arrives] --> B[Queue]
    B --> C[Prefill prompt<br/>uses compute and KV-cache VRAM]
    C --> D[First token returned<br/>TTFT ends]
    D --> E[Decode remaining tokens<br/>track inter-token latency]
    E --> F[Response complete]
    G[GPU VRAM] --> H[Weights + runtime + KV cache]
    H --> C
    H --> E
```


### embed models
text-embedding-3-{small, large} have a context window of 8k, as does Gemini’s second-generation embedding model, gemini-embedding-002


Alibaba’s Qwen3-Embedding-{0.6B, 4B, 8B}: 32k


pgvector caps the dimension for 32-bit, full-precision floatpoint embeddings at 2,000.

tolerate small errors. This is the idea of approximate nearest neighbor (ANN) search (Hierarchical Navigable Small World (HNSW)) [HNSW tutorial](https://oreil.ly/WctDC). HNSW algorithm is Meta/Facebook’s Facebook AI Similarity Search (FAISS) library. 



```
from sentence-transformers import SentenceTransformer
import random 
import matplotlib.pyplot as plt
model = SentenceTransformer('all-MiniLM-L6-v2')
embeddings = model.encode(sentences)
similarity_matrix = model.similarity(embeddings, embeddings)
```

### chucking strat
full stack
```
# Fixed-length chunking with overlap
chunk_size = 30
chunk_overlap = 8
step_size = chunk_size - chunk_overlap
for i in range(0, len(text), step_size):
   chunk = text[i:i+chunk_size
```


overlapping chunks - overlap

Specialized tools—commonly referred to as sentencizers or sentence segmenters—are provided by natural language processing (NLP) libraries such as spaCy, Stanza, and NLTK

```
import spacy
nlp = spacy.load("en_core_web_sm")
text = ...
doc = nlp(text)
for sent in doc.sents:
  print(sent.text)
```

recursive:  paragraphs → sentences → clauses). A representative implementation is LangChain’s RecursiveCharacterTextSplitter.

Document-structure chunking

semantic chunking

https://www.trychroma.com/research/evaluating-chunking 

Retrieval is usually evaluated on retrieval benchmarks such as BEIR and in metrics such as precision, recall, F1, nDCG (normalized discounted cumulative gain), and MRR (mean reciprocal rank)

question answering (QA) or machine reading comprehension (MRC), and in metrics like BERTScore or LLM-

lost in the middle


retriever based on these embeddings is sometimes referred to as a dense retriever.

Word2Vec3 model,introduction of the BERT (Bidirectional Encoder Representations from Transformers)  https://www.deeplearning.ai/courses/embedding-models-from-architecture-to-implementation

Massive Text Embedding Benchmark (MTEB) is an industry benchmark 

truncating the embedding vector to any dimension. This is achieved during the training process of the embedder using a technique called Matryoshka Representation Learning (MRL) 

## vector db
pgvector for PostgreSQL, sqlite-vec for SQLite, and Atlas Vector Search for MongoDB

proprietary Pinecone and open source Milvus, Weaviate, and Qdrant, support metadata filtering

Algorithms to jointly perform metadata filtering and vector search include [ACORN](https://oreil.ly/E9fxB).


table called sentence_embeddings with two columns: sentence and embedding:

```
import psycopg2
import numpy as np
conn = psycopg2.connect(
    host="YOUR_HOST", port="YOUR_PORT",  database="YOUR_DB", user="YOUR USER"
)
conn.autocommit = True
cursor = conn.cursor()
cursor.execute("CREATE EXTENSION IF NOT EXISTS vector;")
cursor.execute("""
    CREATE TABLE IF NOT EXISTS sentence_embeddings (
        sentence TEXT, embedding VECTOR(384) #dimension to be 384. This is because the embedding dimension of all-MiniLM-L6-v2 is 384
    )
    """)
cursor.execute("""
    CREATE INDEX 
    ON sentence_embeddings  USING hnsw (embedding vector_l2_ops) 
    WITH (m = 16, ef_construction = 64);
""")
# Insert sample sentences and their embeddings into the table 
"sentence_embeddings" for sentence, embedding in zip(sentences, embeddings):
    embedding_as_list: List[float] = embedding.tolist()
    cursor.execute(
        "INSERT INTO sentence_embeddings (text, embedding) "
        "VALUES (%s, %s::vector)",
        (sentence, embedding_as_list)
    )

    query_embedding = model.encode([query])[0]
    query_embedding_as_list: List[float] = query_embedding.tolist()
    cursor.execute(
            """
            SELECT text, 
                    1 - (embedding <=> %s::vector) as similarity // 1 minus because dissimilarity
            FROM sentence_embeddings
            WHERE embedding IS NOT NULL
            ORDER BY embedding <=> %s::vector
            LIMIT %s;
            """,
            (query_embedding_as_list, query_embedding_as_list, top_k)
        )
    results = cursor.fetchall()
```


## inference
improve the inference speed. For example:

-   *Quantization* speeds up the LLM throughput - from 32-bit (float32) to 16/8/4-bit (e.g., using the float16 or bfloat16 representation)

-   [FlashAttention](https://oreil.ly/AyAC3) -accelerate inference of transformer-based LLMs by making the memory usage more efficient - computing attention values.

-   Open source serving frameworks like [vLLM](https://oreil.ly/ls3gI) and [Ollama](https://oreil.ly/8Ihq2) 
-   

## LLms
 perform better if the query is placed ahead of the context

 ### prompt
 ```
 f an answer cannot be reasonably inferred from the context, please simply say 
"I don't know." If you used any assumptions to arrive at your answer, please 
clearly state what assumptions are made.


#q&a
Answer the question {query: str}, 
given the context {retrieved_results: list[str]}

#sum

You are a good summarizer. Please summarize the information about {query: str} 
from the context below:
 {retrieved_results: list[str]}. 



 <query>{query: str}</query>
<context>...</context>
 ```


 ### eval
 LLM-as-a-judge 

 natural language generation (NLG)

 Vectara’s HHEM, Galileo’s Luna is another hallucination-judging mode

 ## scale
 add horizontal scaling, rate limiting, and caching across all parts of your RAG stack to maintain low latency

 relavent top k

 efficient incremental update pipeline. 

expenses,:storage (raw data, chunked text, vector indices), compute (embedding generation, indexing processes, query-time retrieval computation, LLM inference), and API usage fees 

800 tokens/page.


"Full re-indexing of millions of documents can be prohibitively slow and expensive."

"most relevant chunks within the top-k results becomes significantly harder,"

"add horizontal scaling, rate limiting, and caching across all parts of your RAG stack to maintain low latency"

OpenAI’s embedding-large-3 model, at $0.13 per 1M tokens is 4k usd.  Assuming 4K input tokens and 1K output tokens, this comes to $3000/month overall.

In terms of infrastructure cost, we might face about $500/month for the vector database, $500/month additional for other compute infrastructure, and another $500/month for monitoring and observability, CI/CD so 5k Usd

[Harvard Law School's Caselaw Access Project](https://case.law/), with nearly 7M case law documents.

This embedding step - most computationally intensive part -generating embeddings for millions or billions of chunks - multiple GPUs

 each chunk you would have 4 bytes × 1024 = ~ 4 kb.

  source document name or URL, page number, author, creation date, section headers - metadata needs space

  forced to restart the entire multiday job - in case of corrupt doc

  Ray or Dask for distributed embedding generation, or Spark for large-scale data preparation.



  

"data processing frameworks like Apache Spark, Apache Beam, or Airbyte,"




"“incomplete processing” (stalled documents) and “dropped tasks”"




"Idempotency"




"documents/sec, chunks/sec, and CPU/GPU utilization"




"retrying failed tasks, isolating problematic documents, and triggering alerts,"




"Apache Airflow)"




"Stepwise optimizations"




"Ray or Dask for distributed embedding generation, or Spark for large-scale data preparation."




"forced to restart the entire multiday job"



"conditional pre-processing and cleaning workflow."




"Text encoding"




"Boilerplate text"




"OCR parsing"




"data processing frameworks like Apache Spark, Apache Beam, or Airbyte,"




"“incomplete processing” (stalled documents) and “dropped tasks”"




"Idempotency"




"documents/sec, chunks/sec, and CPU/GPU utilization"




"retrying failed tasks, isolating problematic documents, and triggering alerts,"


### Vector database indexing speed: keywords

- **Qdrant:** Rust, performance, efficiency, real-time updates
- **Pinecone:** managed service, performance, ease of use, load, pod configuration
- **Weaviate:** open source, scalability, flexibility, near-real-time indexing, HNSW, configuration, hardware
- **Milvus:** scalable, open source, HNSW, IVF, near-real-time indexing, index type
- **Elasticsearch / OpenSearch:** vector search, KNN, Lucene HNSW, refresh interval, indexing latency

```mermaid
flowchart LR
    A[(Document dataset<br/>Millions)] -->|Candidate generation| B[Candidate chunks<br/>Hundreds]
    B -->|Reranking| C[Selected chunks<br/>A few]
```

#### 1st stage candi gen

This stage typically employs efficient but less precise methods. It often begins by applying metadata filters to prune the search space by structured attributes (like date or department), followed by vector search, lexical search, or a combination of both (called hybrid search). The goal is high recall, i.e., finding the greatest amount of relevant chunks, even if some irrelevant ones are included.

#### 2nd stage Cross-encoder reranking summary
https://www.sbert.net/examples/cross_encoder/applications/README.html
A bi-encoder embeds the query and documents separately, so vector search can quickly find a candidate set. A cross-encoder then reads each query-document pair together and scores its relevance. It often ranks candidates more accurately, but scoring every item is slower and it produces no reusable embeddings for indexing. A common retrieval pattern is therefore: bi-encoder search for the top *k* candidates, cross-encoder scoring of each `(query, candidate)` pair, then return the highest-scoring few. Use cross-encoders for reranking a bounded candidate set, not for searching or clustering an entire large corpus. [Sentence Transformers: Cross-Encoders](https://www.sbert.net/examples/cross_encoder/applications/README.html)

cross-encoders—as they can capture subtle semantic relationships between the query and the chunks.

The most common ranking function is called BM251 (BM stands for “best matching”), which was created to improve upon the more traditional TFIDF (term frequency–inverse document frequency).


## todo
O’Reilly’s Designing Data-Intensive Applications by Martin Kleppmann


[An Analysis of Fusion Functions for Hybrid Retrieval](https://arxiv.org/pdf/2210.11934)