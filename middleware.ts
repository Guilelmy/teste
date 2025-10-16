import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const token = req.cookies.get("auth")?.value; // ou 'next-auth.session-token' se estiver usando next-auth
  const pathname = req.nextUrl.pathname;

  // Libera acesso à página de login e APIs públicas
  if (
    pathname === "/" ||
    pathname.startsWith("/login") ||
    pathname.startsWith("/api/auth")
  ) {
    return NextResponse.next();
  }

  // Se não tiver token, redireciona pro login
  if (!token) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  // Caso contrário, segue normalmente
  return NextResponse.next();
}

// Define as rotas protegidas
export const config = {
  matcher: ["/intranet/:path*"],
};
