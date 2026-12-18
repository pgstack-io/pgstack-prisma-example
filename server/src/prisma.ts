import { PrismaClient } from "@prisma/client";
import { PrismaPg, withPgStackExtension } from "@pgstack-io/prisma";

const adapter = new PrismaPg({ connectionString: process.env.POSTGRES_DB_URI });

export const prisma = withPgStackExtension(
  new PrismaClient({
    adapter,
    log: [
      { emit: "stdout", level: "query" },
      { emit: "stdout", level: "error" },
      { emit: "stdout", level: "info" },
      { emit: "stdout", level: "warn" },
    ],
  }),
);
