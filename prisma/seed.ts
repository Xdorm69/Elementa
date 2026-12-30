import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }) });

async function main() {
  // A sample to replace with the real course. Safe to run more than once.
  await db.course.upsert({
    where: { slug: "chemistry-60-day" },
    update: {},
    create: {
      slug: "chemistry-60-day",
      title: "60-Day Chemistry Course (sample)",
      summary: "A sample course. Edit the title, price and lessons before launch.",
      description: "Sixty days of video lessons, notes and tests.",
      pricePaise: 199900,
      status: "PUBLISHED",
      batches: { create: { name: "Open batch" } },
      modules: {
        create: Array.from({ length: 60 }, (_, i) => ({ dayNumber: i + 1, title: `Day ${i + 1} topic` })),
      },
    },
  });
}

main().finally(() => db.$disconnect());
