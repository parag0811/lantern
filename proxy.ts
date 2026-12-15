import { getSessionCookie } from "better-auth/cookies";
import { NextRequest, NextResponse } from "next/server";

const publicPaths = ["/", "/login", "/signup"];

export function proxy(request : NextRequest)
{
    const cookie = getSessionCookie(request);
    const { pathname } = request.nextUrl;

    if (!cookie && !publicPaths.includes(pathname)) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  const isAuthPage = pathname === "/login" || pathname === "/signup";
    if (cookie && isAuthPage) return NextResponse.redirect(new URL("/", request.url));

    return NextResponse.next();
}

export const config = {
    matcher: ["/((?!api|_next|favicon.ico|.*\\..*).*)"],
}