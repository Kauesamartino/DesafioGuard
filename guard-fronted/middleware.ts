import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function middleware(req: NextRequest) {
    const token = req.cookies.get("token")?.value;

    const publicRoutes = ["/Login", "/Cadastro"];

    if (publicRoutes.includes(req.nextUrl.pathname)) {
        return NextResponse.next();
    }

    if (!token) {
        return NextResponse.redirect(new URL("/Login", req.nextUrl.origin));
    }

    try {
        return NextResponse.next();
    } catch (err: any) {
        return NextResponse.redirect(new URL("/Login", req.nextUrl.origin));
    }
}