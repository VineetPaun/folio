import { type NextRequest, NextResponse } from "next/server"
import { getSessionCookie } from "better-auth/cookies"

const protectedPaths = ["/dashboard", "/onboarding", "/editor", "/analytics"]

export function proxy(request: NextRequest): NextResponse {
  const { pathname } = request.nextUrl

  // Auth protection — check session cookie on protected routes
  const isProtected = protectedPaths.some((path) => pathname.startsWith(path))

  if (isProtected) {
    const sessionCookie = getSessionCookie(request)

    if (!sessionCookie) {
      const loginUrl = request.nextUrl.clone()
      loginUrl.pathname = "/login"
      return NextResponse.redirect(loginUrl)
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (metadata files)
     * - api routes (handled separately)
     */
    "/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|api).*)",
  ],
}
