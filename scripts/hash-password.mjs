#!/usr/bin/env node
/**
 * One-time utility to generate the ADMIN_PASSWORD_HASH value for your .env file.
 *
 * Usage:
 *   node scripts/hash-password.mjs <your-password>
 *
 * Then copy the output into your .env:
 *   ADMIN_PASSWORD_HASH=<output>
 *
 * This script uses the same scrypt parameters as lib/auth/session.ts.
 * Never store the plaintext password anywhere — only store the hash.
 */

import { randomBytes, scryptSync } from 'crypto'

const password = process.argv[2]

if (!password) {
  console.error('\nError: no password provided.\n')
  console.error('Usage: node scripts/hash-password.mjs <your-password>\n')
  process.exit(1)
}

if (password.length < 12) {
  console.warn('\nWarning: password is shorter than 12 characters. Consider using a stronger password.\n')
}

const salt = randomBytes(16).toString('hex')
const hash = scryptSync(password, salt, 64).toString('hex')
const result = `${salt}:${hash}`

console.log('\n─────────────────────────────────────────────────')
console.log('  Add the following to your .env file:')
console.log('─────────────────────────────────────────────────\n')
console.log(`ADMIN_PASSWORD_HASH=${result}`)
console.log('\n─────────────────────────────────────────────────')
console.log('  Keep this value secret.')
console.log('  Never commit .env to version control.')
console.log('─────────────────────────────────────────────────\n')
