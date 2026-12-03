export const metadata = {
  title: 'Contact Us - Aurexia',
  description: 'Get in touch with the Aurexia team.',
}

export default function Contact() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="max-w-4xl mx-auto px-6 py-20">
        <h1 className="text-5xl font-bold mb-8">Contact Us</h1>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <section>
            <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-primary mb-2">Email</h3>
                <p className="text-muted">support@aurexia.io</p>
              </div>
              <div>
                <h3 className="font-bold text-primary mb-2">Support</h3>
                <p className="text-muted">For technical issues and account help</p>
              </div>
              <div>
                <h3 className="font-bold text-primary mb-2">Business</h3>
                <p className="text-muted">business@aurexia.io</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-6">Resources</h2>
            <div className="space-y-4">
              <a href="/about" className="block text-primary hover:underline">
                About Us
              </a>
              <a href="/privacy" className="block text-primary hover:underline">
                Privacy Policy
              </a>
              <a href="/terms" className="block text-primary hover:underline">
                Terms of Use
              </a>
              <a href="https://docs.aurexia.io" className="block text-primary hover:underline">
                Documentation
              </a>
            </div>
          </section>
        </div>

        <section className="card">
          <h2 className="text-2xl font-bold mb-6">Report an Issue</h2>
          <p className="text-muted mb-4">
            Found a bug or have a security concern? Please email our security team at security@aurexia.io with details.
          </p>
        </section>

        <section className="card mt-8">
          <h2 className="text-2xl font-bold mb-6">Community</h2>
          <p className="text-muted mb-4">
            Join our community to discuss strategies, share experiences, and stay updated on platform developments.
          </p>
          <div className="space-y-2 text-muted">
            <p>Discord: discord.gg/aurexia</p>
            <p>Twitter: @aurexia_io</p>
            <p>GitHub: github.com/aurexia</p>
          </div>
        </section>
      </div>
    </main>
  )
}
