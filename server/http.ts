import { AppError } from "./errors";
import { logger } from "./logger";

export function toErrorResponse(err: unknown, requestId: string) : Response {
    if(err instanceof AppError){
        return Response.json({
            error: {code : err.code , message : err.message, details : err.details, requestId}
        }, {status: err.statusCode}
    )}
    logger.error({err, requestId}, "unhandled error")
    return Response.json({
        error: { code : "INTERNAL", message : "Something went wrong", requestId}
    }, {
        status: 500
    })
}