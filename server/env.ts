import "server-only"
import * as z from "zod";

// declare the object 
const schema = z.object({
    DATABASE_URL: z.url({protocol: /^postgres(ql)?$/}),
    NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
    PORT : z.coerce.number().int().positive().default(5000)
})

const parsed = schema.safeParse(process.env);
if(!parsed.success)
{
    console.error(parsed.error.issues);
    throw new Error("Invalid environment variables")
}

export const env = parsed.data;
export type Env = z.infer<typeof schema>;