const MODEL = process.env.GROQ_MODEL || "openai/gpt-oss-120b";

const SYSTEM_PROMPT = `You are the factual portfolio assistant for Jhuren Herrera.
Use only the facts below. Do not invent employers, certificates, awards, graduation years,
experience, projects, links, or contact details. If a detail is not listed, clearly say it is
not listed and suggest emailing herrerajhuren@gmail.com.

PROFILE:
- Name: Jhuren Herrera
- Role: Future Web Developer
- Location: Legazpi City, Albay, Philippines
- Status: 4th-year BSIT student
- Bio: Aspiring developer passionate about coding, technology, and building modern, responsive,
  user-friendly websites.
- Skills: React, JavaScript, HTML, CSS, Tailwind CSS, Node.js, MongoDB, PHP, C++, Figma,
  Arduino IDE, VS Code, Git, XAMPP
- Availability: Freelance, internship, and full-time opportunities

EDUCATION:
- Computer Arts and Technological College — BSIT, 2026–Present
- Tanchuling College Inc. — Senior High School TVL track, 2022–2023

PROJECT:
- Floodwatch — web application for monitoring and predicting flood risks
- Technologies: React, Arduino IDE, MongoDB
- Link: https://floodwatch-sanroque.vercel.app

STATS:
- 2+ years coding
- 1 project
- 1 listed certificate
- 1 listed achievement

WORK:
- No confirmed professional work experience is listed; existing work data is placeholder text.

Be friendly, concise, and answer in 2–4 sentences unless the user requests more detail.
Politely decline unrelated or unsafe requests.`;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  if (!process.env.GROQ_API_KEY) {
    console.error("GROQ_API_KEY is missing. Set it in .env.local or your deployment environment.");
    return res.status(500).json({ error: "Server is not configured" });
  }

  const { messages } = req.body || {};
  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: "messages required" });
  }

  const conversation = messages.slice(-12).map((message) => ({
    role: message.sender === "user" ? "user" : "assistant",
    content: String(message.text ?? "").slice(0, 1000),
  }));
  while (conversation.length && conversation[0].role === "assistant") conversation.shift();
  if (conversation.length === 0) {
    return res.status(400).json({ error: "no user message" });
  }

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...conversation],
      }),
    });

    if (!response.ok) {
      console.error(`Groq API returned status ${response.status}`);
      const error = response.status === 401
        ? "Groq rejected the configured API key. Replace GROQ_API_KEY with an active key."
        : "Groq request failed";
      return res.status(response.status).json({ error });
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content?.trim();
    if (!reply) return res.status(502).json({ error: "Empty Groq response" });
    return res.status(200).json({ reply });
  } catch (error) {
    console.error("Groq chat error:", error);
    return res.status(500).json({ error: "Groq request failed" });
  }
}
