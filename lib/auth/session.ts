import { randomBytes, scryptSync, timingSafeEqual } from 'crypto'
import { cookies } from 'next/headers'

import { COOKIE_NAME, createSessionToken } from '@/lib/auth/token'

export { COOKIE_NAME, createSessionToken, verifySessionToken } from '@/lib/auth/token'

// ─── Password hashing (scrypt) ────────────────────────────────────────────────
// scrypt is the Node.js built-in equivalent of bcrypt.
// Output format: "salt:hash" where both parts are hex-encoded.
// Salt is 16 random bytes (32 hex chars); hash is 64 bytes (128 hex chars).

/**
 * Hashes a plaintext password with a random salt using scrypt.
 * Store the returned string as ADMIN_PASSWORD_HASH in your .env file.
 * Use scripts/hash-password.mjs to generate this value.
 */
export function hashPassword(plain: string): string {
  const salt = randomBytes(16).toString('hex')
  const hash = scryptSync(plain, salt, 64).toString('hex')
  return `${salt}:${hash}`
}

/**
 * Verifies a plaintext password against a stored hash.
 * Uses timingSafeEqual to prevent timing attacks.
 * Safe to call even when storedHash is empty or malformed (returns false).
 */
export function verifyPassword(plain: string, stored: string): boolean {
  try {
    const colonIdx = stored.indexOf(':')
    if (colonIdx === -1) return false

    const salt = stored.slice(0, colonIdx)
    const hash = stored.slice(colonIdx + 1)
    if (!salt || !hash) return false

    const hashBuf = Buffer.from(hash, 'hex')
    const computed = scryptSync(plain, salt, 64)

    // timingSafeEqual requires same-length buffers — mismatch means invalid hash format.
    if (computed.length !== hashBuf.length) return false

    return timingSafeEqual(computed, hashBuf)
  } catch {
    return false
  }
}

// ─── Cookie helpers ───────────────────────────────────────────────────────────

/**
 * Creates a signed session token for the given email and writes it
 * to an HTTP-only cookie. Call this after successful credential validation.
 */
export async function setSessionCookie(email: string): Promise<void> {
  const token = createSessionToken(email)
  const store = await cookies()
  store.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 8, // 8 hours
  })
}

/**
 * Clears the session cookie, effectively signing the user out.
 */
export async function clearSessionCookie(): Promise<void> {
  const store = await cookies()
  store.delete(COOKIE_NAME)
}
