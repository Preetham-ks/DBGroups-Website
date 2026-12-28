/**
 * Edge-compatible session token verification.
 *
 * Uses only Web Crypto globals (crypto.subtle, TextEncoder, atob) — no Node.js
 * imports. Safe to import from middleware.ts which runs in the Edge Runtime.
 *
 * Must NOT import from lib/auth/token.ts — that file imports Node's 'crypto'
 * module (createHmac, timingSafeEqual) which crashes the Edge Runtime at
 * module-initialization time, before the matcher can exclude /admin/login,
 * causing an ERR_TOO_MANY_REDIRECTS loop.
 *
 * Token format is defined by lib/auth/token.ts (createSessionToken):
 *   base64url(JSON { sub, exp }).hex(HMAC-SHA256-signature)
 *
 * Compatibility verified: Web Crypto produces byte-for-byte identical HMAC
 * output to Node's createHmac('sha256', secret).update(payload).digest('hex')
 * when given the same UTF-8 encoded inputs.
 */

// Exported so middleware.ts can import it without re-defining the string.
// Must stay in sync with COOKIE_NAME in lib/auth/token.ts.
export const COOKIE_NAME = 'db-admin-session'

/**
 * Verifies a session token using the Web Crypto API.
 *
 * Returns true if the token has a valid HMAC-SHA256 signature and has not
 * expired. Returns false for any invalid, expired, or malformed token.
 *
 * crypto.subtle.verify() is timing-safe per the Web Crypto specification —
 * equivalent to Node's timingSafeEqual().
 */
export async function verifySessionTokenEdge(token: string): Promise<boolean> {
  try {
    const secret = process.env.AUTH_SECRET ?? ''
    // Mirror the guard in lib/auth/token.ts — no valid token without a secret.
    if (!secret) return false

    // Split on the last '.' to separate the base64url payload from the hex HMAC.
    const dotIndex = token.lastIndexOf('.')
    if (dotIndex === -1) return false

    const payload = token.slice(0, dotIndex)
    const sigHex = token.slice(dotIndex + 1)

    if (!payload || !sigHex) return false

    // SHA-256 HMAC is always 32 bytes → always 64 hex characters.
    // Reject anything else before doing any crypto work.
    if (sigHex.length !== 64) return false

    // Convert the hex signature string to a Uint8Array.
    // No Buffer — that is Node-only. Pure JS integer parsing instead.
    const sigBytes = new Uint8Array(32)
    for (let i = 0; i < 64; i += 2) {
      const byte = parseInt(sigHex.slice(i, i + 2), 16)
      if (isNaN(byte)) return false
      sigBytes[i / 2] = byte
    }

    // TextEncoder always produces UTF-8 — identical to how Node encodes
    // strings passed to hmac.update() and Pool({ connectionString }).
    const encoder = new TextEncoder()

    // Import the secret as a CryptoKey for HMAC-SHA256.
    // 'raw' import encodes the secret string as UTF-8 bytes, which is
    // identical to what Node's createHmac('sha256', secret) does internally.
    const key = await crypto.subtle.importKey(
      'raw',
      encoder.encode(secret),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['sign', 'verify'],
    )

    // crypto.subtle.verify() is timing-safe per the Web Crypto spec (§26.4.3).
    // It verifies that sigBytes is a valid HMAC of the UTF-8 bytes of the
    // payload string — identical to Node's comparison of
    // createHmac('sha256', secret).update(payload).digest() via timingSafeEqual.
    const valid = await crypto.subtle.verify(
      'HMAC',
      key,
      sigBytes,
      encoder.encode(payload),
    )
    if (!valid) return false

    // Decode the base64url payload to JSON without Buffer (Node-only).
    // base64url uses '-' and '_' instead of '+' and '/'; atob() requires standard base64.
    const standard = payload.replace(/-/g, '+').replace(/_/g, '/')
    // Re-add the padding that base64url omits.
    const padded = standard + '=='.slice(0, (4 - standard.length % 4) % 4)
    const jsonStr = atob(padded)

    const { sub, exp } = JSON.parse(jsonStr) as { sub: unknown; exp: unknown }

    // Validate payload shape and expiration.
    if (!sub || typeof exp !== 'number' || Date.now() > exp) return false

    return true
  } catch {
    // Any malformed token, JSON parse error, or crypto failure returns false.
    return false
  }
}
