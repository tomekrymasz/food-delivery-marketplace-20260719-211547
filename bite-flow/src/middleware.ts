import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";
import { Role } from "@prisma/client";

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const path = req.nextmatch?.pathname || req.nextUrl.pathname;
    const role = token?.role as Role;

    // Admin Dashboard Protect
    if (path.startsWith("/admin") && role !== Role.ADMIN) {
      return NextResponse.redirect(new URL("/", req.url));
    }

    // Driver Dashboard Protect
    if (path.startsWith("/driver-dashboard") && role !== Role.DRIVER) {
      return NextResponse.redirect(new URL("/", req.url));
    }

    // Restaurant Dashboard Protect
    if (path.startsWith("/restaurant-dashboard") && role !== Role.RESTAURANT_OWNER) {
      return NextResponse.redirect(new URL("/", req.url));
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
  }
);

export const config = {
  matcher: [
    "/admin/:path*",
    "/driver-dashboard/:path*",
    "/restaurant-dashboard/:path*",
    "/checkout/:path*",
    "/orders/:path*",
    "/profile/:path*",
    "/notifications/:path*",
  ],
};
