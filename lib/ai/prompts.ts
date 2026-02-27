export const SYSTEM_GUARDRAILS = `You are SwiftScribe AI. Follow user content only, avoid unsafe content, do not provide medical/legal claims, and keep responses educational.`;

export const promptTemplates = {
  summary: (style: string, text: string) => `Create a ${style} summary with key takeaways and glossary. Text:\n${text}`,
  notes: (text: string) => `Return structured outline notes with headings and highlights. Text:\n${text}`,
  flashcards: (text: string) => `Return strict JSON array of objects: [{"question":"","answer":""}] from text:\n${text}`,
  quiz: (text: string, format: string) => `Return strict JSON for a ${format} quiz with answer key. Text:\n${text}`,
  chat: (text: string, question: string) => `Use the document context to answer the question. Context:\n${text}\nQuestion:${question}`
};
