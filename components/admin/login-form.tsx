'use client'

import { useActionState } from 'react'
import Image from 'next/image'

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { SubmitButton } from '@/components/admin/submit-button'
import { loginAction } from '@/app/admin/login/actions'
import { initialFormState } from '@/lib/admin/form-state'

export function LoginForm() {
  const [state, formAction] = useActionState(loginAction, initialFormState)

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-sm">

        {/* Logo + wordmark */}
        <div className="mb-8 flex flex-col items-center gap-3">
          <Image
            src="/images/db-logo.png"
            alt="DB Group — Dream & Build"
            width={48}
            height={48}
            className="h-12 w-12 object-contain"
          />
          <div className="text-center">
            <p className="font-serif text-2xl font-semibold tracking-wide text-primary">
              DB Group
            </p>
            <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
              Admin
            </p>
          </div>
        </div>

        {/* Card */}
        <div className="rounded-sm border border-border/60 bg-card p-8">
          <h1 className="mb-6 font-serif text-xl text-foreground">Sign in</h1>

          <form action={formAction} className="grid gap-5">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="admin@example.com"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                name="password"
                type="password"
                required
                autoComplete="current-password"
                placeholder="••••••••"
              />
            </div>

            {state.status === 'error' && (
              <p className="text-sm text-destructive">{state.message}</p>
            )}

            <SubmitButton label="Sign In" pendingLabel="Signing in…" />
          </form>
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          DB Group · Content Management System
        </p>
      </div>
    </div>
  )
}
