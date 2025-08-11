import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/10 mt-16">
      <div className="container py-10 text-sm text-zinc-400">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="text-white font-semibold">AI Creative Studio</div>
            <p className="mt-3">Design systems, content automation and generative campaigns—delivered safely and at scale.</p>
          </div>
          <div>
            <div className="text-white font-semibold">Services</div>
            <ul className="mt-3 space-y-2">
              <li><Link href="#services">AI Strategy & Governance</Link></li>
              <li><Link href="#services">Generative Video & Design</Link></li>
              <li><Link href="#services">Content Automation</Link></li>
              <li><Link href="#services">Experimentation & CRO</Link></li>
            </ul>
          </div>
          <div>
            <div className="text-white font-semibold">Company</div>
            <ul className="mt-3 space-y-2">
              <li><Link href="/terms">Terms</Link></li>
              <li><Link href="/privacy">Privacy</Link></li>
            </ul>
          </div>
          <div>
            <div className="text-white font-semibold">Get in touch</div>
            <p className="mt-3">hello@example.com</p>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
          <p>© {new Date().getFullYear()} AI Creative Studio. All rights reserved.</p>
          <p className="text-xs">Built with Next.js • Security-first</p>
        </div>
      </div>
    </footer>
  )
}
