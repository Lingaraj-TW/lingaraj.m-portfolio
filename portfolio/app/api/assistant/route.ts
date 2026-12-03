import { NextResponse } from "next/server";

import {
  PRESET_QUESTIONS,
  answerPortfolioQuestion,
  buildPortfolioKnowledgeText,
  inferActionAndFollowUps,
} from "@/lib/assistant/portfolio-knowledge";

type ChatTurn = {
  role: "user" | "assistant";
  content: string;
};

type RequestBody = {
  messages?: { role?: string; content?: string }[];
};

const MAX_TURNS = 16;
const MAX_LEN = 800;

const GEMINI_MODELS = ["gemini-2.5-flash", "gemini-2.0-flash"] as const;

function parseMessages(body: RequestBody): ChatTurn[] {
  if (!Array.isArray(body.messages)) return [];
  const out: ChatTurn[] = [];
  for (const item of body.messages.slice(-MAX_TURNS)) {
    if (item.role !== "user" && item.role !== "assistant") continue;
    const text = typeof item.content === "string" ? item.content.trim() : "";
    if (!text || text.length > MAX_LEN) continue;
    out.push({ role: item.role, content: text });
  }
  return out;
}

async function queryGemini(turns: ChatTurn[]): Promise<string | null> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;

  const contents = turns
    .filter((t, idx) => !(idx === 0 && t.role === "assistant"))
    .map((t) => ({
      role: t.role === "assistant" ? "model" : "user",
      parts: [{ text: t.content }],
    }));

  if (contents.length === 0) return null;

  const systemInstruction = {
    parts: [
      {
        text: `You are the portfolio AI assistant for Linga Raj M (Senior Technical Writer | AI Documentation).
Answer visitors' questions accurately and concisely (2–4 sentences or short bullets) in simple English using ONLY the facts below. Do not invent employers, metrics, dates, or skills not listed.

${buildPortfolioKnowledgeText()}`,
      },
    ],
  };

  for (const model of GEMINI_MODELS) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ systemInstruction, contents }),
        signal: AbortSignal.timeout(12000),
      });
      if (!res.ok) continue;
      const data = (await res.json()) as {
        candidates?: { content?: { parts?: { text?: string }[] } }[];
      };
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
      if (text) return text;
    } catch {
      /* fall back to next model or local portfolio responder */
    }
  }

  return null;
}

export async function POST(request: Request) {
  let body: RequestBody;
  try {
    body = (await request.json()) as RequestBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const turns = parseMessages(body);
  const lastUser = [...turns].reverse().find((t) => t.role === "user");
  if (!lastUser) {
    return NextResponse.json(
      {
        reply: "Ask a question or pick one of the suggested prompts.",
        followUps: PRESET_QUESTIONS.slice(0, 4),
      },
      { status: 400 },
    );
  }

  const llmReply = await queryGemini(turns);
  if (llmReply) {
    const { action, followUps } = inferActionAndFollowUps(lastUser.content);
    return NextResponse.json({
      reply: llmReply,
      action,
      followUps,
      mode: "gemini",
    });
  }

  const fallback = answerPortfolioQuestion(lastUser.content);
  return NextResponse.json({
    ...fallback,
    mode: "local",
  });
}
