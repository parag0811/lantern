"use client"

import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation"

export default function LogoutButton(){
    const router = useRouter();

    async function logout() {
        await authClient.signOut();
        router.push('/login')
        router.refresh();
    }

    return <>
        <button onClick={logout}>Log out</button>
    </>
}