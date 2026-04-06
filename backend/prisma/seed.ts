import "dotenv/config";
import { prisma } from "../src/lib/prisma.js";

async function main() {
  const existingCount = await prisma.sale.count();
  if (existingCount > 0) {
    return;
  }

  await prisma.sale.createMany({
    data: [
      { customer: "Acme Corp", product: "Widget A", amount: 120.5, score: 4 },
      { customer: "Beta LLC", product: "Service Pack", amount: 89.0, score: null },
      { customer: "Gamma Inc", product: "Widget B", amount: 45.25, score: 5 },
      { customer: "Delta Co", product: "Consulting", amount: 500.0, score: 3 },
      { customer: "Epsilon", product: "Widget A", amount: 12.0, score: 2 }
    ]
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
