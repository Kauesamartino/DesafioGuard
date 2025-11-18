import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function proxy(req: NextRequest) {
    const token = req.cookies.get("token")?.value;

    const publicRoutes = ["/Login", "/Cadastro"];

    // 1. Verifica se a rota é pública
    if (publicRoutes.includes(req.nextUrl.pathname)) {
        return NextResponse.next();
    }

    // 2. Se não tiver token → redireciona
    if (!token) {
        return NextResponse.redirect(new URL("/Login", req.url));
    }

    // 3. Valida o JWT
    try {
        return NextResponse.next();
    } catch (err: any) {
        return NextResponse.redirect(new URL("/Login", req.url));
    }
}