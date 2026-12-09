// import "server-only"
import * as z from "zod";

// declare the object 
const schema = z.object({
    DATABASE_URL: z.url({protocol: /^postgres(ql)?$/}),
    NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
    PORT : z.coerce.number().int().positive().default(5000),
    BETTER_AUTH_SECRET : z.string().min(32),
    BETTER_AUTH_URL : z.url(),
    GOOGLE_CLIENT_ID: z.string().min(1).optional(),
    GOOGLE_CLIENT_SECRET: z.string().min(1).optional(),
    GITHUB_CLIENT_ID: z.string().min(1).optional(),
    GITHUB_CLIENT_SECRET: z.string().min(1).optional(),
})

const parsed = schema.safeParse(process.env);
if(!parsed.success)
{
    console.error(parsed.error.issues);
    throw new Error("Invalid environment variables")
}

export const env = parsed.data;
export type Env = z.infer<typeof schema>;