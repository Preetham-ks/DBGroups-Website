import { NextRequest, NextResponse } from 'next/server'

import { COOKIE_NAME, verifySessionTokenEdge } from '@/lib/auth/verify-edge'

/**
 * Protects all /admin/* routes with full HMAC-SHA256 session verification.
 *
 * Uses verifySessionTokenEdge() from lib/auth/verify-edge.ts — an Edge-safe
 * implementation of the same HMAC-SHA256 verification performed by the Node.js
 * verifySessionToken() in lib/auth/token.ts. Both produce and accept identical
 * token formats; no changes to login, logout, or token creation are required.
 *
 * COOKIE_NAME is imported from verify-edge.ts (the single source of truth for
 * Edge-runtime code) rather than defined inline — eliminates the manual sync
 * risk that existed in the previous implementation.
 *
 * The matcher excludes /admin/login and /admin/logout to prevent redirect loops
 * and allow the logout route to clear the cookie before redirecting.
 */
export async function middleware(request: NextRequest) {
  const token = request.cookies.get(COOKIE_NAME)?.value

  if (!token || !(await verifySessionTokenEdge(token))) {
    const loginUrl = new URL('/admin/login', request.url)
    return NextResponse.redirect(loginUrl)
  }

  return NextResponse.next()
}

export const config = {
  /*
   * Protects /admin (dashboard root) and all /admin/* sub-paths
   * EXCEPT /admin/login and /admin/logout.
   *
   * The negative lookahead (?!login|logout) prevents:
   *   - Redirect loops on the login page itself
   *   - Blocking the logout route before it can clear the cookie
   *
   * /_next/*, /api/*, /favicon.ico, and all paths with a file extension
   * never start with /admin so they are unaffected by this matcher.
   */
  matcher: ['/admin', '/admin/((?!login|logout).+)'],
}
