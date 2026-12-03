export const metadata = {
  title: 'About Aurexia - Web3 Gaming Platform',
  description: 'Learn about Aurexia, the next-generation Web3 gaming platform with real blockchain integration and live multiplayer battles.',
}

export default function About() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="max-w-4xl mx-auto px-6 py-20">
        <h1 className="text-5xl font-bold mb-8">About Aurexia</h1>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-4">Vision</h2>
          <p className="text-lg text-muted mb-4">
            Aurexia is pioneering the future of Web3 gaming by combining competitive esports with blockchain technology. Our platform enables true ownership of digital assets and real earning opportunities through skillful gameplay.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-4">Our Technology</h2>
          <p className="text-lg text-muted mb-4">
            Built on Aurexia Chain, our proprietary blockchain infrastructure processes live transactions, matches, and rewards in real-time. Every action is cryptographically verified and permanently recorded.
          </p>
          <ul className="list-disc list-inside space-y-2 text-muted">
            <li>Real-time wallet generation and key management</li>
            <li>Live blockchain transaction processing</li>
            <li>Intelligent matchmaking algorithms</li>
            <li>NFT-based character ownership</li>
            <li>Direct AXC token rewards</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-4">Features</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="card">
              <h3 className="text-xl font-bold mb-2">Live Wallet System</h3>
              <p className="text-muted">Create your wallet with a secure password. Download your encrypted private key and manage your AXC tokens directly.</p>
            </div>
            <div className="card">
              <h3 className="text-xl font-bold mb-2">1v1 & 3v3 Battles</h3>
              <p className="text-muted">Real-time matchmaking pairs you with opponents of similar skill. Win matches and earn AXC rewards.</p>
            </div>
            <div className="card">
              <h3 className="text-xl font-bold mb-2">Character Evolution</h3>
              <p className="text-muted">Grow your characters from babies to legends. Unlock new abilities as they age and level up.</p>
            </div>
            <div className="card">
              <h3 className="text-xl font-bold mb-2">Training System</h3>
              <p className="text-muted">Accessible to all players. Practice against AI opponents at any difficulty level.</p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4">The Aurexia Chain</h2>
          <p className="text-lg text-muted">
            Our custom blockchain ensures every transaction is secure, fast, and transparent. All in-game actions are recorded on-chain, giving you complete ownership and control of your digital assets.
          </p>
        </section>
      </div>
    </main>
  )
}
