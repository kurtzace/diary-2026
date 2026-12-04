# Build a Zero-Cost AI Agent in Your Browser

**Speakers:**
- **Nishant Kumar Thakur** â€” Senior Computer Scientist, Adobe ([GitHub: @nkthakur48](https://github.com/nkthakur48))
- **Aishwarya Mathuria** â€” Computer Scientist 2, Adobe

**Session:** WeAreDevelopers Conference India 2026 â€” Track: AI Agents (Room 8 Workshop)  
**Related Agenda Talk:** [1422] Build a Zero-Cost AI Agent in Your Browser | 10:00â€“12:00  
**Workshop Repository & Demo:**
- [GitHub: duck-norris (Zero-Cost Browser Agent)](https://github.com/nkthakur48/duck-norris)
- [WebGPU Hardware Report & Feature Verification](https://webgpureport.org/)
- [WebLLM / MLC-LLM Browser Inference Engine](https://webllm.mlc.ai/)
- [Google Chrome Built-in AI & Prompt API (Gemini Nano)](https://developer.chrome.com/docs/ai/built-in)
- [Hugging Face Transformers.js](https://huggingface.co/docs/transformers.js)

---

## 1. Overview: Breaking the API Key & Credit Card Wall

Almost every commercial AI tutorial begins with high friction: sign up for a cloud provider account, supply a corporate credit card, generate proprietary API keys, set up billing budgets, and deploy server infrastructure. For individual developers, hobbyists, and students, this barrier halts experimentation before it starts.

This hands-on workshop demonstrates how to construct a **fully autonomous, local AI agent operating 100% inside the client browser** at **zero financial cost (\$0.00)**. By coupling **WebGPU-accelerated local SLMs** (such as Gemma-2B / Llama-3-8B 4-bit quantized models via WebLLM) with client-side audio streaming, DOM automation tools, and browser storage, you achieve complete data privacy and near-instant responsiveness with zero backend server dependencies.

![ diagram 1](diagrams_rendered/zero-cost-ai-agent_diagram_1.png)

---

## 2. On-the-Ground Notes & Workshop Architecture

*Captured directly from the live coding workshop by Nishant Thakur & Aishwarya Mathuria (Room 8, `zero-cost-ai-agent.md` notes):*

### Anatomy of the Zero-Cost Browser Agent
A complete, autonomous agent inside the browser consists of seven modular components:
1. **Model:** Local quantized model running over WebGPU (e.g., Gemma-2B, SmolLM2, Llama-3.2-1B/3B, 4-bit quantized via MLC).
2. **Voice (Input & Output):**
   - *Input:* Browser Web Speech API (`webkitSpeechRecognition`) or client-side Whisper WebAssembly.
   - *Output:* Streaming text output paired with HTML5 `window.speechSynthesis` or ElevenLabs client-cached audio.
3. **System Prompt:** Pre-seeded personality and operational constraints loaded into in-memory context.
4. **Memory:** Long-term user preferences and conversational summaries persisted locally in `IndexedDB` or `localStorage`.
5. **Character UI:** Interactive DOM canvas or animated SVG (e.g. "Duck Norris") that reacts visually to voice and reasoning state.
6. **Hands (Client Tools):** Browser-native execution tools:
   - Web Fetch (CORS-friendly APIs)
   - DOM inspection and manipulation
   - Client-side data plotting (Canvas / Chart.js)
   - Local calculators and regex parsers
7. **Home (Zero-Cost Hosting):** Static single-page application hosted free of charge on **GitHub Pages** or Cloudflare Pages.

### Hardware Verification & Browser GPU Setup
Before deploying client-side LLM inference, verify hardware WebGPU compatibility:
- Navigate to `chrome://gpu/` in Google Chrome to ensure hardware acceleration is active.
- Visit [https://webgpureport.org/](https://webgpureport.org/) and verify that:
  - `Is fallback adapter` is **false**.
  - `Max buffer size` and `Max compute workgroup invocations` meet WebLLM requirements (minimum 2GB dedicated VRAM recommended for 2B models).
- **Evolution of Browser Graphics APIs:**
  $$\text{WebGL (Legacy 3D graphics)} \longrightarrow \text{WebGPU (Modern compute shaders over Vulkan, Metal, DX12)}$$

### Local Development Setup
Run a zero-config local HTTP server with cross-origin isolation headers (required for `SharedArrayBuffer` support in WebAssembly):
```bash
# Using VS Code Live Server extension or npm http-server
npx http-server ./duck-norris -p 8080 --cors
```

---

## 3. Implementation Code: Initializing WebLLM in the Browser

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Duck Norris - Zero-Cost In-Browser Agent</title>
  <script type="module">
    import * as webllm from "https://esm.run/@mlc-ai/web-llm";

    // 1. Select a lightweight 4-bit quantized model
    const selectedModel = "gemma-2-2b-it-q4f16_1-MLC";
    
    const initProgressCallback = (report) => {
      document.getElementById("status").innerText = report.text;
    };

    // 2. Initialize WebGPU LLM Engine
    const engine = await webllm.CreateMLCEngine(selectedModel, {
      initProgressCallback: initProgressCallback
    });

    // 3. Define Client-Side Tool
    const clientTools = [
      {
        type: "function",
        function: {
          name: "get_current_time",
          description: "Get current system time from the client machine",
          parameters: { type: "object", properties: {} }
        }
      }
    ];

    // 4. Run Agent Turn with Tool Calling
    async function askAgent(userQuery) {
      const messages = [
        { role: "system", content: "You are Duck Norris, a witty, zero-cost AI agent living entirely in the user's browser." },
        { role: "user", content: userQuery }
      ];

      const reply = await engine.chat.completions.create({
        messages,
        tools: clientTools
      });

      console.log("Agent Response:", reply.choices[0].message);
      document.getElementById("output").innerText = reply.choices[0].message.content || "Executing tool...";
    }

    window.askAgent = askAgent;
  </script>
</head>
<body>
  <h1>Duck Norris: Zero-Cost Browser Agent</h1>
  <div id="status">Loading model into WebGPU...</div>
  <textarea id="prompt" placeholder="Ask Duck Norris anything..."></textarea>
  <button onclick="askAgent(document.getElementById('prompt').value)">Send</button>
  <div id="output"></div>
</body>
</html>
```

---

## 4. Strengths & Limitations of In-Browser Agents

| Dimension | In-Browser WebGPU Agents | Server-Hosted Frontier LLMs |
| :--- | :--- | :--- |
| **Direct Cost** | **\$0.00** (Zero API tokens, zero backend compute) | \$0.50 â€“ \$15.00+ per million tokens |
| **Privacy & Security** | **Complete local privacy** (user prompts never leave device) | Prompts transit public networks to third-party cloud |
| **Cold Start Latency** | First visit downloads model weights (500MBâ€“1.8GB cached in IndexedDB) | Instant API response (< 1s) |
| **Inference Speed** | 15â€“40 tokens/sec on modern M-series or discrete GPUs | 60â€“120+ tokens/sec on cloud H100 clusters |
| **Model Capability** | 1B â€“ 8B parameters (excellent for narrow tasks and tools) | 70B â€“ 400B+ parameters (frontier reasoning) |

---

## 5. Summary & Actionable Takeaways

1. **Deploy without API keys:** Build client-side workflows that utilize WebLLM, Chrome Built-in AI, and WebGPU to deliver free AI experiences to end-users.
2. **Cache model weights permanently:** Utilize browser `CacheStorage` and `IndexedDB` so the model download occurs only once per user.
3. **Use the browser as the operating environment:** Equip your browser agent with DOM querying, Canvas rendering, and client storage tools to turn the browser into an interactive playground.



