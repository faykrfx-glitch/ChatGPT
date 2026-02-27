import { prisma } from "@/lib/db/prisma";

export async function enqueueDocumentProcessing(documentId: string) {
  // Replace with Inngest/queue worker in production deployment.
  await prisma.document.update({ where: { id: documentId }, data: { status: "READY" } });
}
