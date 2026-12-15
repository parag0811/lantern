import { toErrorResponse } from "@/server/http";
import requireAuth from "@/server/middleware/requireAuth"

export async function GET() {
    const requestId = crypto.randomUUID();

    try {
        const { user } = await requireAuth();
        return Response.json({user});
    } catch (error) {
        return toErrorResponse(error, requestId); 
    }
}
