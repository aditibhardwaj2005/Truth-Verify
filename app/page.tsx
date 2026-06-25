'use client'

import Link from 'next/link'
import { ShieldCheckIcon, BrainIcon, ZapIcon, BarChart3Icon, ArrowRightIcon, CheckIcon } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <nav className="apple-nav sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 h-12 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <ShieldCheckIcon className="w-5 h-5 text-primary transition-transform group-hover:scale-105" />
            <span className="text-sm font-semibold text-foreground tracking-tight">TruthVerify</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm text-foreground font-medium transition-colors hover:text-primary">Home</Link>
            <Link href="/detect" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Detect</Link>
            <Link href="/about" className="text-sm text-muted-foreground transition-colors hover:text-foreground">About</Link>
            <Link href="/contact" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Contact</Link>
          </div>
          <Link href="/detect" className="apple-btn text-sm">
            Try Now
          </Link>
        </div>
      </nav>

      <section className="gradient-hero pt-28 pb-24 text-center px-6">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 bg-primary/8 text-primary border border-primary/20 rounded-full px-4 py-1.5 text-xs font-medium mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Powered by Google Gemini AI
          </div>
          <h1 className="text-5xl sm:text-6xl font-semibold text-foreground tracking-tight leading-tight">
            Verify truth.<br />
            <span className="text-primary">Fight misinformation.</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed font-normal">
            TruthVerify uses advanced AI to detect fake news and misinformation in real-time — giving you credibility scores and detailed explanations instantly.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
            <Link href="/detect" className="apple-btn text-sm px-6 py-3 flex items-center gap-2">
              Start Analyzing
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
            <Link href="/about" className="apple-btn-ghost text-sm px-6 py-3">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 border-t border-border/60">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-semibold text-foreground mb-3">Why TruthVerify</h2>
            <p className="text-muted-foreground text-base max-w-md mx-auto">Everything you need to evaluate the credibility of any piece of content.</p>
          </div>

          <div className="grid md:grid-cols-4 gap-5">
            {[
              {
                icon: BrainIcon,
                label: 'AI-Powered',
                desc: 'Advanced machine learning trained on millions of verified articles.',
                color: 'text-blue-500',
                bg: 'bg-blue-50',
              },
              {
                icon: ZapIcon,
                label: 'Instant Results',
                desc: 'Real-time analysis delivered in seconds, not minutes.',
                color: 'text-amber-500',
                bg: 'bg-amber-50',
              },
              {
                icon: ShieldCheckIcon,
                label: 'Secure & Private',
                desc: 'Your data is never stored, shared, or used for training.',
                color: 'text-emerald-500',
                bg: 'bg-emerald-50',
              },
              {
                icon: BarChart3Icon,
                label: 'Detailed Reports',
                desc: 'Credibility scores, risk factors, and recommendations.',
                color: 'text-purple-500',
                bg: 'bg-purple-50',
              },
            ].map(({ icon: Icon, label, desc, color, bg }) => (
              <div key={label} className="apple-card p-6 group cursor-default">
                <div className={`inline-flex p-3 rounded-2xl ${bg} mb-4 transition-transform group-hover:scale-105`}>
                  <Icon className={`w-5 h-5 ${color}`} />
                </div>
                <h3 className="font-semibold text-foreground text-sm mb-1.5">{label}</h3>
                <p className="text-muted-foreground text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="apple-card p-12 text-center" style={{ background: 'linear-gradient(135deg, oklch(0.97 0.02 262) 0%, oklch(0.99 0 0) 100%)' }}>
            <h2 className="text-3xl font-semibold text-foreground mb-3">Ready to fight misinformation?</h2>
            <p className="text-muted-foreground mb-8 text-base">Join thousands of users who rely on TruthVerify every day.</p>
            <ul className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm text-muted-foreground mb-8">
              {['Free to use', 'No sign-up required', 'Instant results'].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckIcon className="w-4 h-4 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
            <Link href="/detect" className="apple-btn text-sm px-8 py-3 inline-flex items-center gap-2">
              Start Analyzing
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-border/60 py-10 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <ShieldCheckIcon className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold text-foreground">TruthVerify</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/detect" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Detect</Link>
            <Link href="/about" className="text-xs text-muted-foreground hover:text-foreground transition-colors">About</Link>
            <Link href="/contact" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Contact</Link>
          </div>
          <p className="text-xs text-muted-foreground">© 2025 TruthVerify. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}