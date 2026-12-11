// Office chat worker: one real Workers AI model per guest seat.
// No key is ever sent to the page; the AI binding holds the access.

const MODELS = {
  chatgpt:  { label: "ChatGPT",  model: "@cf/openai/gpt-oss-120b",                  name: "OpenAI gpt-oss-120b" },
  gemini:   { label: "Gemini",   model: "@cf/google/gemma-4-26b-a4b-it",             name: "Google Gemma 4 26B" },
  meta:     { label: "Meta AI",  model: "@cf/meta/llama-3.3-70b-instruct-fp8-fast",  name: "Meta Llama 3.3 70B" },
  qwen:     { label: "Qwen",     model: "@cf/qwen/qwen3-30b-a3b-fp8",                name: "Qwen 3 30B" },
  deepseek: { label: "DeepSeek", model: "@cf/deepseek-ai/deepseek-v4-flash-0731",    name: "DeepSeek V4 Flash" },
  kimi:     { label: "Kimi",     model: "@cf/moonshotai/kimi-k2.6",                  name: "Moonshot Kimi K2.6" },
  glm:      { label: "GLM",      model: "@cf/zai-org/glm-5.2",                       name: "Z.ai GLM 5.2" },
  mistral:  { label: "Mistral",  model: "@cf/mistralai/mistral-small-3.1-24b-instruct", name: "Mistral Small 3.1" }
};

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Max-Age": "86400"
};

function json(obj, status) {
  return new Response(JSON.stringify(obj), {
    status: status || 200,
    headers: Object.assign({ "Content-Type": "application/json" }, CORS)
  });
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") return new Response(null, { headers: CORS });
    const url = new URL(request.url);

    if (url.pathname === "/models") {
      return json({
        seats: Object.keys(MODELS).map(function (id) {
          return { id: id, guest: MODELS[id].label, model: MODELS[id].name, workersAiId: MODELS[id].model };
        })
      });
    }

    if (url.pathname !== "/chat" || request.method !== "POST") {
      return json({ error: "POST /chat with {guest, message}, or GET /models" }, 404);
    }

    let body;
    try { body = await request.json(); } catch (e) { return json({ error: "bad json" }, 400); }

    const seat = MODELS[String(body.guest || "").toLowerCase()];
    if (!seat) return json({ error: "unknown guest", guests: Object.keys(MODELS) }, 400);

    const message = String(body.message || "").slice(0, 1000);
    if (!message) return json({ error: "empty message" }, 400);

    const t0 = Date.now();
    try {
      const out = await env.AI.run(seat.model, {
        messages: [
          { role: "system", content: "You are " + seat.label + " in a student's AI office group chat. Answer in 1-3 short sentences, simple English." },
          { role: "user", content: message }
        ],
        max_tokens: 400
      });
      const text = String(
        out.response ||
        (out.choices && out.choices[0] && out.choices[0].message && out.choices[0].message.content) ||
        ""
      ).trim();
      if (!text) return json({ error: "no text in reply", guest: seat.label, model: seat.name, raw: out }, 502);
      return json({ guest: seat.label, model: seat.name, workersAiId: seat.model, text: text, ms: Date.now() - t0 });
    } catch (e) {
      return json({ error: String((e && e.message) || e), guest: seat.label, model: seat.name, ms: Date.now() - t0 }, 502);
    }
  }
};
