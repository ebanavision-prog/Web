import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { routing } from "./i18n/routing";
import { VOCES_HOSTS } from "./lib/voces-hosts";

const intlMiddleware = createMiddleware(routing);

// Voces de Cambio is an independent, Spanish-only landing page served from
// src/app/voces, outside the [locale] tree. On its own subdomain the root
// path should resolve straight to it; visiting /voces directly on the main
// domain works too since the matcher below excludes it from intl routing.

export default function middleware(req: NextRequest) {
  const hostname = (req.headers.get("host") ?? "").split(":")[0];

  if (VOCES_HOSTS.includes(hostname)) {
    const { pathname } = req.nextUrl;
    if (!pathname.startsWith("/voces")) {
      const url = req.nextUrl.clone();
      url.pathname = `/voces${pathname === "/" ? "" : pathname}`;
      return NextResponse.rewrite(url);
    }
    return NextResponse.next();
  }

  return intlMiddleware(req);
}

export const config = {
  matcher: ["/((?!api|admin|voces|_next|.*\\..*).*)"],
};
