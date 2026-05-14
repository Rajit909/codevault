/**
 * Prisma Client Singleton
 * Run `npx prisma generate` after setting DATABASE_URL to activate.
 */

/* eslint-disable @typescript-eslint/no-explicit-any */
const globalForPrisma = globalThis as unknown as { prisma: any };

function createPrismaClient() {
  try {
    // Dynamic require so TS doesn't complain before `prisma generate`
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const mod = require("@prisma/client");
    const Client = mod.PrismaClient ?? mod.default?.PrismaClient;
    if (!Client) throw new Error("PrismaClient not found in @prisma/client");
    return new Client({
      log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
    });
  } catch {
    console.warn("⚠️  Prisma client not generated. Run: npx prisma generate");
    return null;
  }
}

export const prisma: any =
  globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
