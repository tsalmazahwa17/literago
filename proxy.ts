import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const protectedRoutes = [
  "/home",
  "/libraries",
  "/kategori",
  "/book",
  "/cart",
  "/payment",
  "/invoice",
  "/borrow",
  "/wishlist",
  "/profile",
  "/notifications",
];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const session = request.cookies.get("literago_session")?.value;

  const isProtected = protectedRoutes.some((route) =>
    pathname.startsWith(route)
  );

  if (isProtected && !session) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/home/:path*",
    "/libraries/:path*",
    "/kategori/:path*",
    "/book/:path*",
    "/cart/:path*",
    "/payment/:path*",
    "/invoice/:path*",
    "/borrow/:path*",
    "/wishlist/:path*",
    "/profile/:path*",
    "/notifications/:path*",
  ],
};