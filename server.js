require("dotenv").config();
const express = require("express");
const path = require("path");

const app = express();
app.use(express.json({ limit: "20mb" }));
app.use(express.static(path.join(__dirname, "public")));

const API_BASE = (process.env.OPENAI_BASE_URL || "https://api.openai.com/v1").replace(/\/$/, "");
const API_KEY = process.env.OPENAI_API_KEY;

async function openAI(pathname, body) {
  if (!API_KEY) {
    const err = new Error("Missing OPENAI_API_KEY. Add it to your .env file and restart the server.");
    err.status = 400;
    throw err;
  }
  const response = await fetch(`${API_BASE}${pathname}`, {
    method: "POST",
    headers: { "Authorization": `Bearer ${API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const err = new Error(data?.error?.message || `AI provider returned ${response.status}`);
    err.status = response.status;
    throw err;
  }
  return data;
}

app.post("/api/chat", async (req, res) => {
  try {
    const { messages = [], model = "gpt-4.1-mini" } = req.body || {};
    const input = messages.map(m => ({
      role: m.role === "assistant" ? "assistant" : "user",
      content: String(m.content || "")
    }));
    const data = await openAI("/responses", {
      model,
      instructions: "You are Nova, a capable, clear, creative AI assistant. Help with writing, reasoning, learning, and programming. For code, provide complete runnable examples where appropriate. Be honest about uncertainty and capabilities.",
      input
    });
    const output = (data.output || [])
      .filter(item => item.type === "message")
      .flatMap(item => item.content || [])
      .filter(part => part.type === "output_text")
      .map(part => part.text)
      .join("\n");
    res.json({ text: output || "I couldn't produce a text response." });
  } catch (e) {
    res.status(e.status || 500).json({ error: e.message });
  }
});

app.post("/api/image", async (req, res) => {
  try {
    const { prompt, size = "1024x1024" } = req.body || {};
    if (!prompt?.trim()) return res.status(400).json({ error: "Enter an image description first." });
    const data = await openAI("/images/generations", {
      model: "gpt-image-1",
      prompt,
      size,
      n: 1
    });
    const item = data.data?.[0];
    if (item?.b64_json) return res.json({ image: `data:image/png;base64,${item.b64_json}` });
    if (item?.url) return res.json({ image: item.url });
    res.status(502).json({ error: "The image provider returned no image." });
  } catch (e) {
    res.status(e.status || 500).json({ error: e.message });
  }
});

app.listen(process.env.PORT || 3000, () => {
  console.log(`NovaChat is running at http://localhost:${process.env.PORT || 3000}`);
});
