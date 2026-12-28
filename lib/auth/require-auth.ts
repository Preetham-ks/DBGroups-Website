import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

import { COOKIE_NAME, verifySessionToken } from '@/lib/auth/token'

/**
 * Enforces authentication in admin Server Actions.
 *
 * Reads the session cookie and verifies its HMAC signature.
 * On failure (missing, expired, or tampered token) calls redirect(),
 * which throws internally — stopping execution immediately.
 *
 * Usage: await requireAuth() as the first line of every admin Server Action.
 */
export async function requireAuth(): Promise<void> {
  const store = await cookies()
  const token = store.get(COOKIE_NAME)?.value

  if (!token || !verifySessionToken(token)) {
    redirect('/admin/login')
  }
}
