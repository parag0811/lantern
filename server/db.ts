import { env } from "@/server/env";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/prisma/generated/client";

const adapter = new PrismaPg({
    connectionString : env.DATABASE_URL,
})

const globalForPrisma = globalThis as unknown as {
    prisma : PrismaClient | undefined;
}

export const prisma = globalForPrisma.prisma ?? new PrismaClient({adapter});

if(env.NODE_ENV !== "production"){
    globalForPrisma.prisma = prisma;
}