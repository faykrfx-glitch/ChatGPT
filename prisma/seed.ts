import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("password123", 12);
  const user = await prisma.user.upsert({
    where: { email: "demo@swiftscribe.app" },
    update: {},
    create: { email: "demo@swiftscribe.app", name: "Demo User", passwordHash }
  });

  await prisma.project.upsert({
    where: { id: "demo-project" },
    update: {},
    create: { id: "demo-project", title: "Biology 101", userId: user.id }
  });

  console.log("Seeded demo user: demo@swiftscribe.app / password123");
}

main().finally(async () => prisma.$disconnect());
