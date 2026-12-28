import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

import { COOKIE_NAME, verifySessionToken } from '@/lib/auth/token'
import { LoginForm } from '@/components/admin/login-form'

export default async function LoginPage() {
  // If the user already has a valid session, send them straight to the dashboard.
  // This runs server-side so there is no flash of the login form for logged-in users.
  const store = await cookies()
  const token = store.get(COOKIE_NAME)?.value

  if (token && verifySessionToken(token)) {
    redirect('/admin')
  }

  return <LoginForm />
}
