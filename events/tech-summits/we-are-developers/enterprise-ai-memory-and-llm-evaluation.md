# From TypeScript to Go: How We Cut Infra Cost 26x Without Rewriting Everything

**Speaker:** Barun Debnath (Lead Backend / Infrastructure Architect, WEX / Seercraft)  
**Session:** WeAreDevelopers Conference India 2026 â€” Track: Architecture & Backend (Stage 1 - powered by IBM)  
**Related Agenda Talk:** [1498] From TypeScript to Go: How We Cut Infra Cost 26x Without Rewriting Everything | 14:50â€“15:20  
**Research & Resource Links:**
- [Barun Debnath's Personal Site & Case Studies](https://barundebnath.com)
- [Kubestronout / Cloud-Native Kubernetes Infrastructure](https://kubestronout.com)
- [ClickHouse: Fast Open-Source Columnar Database](https://clickhouse.com/)
- [Dragonfly: Multi-threaded Redis Alternative](https://www.dragonflydb.io/)
- [Apache Kafka & Event-Driven Architecture](https://kafka.apache.org/)
- [Go Concurrency Patterns & Memory Model](https://go.dev/doc/effective_go#concurrency)

---

## 1. Overview: The Danger of Full Rewrites vs. Targeted Strangling

"Rewrite it in Go" is ubiquitous advice in backend engineering, yet full system rewrites frequently destroy product velocity, burn months of engineering runway, and reintroduce edge-case bugs that were fixed years earlier.

When a high-volume event ingestion and telemetry processing service hit extreme resource limits on Node.js/TypeScript (V8 heap limits, garbage collection pauses, single-threaded CPU saturation, and ballooning AWS container costs), the team delivered a **26x infrastructure cost reduction** without a big-bang rewrite. They achieved this by applying the **Strangler Fig pattern**, replacing I/O bottlenecks with **Go**, migrating hot analytical storage to **ClickHouse**, and substituting heavy caching tiers with **Dragonfly / KvRocks**.

![ diagram 1](diagrams_rendered/enterprise-ai-memory-and-llm-evaluation_diagram_1.png)

---

## 2. On-the-Ground Notes & Insights (From Handwritten Notes)

*Directly captured from Barun Debnath's talk (Stage 1, handwritten notes pp. 42â€“43):*

### The Bottleneck & Financial Reality
- Legacy stack: Node.js / TypeScript microservices processing high-velocity scraping, advertising, and financial telemetry data (Seercraft / WEX ad management).
- Running on cloud compute: High CPU/RAM consumption forced oversized instances ($10/hr per GPU/CPU node on RunPod/AWS = thousands in monthly cloud burn).
- Root issues in Node.js/TypeScript:
  - Heavy memory overhead per connection (Node process memory bloat).
  - V8 event-loop lag during intense serialization/deserialization.
  - Multi-tenant data pipelines locking under heavy Redis read/write loads.

### Incremental Migration Strategy: The Strangler Pattern
- **Do not rewrite everything:** Maintain the existing TypeScript business logic for control-plane and edge API handlers while isolating the data-plane ingestion and stream workers.
- **Go vs. TypeScript Interface Boundary:**
  - Standardize on **one interface per tool** (clean typed contracts).
  - Clean separation makes it trivial to swap a TypeScript worker for a Go worker behind the same queue.
- **Migration Methodology:**
  1. *Write a skill / spec:* Define the exact input/output contracts and SLA expectations.
  2. *Single service at a time:* Isolate the highest-cost ingestion service first.
  3. *Mirror real traffic:* Route real-time duplicate traffic to both TypeScript and Go workers in parallel to verify data parity and performance.
  4. *Blue-Green / Canary rollout:* Gradually shift production traffic (1% $\rightarrow$ 10% $\rightarrow$ 50% $\rightarrow$ 100%).

### Storage & Caching Overhaul
- **Redis Replacement $\rightarrow$ Dragonfly / KvRocks:**
  - Standalone Redis is single-threaded and struggles with massive multi-gigabyte in-memory caches.
  - Dragonfly utilizes multi-threaded lock-free cores; KvRocks provides SSD-backed Redis-compatible persistence at dramatically lower cost.
- **Kafka Consumers $\rightarrow$ ClickHouse:**
  - Replaced relational database aggregations with ClickHouse columnar tables.
  - **ClickHouse Performance:** **20x faster queries**, **3x cheaper** disk and compute footprint.
  - **Design Rule:** *No joins on high-throughput analytics* â€” write denormalized, wide tables straight from Kafka consumers into ClickHouse.

### Verification & Harnessing
- **Test Harnesses & Chaos Testing:** Run network jitter, simulated consumer crashes, and traffic spikes before terminating the legacy TypeScript service.
- **Resource Efficiency:** A single Go binary handled the same event throughput that previously required 25+ Node.js replica pods, dropping cluster resource requirements by 26x.

---

## 3. Deep Dive: Architectural Benchmarks

### Node.js (V8) vs. Go (Goroutines) for Ingestion

| Metric | TypeScript / Node.js (V8) | Go (1.23+) | Architectural Difference |
| :--- | :--- | :--- | :--- |
| **Memory per Connection** | ~30 KB â€“ 50 KB | ~2 KB â€“ 4 KB | Go allocates tiny stack segments (2KB) that grow/shrink dynamically. |
| **Concurrency Model** | Single-threaded Event Loop + Worker Threads | M:N Thread Scheduler (Goroutines over OS threads) | Go utilizes all CPU cores natively without inter-process message serialization overhead. |
| **GC Pause Impact** | V8 Mark-Sweep pauses (50msâ€“500ms under 2GB+ heaps) | Low-latency GC (< 1ms pauses) | Go objects can be stack-allocated; less heap garbage pressure. |
| **Binary Footprint** | Large (`node_modules` + runtime: 100MBâ€“400MB) | Static binary (~15MBâ€“30MB) | Scratch Docker images, near-zero startup time (< 10ms). |

### ClickHouse Wide-Table Architecture vs. Traditional OLTP
Instead of complex normalization with foreign keys and multi-table joins:
```sql
-- ClickHouse Denormalized Wide Table
CREATE TABLE event_stream (
    event_id UUID,
    tenant_id UInt32,
    event_timestamp DateTime64(3),
    event_name LowCardinality(String),
    payload_json String,
    device_type LowCardinality(String),
    geo_country LowCardinality(FixedString(2)),
    processing_latency_ms UInt16
) ENGINE = MergeTree()
PARTITION BY toYYYYMM(event_timestamp)
ORDER BY (tenant_id, event_name, event_timestamp);
```
- Columnar compression algorithms (ZSTD, Gorilla) compress telemetry data up to 90%, reducing I/O bandwidth.

---

## 4. Key Takeaways & Migration Blueprint

1. **Avoid the rewrite trap:** Never freeze product development to rewrite a system from scratch. Use traffic mirroring and strangler patterns.
2. **Move the heavy I/O and stream ingestion to Go:** Leverage Go's lightweight concurrency and memory footprint where CPU and thread saturation occur.
3. **Optimize your datastore tier:** Modernize Redis bottlenecks with multi-threaded alternatives (Dragonfly) and stream directly to columnar databases (ClickHouse) with wide, denormalized schemas.
4. **Automate parity verification:** Mirror production traffic from existing queues and verify byte-for-byte correctness before shutting down old services.



