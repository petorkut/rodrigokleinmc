import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;

  const isPublic =
    path === "/" ||
    path.startsWith("/entrar") ||
    path.startsWith("/_next") ||
    path.startsWith("/favicon") ||
    path.startsWith("/api") ||
    path === "/robots.txt";

  if (isPublic) return NextResponse.next();

  const session = req.cookies.get("petorkut_session_v01")?.value;
  if (!session) {
    const url = req.nextUrl.clone();
    url.pathname = "/entrar";
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/feed/:path*",
    "/perfil/:path*",
    "/pets/:path*",
    "/comunidades/:path*",
    "/scraps/:path*",
    "/mensagens/:path*",
    "/regras/:path*",
    "/faq/:path*",
  ],
};
