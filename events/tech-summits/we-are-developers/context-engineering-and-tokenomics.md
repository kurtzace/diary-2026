# Lessons Learned After 6.7T Events Through PostgreSQL Queues

**Speaker:** Mihir Gandhi (Backend Engineer, RudderStack)  
**Session:** WeAreDevelopers Conference India 2026 â€” Track: Data & Databases (Stage 2)  
**Related Agenda Talk:** [1439] Lessons learned after 6.7T events through PostgreSQL queues | 16:10â€“16:40  
**Research & Resource Links:**
- [RudderStack Technical Blog: Scaling PostgreSQL Queues](https://rudderstack.com/blog/scaling-postgres-queues) *(From Session Slide)*
- [RudderStack Open-Source Server Repository](https://github.com/rudderlabs/rudder-server)
- [Mihir Gandhi's LinkedIn Profile](https://linkedin.com/in/mihirgandhi28)
- [PostgreSQL Documentation on MVCC & Concurrency Control](https://www.postgresql.org/docs/current/mvcc.html)
- [PostgreSQL Indexing: B-Trees and Loose Index Scans](https://wiki.postgresql.org/wiki/Loose_indexscan)
- [PostgreSQL Autovacuum Tuning Guide](https://www.postgresql.org/docs/current/routine-vacuuming.html)

---

## 1. Overview: The Kafka Default vs. The PostgreSQL Queue Reality

When high-throughput event streaming requirements arise, engineering teams reflexively deploy Apache Kafka, Apache Pulsar, or AWS Kinesis. However, dedicated distributed streaming clusters introduce massive architectural complexity: ZooKeeper/KRaft quorum management, partition rebalancing storms, complex schema registries, and operational silos.

At RudderStack, the team processed over **6.7 Trillion events** through a queue architecture built directly on top of **PostgreSQL**. This talk provided deep, hard-won production lessons on how to scale relational databases to extreme streaming queue workloads without table bloat, write amplification meltdowns, or lock contention.

![ diagram 1](diagrams_rendered/context-engineering-and-tokenomics_diagram_1.png)

---

## 2. On-the-Ground Notes & Insights (From Handwritten Notes & Slides)

*Directly captured from Mihir Gandhi's talk (Stage 2, slide photo p. 29, handwritten notes p. 45):*

### 1. Indexing Is Everything (`EXPLAIN ANALYZE`)
- **B-Tree & Composite Indexes:**
  - Essential index structure: `INDEX ON queue_table (status, job_id, id)`.
  - Running raw queries without verifying query plans using `EXPLAIN (ANALYZE, BUFFERS)` is the number one cause of queue stalls.
- **The Loose Index Scan (Skip Scan) Pattern:**
  - Standard B-Tree scans read through thousands of duplicate keys when finding available jobs across statuses.
  - **The Solution:** Use recursive Common Table Expressions (CTE) to perform a *Loose Index Scan* (skip scan) that jumps directly across distinct entries:
    ```sql
    WITH RECURSIVE loose_scan AS (
        (SELECT MIN(job_id) AS job_id FROM queue_table WHERE status = 'pending')
        UNION ALL
        SELECT (
            SELECT MIN(q.job_id)
            FROM queue_table q
            WHERE q.job_id > ls.job_id AND q.status = 'pending'
        )
        FROM loose_scan ls
        WHERE ls.job_id IS NOT NULL
    )
    SELECT * FROM loose_scan WHERE job_id IS NOT NULL;
    ```

### 2. Defeating the "Retry Storm"
- When downstream destinations fail, failed events build up inside the active queue table, destroying sequential index access.
- **Mitigation:**
  - Aggressively delete or archive older failed entries into secondary cold storage tables.
  - Prevent failed tasks from constantly re-entering the primary indexing hot path.
  - Run continuous targeted `VACUUM ANALYZE` on queue tables.

### 3. Compaction & Overhead Minimization
- **Bulk Insert via `COPY`:**
  - Standard multi-row `INSERT INTO ...` statements incur massive per-row transaction parsing overhead.
  - Use bulk `COPY` protocol streams to write events into PostgreSQL in high-throughput chunks.
- **Cache Empty Answers:**
  - When queues are empty, polling workers execute repeated `SELECT` queries that hammer database buffers.
  - Implement negative caching: cache "queue empty" responses in memory for brief intervals (e.g., 50msâ€“200ms) to relieve database pressure.
- **Payload Format Optimization:**
  - Transfer clean structured strings/binary rather than hex strings or escaped bytearrays. Hex string conversion doubles memory consumption and wire transfer size.

### 4. Dual WAL Writes & Write Amplification
- **The Problem:**
  - Every update/insert in PostgreSQL writes to both the **Write-Ahead Log (WAL)** and the underlying table heap pages.
  - High update frequency triggers severe write amplification and checkpoint spikes.
- **Postgres Tuning for Queues:**
  - Tune `autovacuum_naptime`: reduce from default **1 minute down to 20 seconds** (or lower) so dead tuples left by consumed queue messages are cleaned before table bloating occurs.
  - Adjust `checkpoint_completion_target = 0.9` and tune `max_wal_size` to smooth out I/O spikes during high ingestion.

---

## 3. PostgreSQL Queuing Patterns: Best Practices vs. Anti-Patterns

| Architecture Component | Anti-Pattern (Collapses at Scale) | Production Pattern (6.7T Scale) |
| :--- | :--- | :--- |
| **Row Locking** | `SELECT ... FOR UPDATE` (causes severe worker lock contention) | `SELECT ... FOR UPDATE SKIP LOCKED` (lock-free concurrency) |
| **Table Layout** | Monolithic unpartitioned table with millions of completed rows | Ephemeral hot queue tables partitioned by time; instant partition drop |
| **Index Traversal** | Sequential table scan filtering by `status = 'ready'` | Composite B-Tree + Recursive CTE Loose Index Scan |
| **Dead Tuple Cleanup** | Default system autovacuum (runs too late, table bloats 10x) | Aggressive autovacuum (`naptime = 20s`, low `vacuum_cost_limit`) |
| **Event Ingestion** | Thousands of single-row `INSERT` statements | Batched streams using the PostgreSQL native `COPY` protocol |

---

## 4. Key Takeaways

1. **You might not need Kafka:** For teams already running PostgreSQL, proper index design and concurrency primitives can comfortably handle billions of queue messages.
2. **Master `FOR UPDATE SKIP LOCKED` and Loose Scans:** Skip locked rows to eliminate consumer contention, and use recursive CTEs to skip repeated index keys.
3. **Tune autovacuum aggressively:** Queues create dead tuples at an unprecedented rate; lowering `autovacuum_naptime` to 20 seconds is mandatory to prevent runaway bloat.
4. **Isolate retry data:** Keep failed messages out of the hot queue to avoid retry storms that degrade the entire database cluster.



