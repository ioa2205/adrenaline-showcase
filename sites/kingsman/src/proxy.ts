import { NextResponse, type NextRequest } from "next/server";

// "/" is the Russian edition (served from the static /ru page). A visitor who picked
// Uzbek or English before goes straight to that edition; "/ru" folds back into "/".
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === "/ru") return NextResponse.redirect(new URL("/", request.url), 308);
  const pref = request.cookies.get("kingsman-lang")?.value;
  if (pref === "uz" || pref === "en") return NextResponse.redirect(new URL(`/${pref}`, request.url), 307);
  return NextResponse.rewrite(new URL("/ru", request.url));
}

export const config = { matcher: ["/", "/ru"] };
