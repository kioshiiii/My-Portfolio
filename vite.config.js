import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

const SYSTEM_PROMPT = `You are the factual portfolio assistant for Jhuren Herrera.
Use only factual portfolio information: Future Web Developer based in Legazpi City, Albay;
4th-year BSIT student; skills in React, JavaScript, HTML, CSS, Tailwind CSS, Node.js,
MongoDB, PHP, C++, Figma, Arduino IDE, VS Code, Git, and XAMPP; open to freelance,
internships and full-time work. Education: BSIT at Computer Arts and Technological College
(2026-Present), TVL at Tanchuling College Inc. (2022-2023). Featured project: Floodwatch,
which monitors and predicts flood risks using React, Arduino IDE and MongoDB.
Email: herrerajhuren@gmail.com. Do not invent facts. Be concise and friendly.`;

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  const chatApiPlugin = {
    name: "local-chat-api",
    configureServer(server) {
      server.middlewares.use("/api/chat", (req, res, next) => {
        if (req.method !== "POST") {
          res.statusCode = 405;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ error: "Method not allowed" }));
          return;
        }

        let body = "";
        req.on("data", (chunk) => {
          body += chunk;
          if (body.length > 100000) req.destroy();
        });

        req.on("end", async () => {
          try {
            const apiKey = env.GROQ_API_KEY;
            if (!apiKey) {
              res.statusCode = 500;
              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify({ error: "GROQ_API_KEY is missing" }));
              return;
            }

            const payload = JSON.parse(body || "{}");
            if (!Array.isArray(payload.messages) || payload.messages.length === 0) {
              res.statusCode = 400;
              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify({ error: "messages required" }));
              return;
            }

            const conversation = payload.messages.slice(-12).map((message) => ({
              role: message.sender === "user" ? "user" : "assistant",
              content: String(message.text ?? "").slice(0, 1000),
            }));

            while (conversation.length && conversation[0].role === "assistant") {
              conversation.shift();
            }
            if (conversation.length === 0) {
              res.statusCode = 400;
              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify({ error: "no user message" }));
              return;
            }

            const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
              method: "POST",
              headers: {
                Authorization: `Bearer ${apiKey}`,
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                model: env.GROQ_MODEL || "openai/gpt-oss-120b",
                messages: [{ role: "system", content: SYSTEM_PROMPT }, ...conversation],
              }),
            });

            if (!response.ok) {
              console.error(`Groq API returned status ${response.status}`);
              const error = response.status === 401
                ? "Groq rejected the configured API key. Replace GROQ_API_KEY with an active key."
                : "Groq request failed";
              res.statusCode = response.status;
              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify({ error }));
              return;
            }

            const data = await response.json();
            const reply = data.choices?.[0]?.message?.content?.trim();
            if (!reply) {
              res.statusCode = 502;
              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify({ error: "Empty Groq response" }));
              return;
            }

            res.statusCode = 200;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ reply }));
          } catch (error) {
            console.error("Groq chat error:", error);
            res.statusCode = 500;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ error: "Groq request failed" }));
          }
        });
      });
    },
  };

  return {
    plugins: [react(), chatApiPlugin],
  };
});
