# Designing Resumable Websockets

**Speaker:** Prakhar Goel (Lead Architect / Systems Engineer, Adalat AI)  
**Session:** WeAreDevelopers Conference India 2026 â€” Track: Architecture & Backend (Stage 4)  
**Related Agenda Talk:** [1495] Designing Resumable Websockets | 15:30â€“16:00  
**Research & Resource Links:**
- [Prakhar Goel's Conference Presentation & Demos](https://prakhar-goel-wwd.vercel.app) *(Decoded from Session Slide QR)*
- [Adalat AI Platform](https://adalat.ai)
- [RFC 6455: The WebSocket Protocol](https://datatracker.ietf.org/doc/html/rfc6455)
- [Gorilla WebSocket (Go implementation)](https://github.com/gorilla/websocket)
- [LaunchDarkly Streaming & Resilient Edge Connections](https://launchdarkly.com)
- [Aip.io & Distributed Real-Time Telemetry](https://aip.io)

---

## 1. Overview: The Real Problem with WebSockets

Reconnecting a dropped WebSocket connection is trivial: the client catches an `onclose` or `onerror` event and attempts an exponential backoff reconnect. 

**Recovering the data stream without losing, duplicating, or reordering packets is the real engineering challenge.**

In real-time production systems (such as Adalat AI's live courtroom audio transcription and streaming analysis), transient cellular drops, Wi-Fi handoffs, and TCP buffer stalls frequently interrupt connections. If audio chunks or text tokens are lost or replayed out of sequence, the downstream transcription engine desynchronizes or corrupts the transcript.

![ diagram 1](diagrams_rendered/designing-resumable-websockets_diagram_1.png)

---

## 2. On-the-Ground Notes & Insights (From Handwritten Notes & Slides)

*Directly captured from Prakhar Goel's talk (Stage 4, slide QR code p. 28, handwritten notes pp. 43â€“44):*

### Under the Hood: `ws.send()` Is Not Asynchronous Delivery
- A common misconception: Developers assume calling `ws.send(data)` guarantees immediate delivery over the wire.
- **The Reality:** `send()` simply enqueues the payload into the client's internal user-space/kernel buffer.
- The underlying TCP socket layer may or may not transmit those packets before the physical network drops.
- A sudden disconnect means messages queued in the buffer evaporate without the application layer ever knowing.

### Session Persistence Across Disconnections
- **Session Identification:**
  - Every connection must establish a persistent `session_id` and idempotent `request_id`.
  - When the TCP socket drops, **the session does not die**. The server retains the session state in a distributed cache (e.g., Redis) with an expiration grace period.
- **Sequence Number Negotiation on Reconnect:**
  - Both client and server maintain monotonically increasing sequence numbers (`current_seq_num`).
  - Upon reconnection, the client sends a query parameter:
    ```
    wss://stream.adalat.ai/v1/stream?session_id=sess_9874&seq_number=42
    ```
  - The server inspects its received buffer and responds:
    ```
    READY 38 srv_alf2
    ```
  - **Resolution:** The server received up to sequence 38. The client immediately replays sequence 39, 40, 41, and 42 from its local replay buffer, and normal streaming resumes seamlessly.

### Detecting "Zombie" and Slow Links: Heartbeats vs. Chunk ACKs
- Standard ping/pong heartbeats only confirm that the remote TCP endpoint is alive; **they cannot detect degraded links where throughput drops below streaming ingest speed**.
- **The Solution:** Dual-layer health detection:
  1. **Heartbeat Cadence:** Ping sent every 1s or 2s (reconnect if timeout exceeds 5s).
  2. **Chunk ACKs (Hash of Message):**
     - Client tracks the cryptographic hash of each message sent.
     - Server sends a `chunk_ack(hash)`.
     - Client tracks the round-trip latency ($\Delta\text{latency}$) in a rolling window. If latency diverges or buffer builds up, the client classifies the link as degraded and throttles or switches bitrate.

### Buffer Bounds & Flood Prevention
- **Bounded Buffers:** 
  - Never allow unbounded memory growth: e.g., buffer 500 sent messages, 700 replayed messages. If exceeded, trigger a hard resync.
- **Sampled ACKs to Prevent ACK Storms:**
  - Do NOT send an ACK for every single message on high-frequency streams (floods downstream networks).
  - Use **sampled ACKs**: ACK **1 in 10 chunks** or use cumulative range ACKs (`ACK 30-40`).
- **Real-Time Latency Budget:**
  - For audio streams: 1 second of audio chunk = 100ms real-time latency target.

### Streaming Transport Comparison
- **HTTP Long-Polling / REST:** Unsuitable; high per-request overhead and lack of duplex streaming.
- **HTTP Streaming (SSE / Chunked Transfer):** Great for server-to-client one-way broadcasts, but poor for client upload streams.
- **gRPC (HTTP/2 Multiplexing):** Excellent for server-to-server RPCs, but trickier across public web clients and browser firewalls.
- **WebSockets:** Optimal for bi-directional, low-latency, full-duplex client-to-server data pipelines when wrapped in a resumable protocol layer.

---

## 3. Resumable WebSocket Protocol Specification

### Client Handshake Frame
```json
{
  "type": "RESUME_SESSION",
  "session_id": "c7a8b9e1-4567-4890-a123-abcdef012345",
  "last_received_seq": 104,
  "client_send_seq": 112,
  "auth_token": "Bearer eyJhbGciOi..."
}
```

### Server Sync Response
```json
{
  "type": "SESSION_RESUMED",
  "status": "READY",
  "server_received_seq": 108,
  "server_send_seq": 104,
  "replay_from_seq": 109,
  "server_node_id": "srv_fra_04"
}
```

---

## 4. Key Implementation Takeaways

1. **Decouple socket lifecycle from session lifecycle:** A severed WebSocket connection is merely a temporary socket failure, not an end of session.
2. **Implement dual sequence numbering:** Track client-to-server and server-to-client sequence numbers independently.
3. **Use bounded local replay ring buffers:** Store recently sent frames in memory so the client can replay dropped frames without refetching from source.
4. **Sample your ACKs:** High-throughput streaming requires sampled or cumulative ACKs to prevent bandwidth waste and acknowledgment storms.



