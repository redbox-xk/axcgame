'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Lock } from 'lucide-react'

export default function Login() {
  const router = useRouter()
  const [formData, setFormData] = useState({ walletId: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleLogin = async () => {
    if (!formData.walletId || !formData.password) {
      setError('Wallet ID and password required')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/wallet/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) throw new Error(data.error)

      localStorage.setItem('sessionToken', data.session.sessionToken)
      localStorage.setItem('walletId', data.session.walletId)
      router.push('/dashboard')
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-background text-foreground flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="card">
          <div className="text-center mb-6">
            <Lock className="w-8 h-8 text-primary mx-auto mb-4" />
            <h1 className="text-3xl font-bold mb-2">Login to Aurexia</h1>
            <p className="text-muted">Access your wallet and play</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold mb-2">Wallet ID</label>
              <input
                type="text"
                name="walletId"
                placeholder="AUR_..."
                value={formData.walletId}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-secondary text-foreground rounded-lg border border-border focus:border-primary outline-none transition"
              />
            </div>

            <div>
              <label className="block text-sm font-bold mb-2">Password</label>
              <input
                type="password"
                name="password"
                placeholder="Your password"
                value={formData.password}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-secondary text-foreground rounded-lg border border-border focus:border-primary outline-none transition"
              />
            </div>

            {error && <p className="text-error text-sm">{error}</p>}

            <button
              onClick={handleLogin}
              disabled={loading}
              className="w-full btn-primary py-3 rounded-lg font-bold disabled:opacity-50"
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>

            <p className="text-center text-muted text-sm">
              No wallet yet? <a href="/auth/signup" className="text-primary hover:underline">
                Create one
              </a>
            </p>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-muted text-sm mb-4">How to login:</p>
          <ol className="text-left text-muted text-sm space-y-2 bg-secondary/30 p-4 rounded-lg">
            <li>1. Have your Wallet ID from creation</li>
            <li>2. Remember your password (cannot be reset)</li>
            <li>3. Enter both to access your wallet</li>
          </ol>
        </div>
      </div>
    </main>
  )
}
