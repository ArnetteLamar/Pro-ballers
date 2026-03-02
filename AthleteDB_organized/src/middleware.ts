import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const locales = ["en", "es"] as const;
type Locale = (typeof locales)[number];

function isLocale(v: string): v is Locale {
  return (locales as readonly string[]).includes(v);
}

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Ignorar assets
  if (pathname.startsWith("/_next") || pathname.includes(".")) {
    return NextResponse.next();
  }

  // Root -> /en
  if (pathname === "/") {
    return NextResponse.redirect(new URL("/en", req.url));
  }

  // Se não começar com /en ou /es, manda para /en
  const first = pathname.split("/")[1];
  if (!isLocale(first)) {
    return NextResponse.redirect(new URL(`/en${pathname}`, req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|.*\\..*).*)"],
};
