import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
    const token = request.cookies.get("accountM")?.value;
    const { pathname } = request.nextUrl;

    if (!token && !["/",].includes(pathname)) {
        return NextResponse.redirect(new URL("/login", request.url));
    }

    if (token && ["/login", "/sign-up"].includes(pathname)) {
        return NextResponse.redirect(new URL("/admin", request.url));
    }

    // Example: protect /admin
    if (pathname.startsWith("/admin") && !token) {
        return NextResponse.redirect(new URL("/", request.url));
    }
}
