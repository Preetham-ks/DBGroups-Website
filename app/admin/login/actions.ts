'use server'

import { redirect } from 'next/navigation'

import { setSessionCookie, verifyPassword } from '@/lib/auth/session'
import { initialFormState, type FormState } from '@/lib/admin/form-state'

export async function loginAction(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const email = String(formData.get('email') ?? '').trim().toLowerCase()
  const password = String(formData.get('password') ?? '')

  if (!email || !password) {
    return { status: 'error', message: 'Email and password are required.' }
  }

  const adminEmail = (process.env.ADMIN_EMAIL ?? '').trim().toLowerCase()
  const adminPasswordHash = process.env.ADMIN_PASSWORD_HASH ?? ''

  /*
   * Always run verifyPassword regardless of whether the email matches.
   * This ensures the response time is the same for wrong-email and
   * wrong-password attempts, preventing enumeration via timing side-channels.
   */
  const passwordValid = verifyPassword(password, adminPasswordHash)
  const emailValid = email === adminEmail

  if (!emailValid || !passwordValid) {
    return {
      status: 'error',
      message: 'Invalid email or password.',
    }
  }

  await setSessionCookie(email)

  // redirect() throws internally — execution does not continue past this point.
  redirect('/admin')

  // Unreachable — satisfies the return type for the TypeScript compiler.
  return initialFormState
}
