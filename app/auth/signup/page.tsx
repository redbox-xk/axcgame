'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Download } from 'lucide-react'

export default function SignUp() {
  const router = useRouter()
  const [formData, setFormData] = useState({ email: '', username: '', password: '' })
  const [step, setStep] = useState(1)
  const [walletData, setWalletData] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleCreate = async () => {
    if (!formData.email || !formData.username || !formData.password) {
      setError('All fields required')
      return
    }

    if (formData.password.length < 12) {
      setError('Password must be at least 12 characters')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/wallet/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) throw new Error(data.error)

      setWalletData(data)
      setStep(2)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const downloadKeyFile = () => {
    const keyData = {
      walletId: walletData.wallet.id,
      address: walletData.wallet.address,
      encryptedPrivateKey: walletData.privateKeyEncrypted,
      keyDerivation: walletData.keyDerivation,
      createdAt: new Date().toISOString(),
      warning: 'KEEP THIS FILE SAFE. Never share it. You will need your password to decrypt your private key.',
    }

    const element = document.createElement('a')
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(JSON.stringify(keyData, null, 2)))
    element.setAttribute('download', `aurexia-wallet-${walletData.wallet.id}.json`)
    element.style.display = 'none'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <main className="min-h-screen bg-background text-foreground flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {step === 1 ? (
          <div className="card">
            <h1 className="text-3xl font-bold mb-2">Create Wallet</h1>
            <p className="text-muted mb-6">Join Aurexia and start earning AXC</p>

            <div className="space-y-4">
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-secondary text-foreground rounded-lg border border-border focus:border-primary outline-none transition"
              />

              <input
                type="text"
                name="username"
                placeholder="Username"
                value={formData.username}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-secondary text-foreground rounded-lg border border-border focus:border-primary outline-none transition"
              />

              <input
                type="password"
                name="password"
                placeholder="Password (min 12 characters)"
                value={formData.password}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-secondary text-foreground rounded-lg border border-border focus:border-primary outline-none transition"
              />

              {error && <p className="text-error text-sm">{error}</p>}

              <button
                onClick={handleCreate}
                disabled={loading}
                className="w-full btn-primary py-3 rounded-lg font-bold disabled:opacity-50"
              >
                {loading ? 'Creating...' : 'Create Wallet'}
              </button>

              <p className="text-center text-muted text-sm">
                Have an account? <a href="/auth/login" className="text-primary hover:underline">
                  Login here
                </a>
              </p>
            </div>
          </div>
        ) : (
          <div className="card">
            <div className="text-center mb-6">
              <div className="inline-block p-3 bg-success/20 rounded-full mb-4">
                <Download className="w-6 h-6 text-success" />
              </div>
              <h1 className="text-3xl font-bold mb-2">Wallet Created!</h1>
              <p className="text-muted">Your ID: {walletData.wallet.id}</p>
            </div>

            <div className="bg-secondary/50 rounded-lg p-4 mb-6">
              <p className="text-sm text-muted mb-2">Wallet Address:</p>
              <p className="font-mono text-xs break-all text-primary">{walletData.wallet.address}</p>
            </div>

            <div className="bg-error/10 border border-error/50 rounded-lg p-4 mb-6">
              <p className="text-sm font-bold text-error mb-2">Important:</p>
              <ul className="text-xs text-muted space-y-1">
                <li>• Download your key file now</li>
                <li>• Store it in a safe place</li>
                <li>• Never share your password or key file</li>
                <li>• You cannot recover a lost wallet</li>
              </ul>
            </div>

            <button onClick={downloadKeyFile} className="w-full btn-primary py-3 rounded-lg font-bold mb-4">
              Download Key File
            </button>

            <button
              onClick={() => router.push('/auth/login')}
              className="w-full btn-secondary py-3 rounded-lg font-bold"
            >
              Continue to Login
            </button>
          </div>
        )}
      </div>
    </main>
  )
}
