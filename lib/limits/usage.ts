import { prisma } from "@/lib/db/prisma";
import { planLimits } from "@/lib/limits/plans";

export function getMonthKey() {
  const now = new Date();
  return `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, "0")}`;
}

export async function enforceUsage(userId: string, plan: "FREE" | "PREMIUM", type: "document" | "request") {
  const monthKey = getMonthKey();
  const usage = await prisma.usage.upsert({
    where: { userId_monthKey: { userId, monthKey } },
    update: {},
    create: { userId, monthKey }
  });

  const limits = planLimits[plan];
  if (type === "document" && usage.documentsCreated >= limits.documents) {
    throw new Error("Monthly document limit reached");
  }
  if (type === "request" && usage.requestsCount >= limits.requests) {
    throw new Error("Monthly AI request limit reached");
  }

  return usage;
}

export async function incrementUsage(userId: string, updates: { requests?: number; tokens?: number; documents?: number }) {
  const monthKey = getMonthKey();
  return prisma.usage.upsert({
    where: { userId_monthKey: { userId, monthKey } },
    create: {
      userId,
      monthKey,
      requestsCount: updates.requests ?? 0,
      tokensUsed: updates.tokens ?? 0,
      documentsCreated: updates.documents ?? 0
    },
    update: {
      requestsCount: { increment: updates.requests ?? 0 },
      tokensUsed: { increment: updates.tokens ?? 0 },
      documentsCreated: { increment: updates.documents ?? 0 }
    }
  });
}
