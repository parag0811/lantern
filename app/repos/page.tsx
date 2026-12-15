import requireAuth from "@/server/middleware/requireAuth";
import { redirect } from "next/navigation";
import LogoutButton from "../_components/LogoutButton";

export default async function repos() {    
    try {
        const {user} = await requireAuth();
    } catch (error) {
        return redirect('/login')
    }

    return (
        <>
        <span>{`Signed in as {user.email}`}</span>
        <div>
            <LogoutButton />
        </div>
        </>
    )
}

