export const dynamic = "force-dynamic";
import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db/prisma";
import { requireUser } from "@/lib/auth/session";
import { enforceUsage, incrementUsage } from "@/lib/limits/usage";
import { enqueueDocumentProcessing } from "@/lib/jobs/document-jobs";

const schema = z.object({
  title: z.string().min(2),
  sourceType: z.enum(["PASTE", "PDF", "DOCX", "URL", "YOUTUBE"]),
  rawText: z.string().min(20),
  projectId: z.string().optional()
});

export async function GET() {
  const user = await requireUser();
  const docs = await prisma.document.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    include: { outputs: true }
  });
  return NextResponse.json(docs);
}

export async function POST(request: Request) {
  const user = await requireUser();
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const dbUser = await prisma.user.findUniqueOrThrow({ where: { id: user.id } });
  await enforceUsage(user.id, dbUser.plan, "document");

  const doc = await prisma.document.create({
    data: {
      ...parsed.data,
      userId: user.id,
      status: "PROCESSING"
    }
  });

  await incrementUsage(user.id, { documents: 1 });
  await enqueueDocumentProcessing(doc.id);
  return NextResponse.json(doc, { status: 201 });
}
