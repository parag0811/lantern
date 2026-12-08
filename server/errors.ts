export class AppError extends Error {
    readonly statusCode : number;
    readonly code : string;
    readonly details? : unknown;

    constructor(statusCode : number, code: string, message : string,details?: unknown)
    {
        super(message); // sets parent message
        this.name = "AppError";
        this.statusCode = statusCode;
        this.code = code;
        this.details = details;
    }
}

export class NotFoundError extends AppError {
    constructor(message: string){
        super(404, "NOT_FOUND", message);
        this.name = "NotFoundError";
    }
}

export class UnauthorizedError extends AppError{
    constructor(message: string){
        super(401, "UNAUTHORIZED", message);
        this.name = "UnauthorizedError";
    }
}

export class BadRequestError extends AppError{
    constructor(message: string, details? : unknown){
        super(400, "BAD_REQUEST", message, details);
        this.name = "BadRequestError";
    }
}

export class ForbiddenError extends AppError{
    constructor(message: string){
        super(403, "FORBIDDEN", message);
        this.name = "ForbiddenError";
    }
}

export class Conflict extends AppError{
    constructor(message: string){
        super(409, "CONFLICT", message);
        this.name = "Conflict";
    }
}