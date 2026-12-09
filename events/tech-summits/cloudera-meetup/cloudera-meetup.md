[Event Link: Open Lakehouse & AI, Bangalore (Nov 28, 2026)](https://www.meetup.com/futureofdata-bangalore/events/317087004/?eventOrigin=your_events) | [Luma Registration](https://luma.com/puppyg-rz8o)

# Future of Data Bangalore: Open Lakehouse & AI (Cloudera Meetup)
9 Minutes (9 Slides)

## Slide 1: Title Slide
**Instadoodle Prompt:** "Modern tech conference title card with clean dark-navy and electric-blue gradient background, subtle data lakehouse and AI neural network node illustrations, logos/icons representing Apache Iceberg, Apache Doris, Apache Ozone, and Graph databases, bold white typography reading 'OPEN LAKEHOUSE & AI: FUTURE OF DATA BANGALORE'"

**Script (30 seconds):**
"Welcome to Future of Data Bangalore—hosted by Cloudera alongside VeloDB, OLake, and PuppyGraph. On November 28, 2026, data engineers and architects gathered in Koramangala to answer one big question: how do we build open lakehouses that actually work for AI agents in production? Here are the key takeaways, architecture patterns, and hard-earned lessons from all seven sessions."

---

## Slide 2: Keynote — Apache Doris as the Lakehouse Serving Engine (VeloDB)
**Instadoodle Prompt:** "Clean technical architecture diagram showing BI tools, Applications, and AI Agents sending SQL queries into an Apache Doris cluster (Frontend Coordinator tier with FE metadata cache and Nereids optimizer, plus Backend BE 1, BE 2, BE 3 vectorized MPP workers) reading Parquet and ORC files directly from Iceberg, Hudi, Paimon, and Delta Lake on S3, HDFS, and GCS"

**Script (65 seconds):**
"Matt Yi, Co-Founder and Tech VP at VeloDB, kicked off the keynote on using Apache Doris as a real-time lakehouse serving engine. Normally, querying a lakehouse directly means extra S3 reads just to fetch Parquet footers and column metadata—making simple queries wait around 500 milliseconds. Doris solves this with a Master-Worker architecture: Frontend nodes (FE) cache Iceberg metadata, snapshots, and parsed manifests in memory, while Backend nodes (BE) run vectorized MPP execution with local file and page caches. Paired with the Nereids cost-based optimizer and Async Materialized Views, Doris delivers 3 to 6 times faster queries than Trino—powering petabyte-scale workloads at JD.com, Ctyun, and NetEase."

![Apache Doris Lakehouse Serving Engine](diagrams/01_doris_lakehouse.png)

---

## Slide 3: Apache Ozone — Powering the Open Lakehouse (Cloudera)
**Instadoodle Prompt:** "Split-layer storage architecture diagram: top Namespace layer with Ozone Manager (OM) handling 10+ billion files, Kerberos AuthN, and Apache Ranger AuthZ; bottom Storage & IO layer with Storage Container Manager (SCM) managing ~5GB containers and high-density 2PB JBOD DataNodes, plus S3 Gateway and OFS (Ozone Native FS) feeding Apache Iceberg, Spark, Trino, and Impala"

**Script (65 seconds):**
"Next, Cloudera's Rakesh Radhakrishnan, Ashish Kumar, and Sreeja Sahithi dove into Apache Ozone—an on-premise, S3-compatible object store built for petabyte-scale lakehouses, positioning itself as a strong alternative to MinIO. Ozone separates Namespace management in the Ozone Manager (OM)—which scales to over 10 billion files with Kerberos authentication and Apache Ranger authorization—from Block management in the Storage Container Manager (SCM). DataNodes pack blocks into ~5 GB logical containers on high-density JBODs with Erasure Coding. For Iceberg workloads, Ozone supports atomic conditional writes, temporary STS credentials, and both S3 Gateway and native OFS access—giving Spark, Trino, and Flink fast, consistent metadata and Parquet I/O."

![Apache Ozone Internals](diagrams/02_apache_ozone.png)

---

## Slide 4: Your AI Agents Don't Need an Always-On Data Warehouse (OLake)
**Instadoodle Prompt:** "Flowchart starting with an LLM asking 'Why did our revenue drop by 20% last month?' branching into 5 parallel SQL sub-queries, feeding into lightweight DuckDB running inside AWS Lambda over Apache Iceberg tables on S3, contrasted against an expensive, 96%-idle always-on data warehouse"

**Script (70 seconds):**
"Badal Prasad Singh and Vikash Choudhary from OLake tackled a huge AI-era problem: 'One Question, Many Queries.' A single natural-language question to an AI agent triggers multiple iterative SQL queries, yet traditional warehouses sit idle 96% of the time. Their rule of thumb: never let an LLM query raw Parquet directly—let it query Apache Iceberg. By pairing Iceberg's metadata-driven pruning and ACID snapshots with embedded DuckDB running inside AWS Lambda, you get serverless, on-demand analytics without an always-on cluster. To keep Iceberg fast under heavy CDC writes, OLake Fusion automates tiered compaction—converting equality deletes to position deletes and running positional rewrites on a schedule."

![OLake DuckDB on Lambda Architecture](diagrams/03_olake_duckdb_lambda.png)

---

## Slide 5: From Thousands of Tables to an Ontology Graph (PuppyGraph)
**Instadoodle Prompt:** "Zero-ETL graph architecture illustration: thousands of relational tables in Apache Iceberg connected directly to PuppyGraph's Ontology Layer, which discovers entities, relationships, and semantics, allowing an AI agent to run get_ontology(), run_sql(), and run_cypher() for multi-hop graph traversals without data movement"

**Script (60 seconds):**
"Karthic Rao from PuppyGraph showed why traditional Text-to-SQL breaks down when AI agents must traverse relationships across thousands of enterprise tables. PuppyGraph is a real-time, zero-ETL graph query engine: you write your knowledge once and query Iceberg data in place as a graph—no data migration or second copy required. An Ontology Layer and Discovery Agent automatically map entities, relationships, and hidden semantics into a graph schema. Using vectorized, parallel Node and Edge operators, AI agents can call `get_ontology()`, `run_sql()`, and `run_cypher()` to execute recursive multi-hop traversals in sub-second latency."

![PuppyGraph Zero-ETL Ontology Graph](diagrams/04_puppygraph_ontology.png)

---

## Slide 6: Lightning Talk 1 — Right SQL, Wrong Answer (Agami)
**Instadoodle Prompt:** "Clean software engineering diagram showing a Semantic Model treated like a living codebase with version control, human sign-off gates, progressive disclosure (list_ds, select_org), Golden Dataset evaluations, and full audit logging of SQL, refusals, and model outputs"

**Script (55 seconds):**
"In the first lightning talk, Ashwin Ramachandran from Agami (`agami-core`) shared lessons from running AI analytics across 23 customers and ~130 TB of messy enterprise warehouses. The biggest trap? Generating syntactically valid SQL that returns the wrong business answer. His playbook: treat your semantic model like living code, not a one-off config file. Don't dump all tables into the prompt at once—use progressive disclosure. Never assume when a question is unclear: ask, enforce human sign-off, log every evaluation and refusal, and verify against a Golden Dataset."

![Agami Semantic Model Governance](diagrams/06_agami_semantic_model.png)

---

## Slide 7: Lightning Talk 2 — Fleet-Wide Spark Observability (Akamai)
**Instadoodle Prompt:** "Medallion observability pipeline diagram: Bronze (Spark Event Logs in ADLS + Spark History Server REST API with DataFlint plugin) -> Python Summarizer CronJob (every 10 min) -> Silver (Postgres run/job/stage/executor/failure tables) -> Gold (findings & rollups) feeding Grafana dashboards, Fleet Console, and fleet-mcp AI tooling"

**Script (55 seconds):**
"Raghavendra Ganesh demonstrated how to achieve zero-touch, fleet-wide observability for Spark 3.5 on Kubernetes. When running hundreds of jobs, the standard Spark UI only shows one run at a time. Their solution uses a Python CronJob every 10 minutes to pull Spark event logs and History Server REST API data—enhanced with the open-source DataFlint plugin—into a Postgres medallion store: Bronze for raw logs, Silver for runs, stages, and failures, and Gold for actionable rollups. This powers 9 Grafana dashboards, a Fleet Console, and `fleet-mcp` AI tooling to catch skew, spill, and over-provisioned cores automatically."

![Fleet-Wide Spark Observability](diagrams/05_spark_observability.png)

---

## Slide 8: Lightning Talk 3 — Engineering Iceberg for Production (Razorpay)
**Instadoodle Prompt:** "High-scale data engineering illustration showing 2,200 Iceberg tables and 250 TB of data, highlighting hidden partitioning, bucket(merchant_id), bloom filtering, nightly compaction turning 18MB small delete files into GBs, and Apache XTable translating Iceberg metadata to Delta"

**Script (55 seconds):**
"Utkarsh Koppikar shared hard-won lessons from running Apache Iceberg at Razorpay scale: 2,200 tables, 250 TB, and 500 million events. Unlike Delta's single `created_date` partition, Iceberg lets you choose each table's layout—using hidden partitioning, `bucket(merchant_id)`, sort ordering, and bloom filtering on IDs to slash scans and speed up merges. Key operational tips: run nightly maintenance to compact small delete files from 18 MB into gigabyte-sized files, and watch out when using Apache XTable to bridge Iceberg and Delta metadata—especially around Delta deletion vectors."

---

## Slide 9: Bonus Notes — NLP Relation Extraction & Knowledge Graphs
**Instadoodle Prompt:** "AI/NLP pipeline infographic comparing four modern relation extraction models: GLiNER & GLiREL (zero-shot span & pairwise encoders), REBEL (BART seq2seq triplet generator), and ReLiK (Retriever-Reader powered by DeBERTa-v3), feeding structured (subject, relation, object) triplets into a Knowledge Graph"

**Script (50 seconds):**
"Finally, from our meetup notebook's podcast notes on building knowledge graphs from unstructured text: four modern Information Extraction models stand out. GLiNER handles zero-shot Named Entity Recognition, while GLiREL pairs with it for zero-shot Relation Extraction. REBEL uses a BART sequence-to-sequence model to generate `(subject, relation, object)` triplets end-to-end. And ReLiK—powered by a DeBERTa-v3 Reader—uses a Retriever-Reader architecture to perform Entity Linking and `Relation Extraction up to 40 times faster than traditional pipelines."

---

## Appendix: QR Code Links & Resources

### Decoded QR Codes & Event Links
- **Cloudera Careers (QR from Slide):** https://q.me-qr.com/7tl32tmg
- **Meetup Organizers / CFP Speakers (QRs from Slide):**
  - Samriddhi Bhatnagar: https://www.linkedin.com/in/samriddhibhatnagar?fromQR=1
  - Parth Goswami: https://www.linkedin.com/in/parth-goswami?fromQR=1
- **OLake Community & Repos (from Slide & Meetup):**
  - Slack: https://olake.io/slack
  - Docs: https://olake.io/docs
  - OLake Go (GitHub): https://github.com/datazip-inc/olake
  - OLake Fusion (GitHub): https://github.com/datazip-inc/olake-fusion
  - Lakehouse Build Workshop (Sat, Dec 5): https://luma.com/olake-s4bn
- **VeloDB / Apache Doris:**
  - Docs: https://doris.apache.org/
  - GitHub: https://github.com/apache/doris
  - VeloDB Cloud: https://www.velodb.io/get-started
- **PuppyGraph:**
  - Website: https://www.puppygraph.com/
  - Free Developer Edition: https://www.puppygraph.com/download-confirmation
- **Agami (Open Source Semantic Layer):**
  - GitHub: https://github.com/AgamiAI/agami-core

### Key Terms Researched
- **DataFlint:** Open-source Spark UI/History Server plugin that detects data skew, GC pressure, disk spill, and redundant shuffles locally without sending logs to external SaaS.
- **OLake Fusion:** Automated Iceberg table maintenance tool with Lite, Medium, and Full tiers that converts equality deletes to position deletes and performs positional rewrites.
- **Apache XTable:** Cross-table metadata translator (Iceberg ↔ Delta ↔ Hudi). Note: XTable does not natively translate Delta Deletion Vectors into Iceberg delete files without a `REORG ... PURGE`.
- **GLiNER / GLiREL / REBEL / ReLiK / DeBERTa:** Modern NLP models for zero-shot NER, Relation Extraction, and fast Entity Linking (ReLiK uses DeBERTa-v3 as its Reader).


-----


**Data drives stories, not just numbers—previous weekend I lived it at the Cloudera Meetup!**  

https://youtu.be/L2cMneBxclc

The “Open Lakehouse & AI” meetup brought together engineers, architects, and open‑source contributors to unpack the latest on Apache Ozone, OLake + DuckDB, PuppyGraph, VeloDB/Doris, and Spark observability.  

**Key takeaways:**  
- Apache Ozone is shaping the storage layer for modern Iceberg lakehouses.  
- OLake + DuckDB on Lambda shows a lightweight path for AI‑native analytics.  
- PuppyGraph’s ontology graph turns thousands of tables into a queryable graph without ETL.  
- DataFlint turns Spark History Server logs into actionable performance insights.  

These sessions reinforced my view that building data platforms is as much about practical tooling as about vision—every new component must solve a real operational pain point.  

#DataEngineering #Lakehouse #OpenSource #Spark #AI #TechCommunity