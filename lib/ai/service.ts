import OpenAI from "openai";
import { prisma } from "@/lib/db/prisma";
import { enforceUsage, incrementUsage } from "@/lib/limits/usage";
import { SYSTEM_GUARDRAILS, promptTemplates } from "@/lib/ai/prompts";

function getClient() {
  if (!process.env.OPENAI_API_KEY) throw new Error("OPENAI_API_KEY is not configured");
  return new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
}

function chunkText(text: string, chunkSize = 6000) {
  const chunks: string[] = [];
  for (let i = 0; i < text.length; i += chunkSize) chunks.push(text.slice(i, i + chunkSize));
  return chunks;
}

export async function runAIJob({
  userId,
  documentId,
  mode,
  style = "medium",
  question,
  format = "mcq"
}: {
  userId: string;
  documentId: string;
  mode: "summary" | "notes" | "flashcards" | "quiz" | "chat";
  style?: string;
  question?: string;
  format?: string;
}) {
  const client = getClient();
  const user = await prisma.user.findUniqueOrThrow({ where: { id: userId } });
  const doc = await prisma.document.findUniqueOrThrow({ where: { id: documentId } });
  await enforceUsage(userId, user.plan, "request");

  const chunks = chunkText(doc.rawText);
  const chunkSummaries: string[] = [];

  for (const chunk of chunks) {
    const prompt =
      mode === "summary"
        ? promptTemplates.summary(style, chunk)
        : mode === "notes"
          ? promptTemplates.notes(chunk)
          : mode === "flashcards"
            ? promptTemplates.flashcards(chunk)
            : mode === "quiz"
              ? promptTemplates.quiz(chunk, format)
              : promptTemplates.chat(chunk, question ?? "Summarize this document");

    const completion = await client.chat.completions.create({
      model: "gpt-4.1-mini",
      temperature: 0.2,
      messages: [
        { role: "system", content: SYSTEM_GUARDRAILS },
        { role: "user", content: prompt }
      ],
      response_format: mode === "summary" || mode === "notes" || mode === "chat" ? undefined : { type: "json_object" }
    });

    chunkSummaries.push(completion.choices[0]?.message?.content ?? "");
    await incrementUsage(userId, {
      requests: 1,
      tokens: completion.usage?.total_tokens ?? 0
    });
  }

  const merged = mode === "summary" && chunkSummaries.length > 1
    ? await client.chat.completions.create({
        model: "gpt-4.1-mini",
        messages: [
          { role: "system", content: SYSTEM_GUARDRAILS },
          { role: "user", content: `Merge these chunk summaries into one final ${style} summary with key takeaways:\n${chunkSummaries.join("\n")}` }
        ]
      })
    : null;

  const content = merged?.choices[0]?.message?.content ?? chunkSummaries.join("\n");

  await prisma.aIOutput.create({
    data: {
      documentId,
      type:
        mode === "summary"
          ? "SUMMARY"
          : mode === "notes"
            ? "NOTES"
            : mode === "flashcards"
              ? "FLASHCARDS"
              : mode === "quiz"
                ? "QUIZ"
                : "NOTES",
      content: { text: content, mode, style, format }
    }
  });

  return { content };
}
