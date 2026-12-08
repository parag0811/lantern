import { prisma } from "@/server/db";
import { logger } from "@/server/logger";

export async function GET(){
    try {
        await prisma.$queryRaw`SELECT 1`;
        return Response.json({
            ok : true
        })
    } catch (error) {
        logger.error({ err: error }, "Can not hit health");
        return Response.json({ ok : false }, { status: 503 });
    }
}