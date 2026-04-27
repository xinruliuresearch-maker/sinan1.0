import { PrismaClient } from "@prisma/client";

declare global {
  // eslint-disable-next-line no-var
  var __prisma: PrismaClient | undefined;
}

const usePrisma = process.env.ENABLE_PRISMA === "true" && Boolean(process.env.DATABASE_URL);

export const prisma = usePrisma
  ? global.__prisma ??
    new PrismaClient({
      log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"]
    })
  : null;

if (usePrisma && !global.__prisma && prisma) {
  global.__prisma = prisma;
}
