export const dynamic = "force-dynamic";
import { NextResponse } from "next/server";
import { z } from "zod";
import { runAIJob } from "@/lib/ai/service";
import { requireUser } from "@/lib/auth/session";

const schema = z.object({
  documentId: z.string(),
  mode: z.enum(["summary", "notes", "flashcards", "quiz", "chat"]),
  style: z.string().optional(),
  question: z.string().optional(),
  format: z.string().optional()
});

export async function POST(request: Request) {
  try {
    const user = await requireUser();
    const payload = schema.parse(await request.json());
    const result = await runAIJob({ userId: user.id, ...payload });
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 400 });
  }
}
