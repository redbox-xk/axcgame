export const metadata = {
  title: 'Terms of Use - Aurexia',
  description: 'Aurexia Terms of Use and Service Agreement.',
}

export default function Terms() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="max-w-4xl mx-auto px-6 py-20">
        <h1 className="text-5xl font-bold mb-8">Terms of Use</h1>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
          <p className="text-muted">
            By using Aurexia, you agree to these Terms of Use. If you do not agree, do not use the platform.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">2. User Responsibilities</h2>
          <p className="text-muted mb-4">
            You are responsible for:
          </p>
          <ul className="list-disc list-inside space-y-2 text-muted">
            <li>Creating a strong password and keeping it secure</li>
            <li>Backing up and protecting your private key</li>
            <li>All activity on your account</li>
            <li>Complying with all applicable laws</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">3. Prohibited Activities</h2>
          <p className="text-muted mb-4">
            You may not:
          </p>
          <ul className="list-disc list-inside space-y-2 text-muted">
            <li>Use automated tools or bots</li>
            <li>Attempt to manipulate matches or rewards</li>
            <li>Share accounts or credentials</li>
            <li>Engage in harassment or abuse</li>
            <li>Violate any laws or regulations</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">4. Asset Ownership</h2>
          <p className="text-muted">
            You own the digital assets in your wallet. Aurexia does not control or have access to your private keys or assets. You are solely responsible for their security and management.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">5. Rewards and Payouts</h2>
          <p className="text-muted">
            AXC rewards are earned through legitimate gameplay and deposited directly to your wallet. Rewards are non-refundable and subject to network fees.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">6. Limitation of Liability</h2>
          <p className="text-muted">
            Aurexia is provided "as is" without warranties. We are not liable for losses, damages, or technical failures. Blockchain transactions are irreversible.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">7. Account Termination</h2>
          <p className="text-muted">
            We reserve the right to terminate accounts that violate these terms. You can delete your account at any time, but your blockchain transactions are permanent.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">8. Changes to Terms</h2>
          <p className="text-muted">
            We may modify these terms at any time. Continued use of the platform constitutes acceptance of updated terms.
          </p>
        </section>
      </div>
    </main>
  )
}
