'use client'

import Link from 'next/link'
import { ShieldCheckIcon, BrainIcon, LockIcon, ZapIcon, CheckIcon } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <nav className="apple-nav sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 h-12 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <ShieldCheckIcon className="w-5 h-5 text-primary transition-transform group-hover:scale-105" />
            <span className="text-sm font-semibold text-foreground tracking-tight">TruthVerify</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Home</Link>
            <Link href="/detect" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Detect</Link>
            <Link href="/about" className="text-sm text-foreground font-medium transition-colors hover:text-primary">About</Link>
            <Link href="/contact" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Contact</Link>
          </div>
          <Link href="/detect" className="apple-btn text-sm">
            Try Now
          </Link>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-6 py-16">
        <div className="mb-14">
          <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-3">About</p>
          <h1 className="text-4xl font-semibold text-foreground mb-4 tracking-tight">Built to combat misinformation.</h1>
          <p className="text-lg text-muted-foreground leading-relaxed font-normal">
            In a world where false information spreads in seconds, TruthVerify gives you the tools to separate fact from fiction.
          </p>
        </div>

        <div className="space-y-6">
          <div className="apple-card p-8">
            <h2 className="text-xl font-semibold text-foreground mb-3">Our Mission</h2>
            <p className="text-muted-foreground leading-relaxed text-sm">
              TruthVerify is dedicated to combating the spread of misinformation and fake news. We leverage cutting-edge AI technology to help users verify information credibility and make informed decisions. Our mission is to build a more informed and trustworthy information ecosystem — one analysis at a time.
            </p>
          </div>

          <div className="apple-card p-8">
            <h2 className="text-xl font-semibold text-foreground mb-6">How It Works</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  icon: BrainIcon,
                  color: 'text-blue-500',
                  bg: 'bg-blue-50',
                  label: 'AI Analysis',
                  desc: 'Advanced machine learning models analyze text for linguistic patterns, emotional manipulation, and factual inconsistencies.',
                },
                {
                  icon: LockIcon,
                  color: 'text-emerald-500',
                  bg: 'bg-emerald-50',
                  label: 'Privacy First',
                  desc: 'Your data is processed securely and never stored or shared with third parties. Zero retention policy.',
                },
                {
                  icon: ZapIcon,
                  color: 'text-amber-500',
                  bg: 'bg-amber-50',
                  label: 'Real-Time Results',
                  desc: 'Get instant credibility scores and detailed analysis in seconds, powered by Google Gemini.',
                },
                {
                  icon: ShieldCheckIcon,
                  color: 'text-purple-500',
                  bg: 'bg-purple-50',
                  label: 'High Accuracy',
                  desc: 'Continuously trained on verified datasets to improve detection accuracy over time.',
                },
              ].map(({ icon: Icon, color, bg, label, desc }) => (
                <div key={label} className="flex gap-4">
                  <div className={`inline-flex p-2.5 rounded-xl ${bg} flex-shrink-0 h-fit`}>
                    <Icon className={`w-4 h-4 ${color}`} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-sm mb-1">{label}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="apple-card p-8">
            <h2 className="text-xl font-semibold text-foreground mb-5">Why TruthVerify?</h2>
            <ul className="space-y-3">
              {[
                'Powered by advanced Google Gemini AI technology',
                'Comprehensive credibility scoring system (0–100)',
                'Detailed risk assessments and personalized recommendations',
                'Clean, intuitive interface for effortless analysis',
                'Completely free and accessible to everyone',
                'No account or sign-up required',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckIcon className="w-3 h-3 text-primary" />
                  </div>
                  <span className="text-sm text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>

      <footer className="border-t border-border/60 py-10 px-6 mt-8">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <ShieldCheckIcon className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold text-foreground">TruthVerify</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/detect" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Detect</Link>
            <Link href="/contact" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Contact</Link>
          </div>
          <p className="text-xs text-muted-foreground">© 2025 TruthVerify. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}