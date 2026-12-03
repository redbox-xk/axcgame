export const metadata = {
  title: 'Privacy Policy - Aurexia',
  description: 'Aurexia privacy policy and data protection information.',
}

export default function Privacy() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="max-w-4xl mx-auto px-6 py-20">
        <h1 className="text-5xl font-bold mb-8">Privacy Policy</h1>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">1. Information We Collect</h2>
          <p className="text-muted mb-4">
            We collect information you voluntarily provide when creating a wallet or account:
          </p>
          <ul className="list-disc list-inside space-y-2 text-muted">
            <li>Email address</li>
            <li>Wallet address and ID</li>
            <li>Game statistics and match history</li>
            <li>Transaction records on the blockchain</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">2. How We Use Your Information</h2>
          <p className="text-muted mb-4">
            Your information is used solely to:
          </p>
          <ul className="list-disc list-inside space-y-2 text-muted">
            <li>Operate and maintain your account</li>
            <li>Process transactions and rewards</li>
            <li>Facilitate matchmaking and gameplay</li>
            <li>Prevent fraud and abuse</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">3. Data Security</h2>
          <p className="text-muted">
            Private keys are encrypted using AES-256-GCM and never stored in plaintext. You maintain sole custody of your private key. All sensitive data is encrypted in transit using TLS 1.3.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">4. Blockchain Transparency</h2>
          <p className="text-muted">
            All transactions on Aurexia Chain are public and transparent. Wallet addresses and transaction history are visible to anyone but do not reveal personal identity information.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">5. Third-Party Sharing</h2>
          <p className="text-muted">
            We do not sell or share your personal information with third parties. We only share data when required by law.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">6. Your Rights</h2>
          <p className="text-muted mb-4">
            You have the right to:
          </p>
          <ul className="list-disc list-inside space-y-2 text-muted">
            <li>Delete your account</li>
            <li>Export your transaction history</li>
            <li>Control your private key and assets</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">7. Changes to This Policy</h2>
          <p className="text-muted">
            We may update this privacy policy. The latest version is always available on our website.
          </p>
        </section>
      </div>
    </main>
  )
}
