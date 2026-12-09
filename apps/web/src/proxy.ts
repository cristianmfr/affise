import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

const publicRoutes = [
  {
    path: "/login",
    whenAuthenticated: "redirect",
  },
];

const REDIRECT_WHEN_NOT_AUTHENTICATED = "/login";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const publicRoute = publicRoutes.find((route) => route.path === pathname);
  const authToken = request.cookies.get("affise.session_token");

  if (!authToken && publicRoute) {
    return NextResponse.next();
  }

  if (!authToken && !publicRoute) {
    const redirectUrl = request.nextUrl.clone();

    redirectUrl.pathname = REDIRECT_WHEN_NOT_AUTHENTICATED;

    return NextResponse.redirect(redirectUrl);
  }

  if (
    authToken &&
    publicRoute &&
    publicRoute.whenAuthenticated === "redirect"
  ) {
    const redirectUrl = request.nextUrl.clone();

    redirectUrl.pathname = "/";

    return NextResponse.redirect(redirectUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|static|.*\\..*|_next|favicon.ico|robots.txt).*)"],
};
