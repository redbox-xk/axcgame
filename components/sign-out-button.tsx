'use client'

import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { authClient } from '@/lib/auth-client'

export function SignOutButton() {
  const router = useRouter()

  async function handleSignOut() {
    await authClient.signOut()
    router.push('/sign-in')
    router.refresh()
  }

  return (
    <Button
      type="button"
      variant="outline"
      onClick={handleSignOut}
      className="h-11 min-w-11 px-5 text-base"
    >
      Sign out
    </Button>
  )
}
