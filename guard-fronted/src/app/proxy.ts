// app/proxy.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(req: NextRequest) {
  const token = req.cookies.get("token")?.value;

  console.log('Acessando:', req.nextUrl.pathname, 'Token:', token); // debug

  if (!token) {
    const loginUrl = req.nextUrl.clone();
    loginUrl.pathname = "/Login";
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/', '/((?!Login|Cadastro).*)'], // protege raiz e demais rotas privadas
};
