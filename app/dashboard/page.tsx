import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import { SignOutButton } from '@/components/sign-out-button'

export default async function DashboardPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) redirect('/sign-in')

  return (
    <main className="flex min-h-svh flex-col gap-8 bg-background px-6 py-10">
      <header className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm text-muted-foreground">Signed in as</p>
          <p className="truncate text-base font-medium text-foreground">
            {session.user.email}
          </p>
        </div>
        <SignOutButton />
      </header>
      <section>
        <h1 className="text-balance text-2xl font-semibold text-foreground">
          Welcome, {session.user.name}
        </h1>
      </section>
    </main>
  )
}
