'use client'

import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { authClient } from '@/lib/auth-client'

type AuthMode = 'sign-in' | 'sign-up'

const COPY = {
  'sign-in': {
    title: 'Sign in to AUREXIA',
    submit: 'Sign in',
    switchPrompt: 'New to AUREXIA?',
    switchHref: '/sign-up',
    switchLabel: 'Create an account',
    failure: 'Could not sign in. Check your email and password and try again.',
  },
  'sign-up': {
    title: 'Create your AUREXIA account',
    submit: 'Create account',
    switchPrompt: 'Already have an account?',
    switchHref: '/sign-in',
    switchLabel: 'Sign in',
    failure: 'Could not create your account. Try a different email or check your details.',
  },
} as const

export function AuthForm({ mode }: { mode: AuthMode }) {
  const router = useRouter()
  const copy = COPY[mode]
  const [error, setError] = useState<string | null>(null)
  const [isPending, setIsPending] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const email = String(form.get('email') ?? '').trim()
    const password = String(form.get('password') ?? '')
    const name = String(form.get('name') ?? '').trim()

    setError(null)
    setIsPending(true)

    const result =
      mode === 'sign-in'
        ? await authClient.signIn.email({ email, password })
        : await authClient.signUp.email({ email, password, name })

    setIsPending(false)

    if (result.error) {
      setError(copy.failure)
      return
    }

    router.push('/dashboard')
    router.refresh()
  }

  return (
    <main className="flex min-h-svh flex-col justify-center bg-background px-6 py-10">
      <div className="mx-auto w-full max-w-sm">
        <h1 className="text-balance text-2xl font-semibold text-foreground">
          {copy.title}
        </h1>

        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
          {mode === 'sign-up' && (
            <div className="flex flex-col gap-2">
              <Label className="text-foreground" htmlFor="name">Name</Label>
              <Input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                className="h-11 border-border bg-card text-base text-foreground"
              />
            </div>
          )}

          <div className="flex flex-col gap-2">
            <Label className="text-foreground" htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              required
              className="h-11 border-border bg-card text-base text-foreground"
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label className="text-foreground" htmlFor="password">Password</Label>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete={mode === 'sign-in' ? 'current-password' : 'new-password'}
              minLength={8}
              required
              className="h-11 border-border bg-card text-base text-foreground"
            />
          </div>

          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}

          <Button type="submit" disabled={isPending} className="h-12 w-full text-base">
            {isPending ? 'Please wait...' : copy.submit}
          </Button>
        </form>

        <p className="mt-6 text-sm text-muted-foreground">
          {copy.switchPrompt}{' '}
          <Link
            href={copy.switchHref}
            className="inline-flex min-h-11 items-center font-medium text-foreground underline underline-offset-4"
          >
            {copy.switchLabel}
          </Link>
        </p>
      </div>
    </main>
  )
}
