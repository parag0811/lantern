import "server-only"
import { headers } from "next/headers";
import { auth } from "../auth";
import { UnauthorizedError } from "../errors";

async function requireAuth() {
    const session = await auth.api.getSession({headers : await headers()})

    if(!session){
        throw new UnauthorizedError("Not signed in");
    }

    return session;
}

export default requireAuth;