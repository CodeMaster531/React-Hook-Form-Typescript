import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const colors = ["Red", "Blue", "Green", "Yellow", "Purple"];
  for (const name of colors) await prisma.color.create({ data: { name } });
  await prisma.userColor.create({ data: { selectedColors: "" } });

  console.log("✅ Color Database seeded successfully");
}

main().catch(console.error).finally(() => prisma.$disconnect());
