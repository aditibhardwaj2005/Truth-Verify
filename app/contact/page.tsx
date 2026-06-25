'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ShieldCheckIcon, MailIcon, CheckCircleIcon } from 'lucide-react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setFormData({ name: '', email: '', message: '' })
    setTimeout(() => setSubmitted(false), 4000)
  }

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
            <Link href="/about" className="text-sm text-muted-foreground transition-colors hover:text-foreground">About</Link>
            <Link href="/contact" className="text-sm text-foreground font-medium transition-colors hover:text-primary">Contact</Link>
          </div>
          <Link href="/detect" className="apple-btn text-sm">
            Try Now
          </Link>
        </div>
      </nav>

      <main className="max-w-xl mx-auto px-6 py-16">
        <div className="mb-10">
          <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-3">Contact</p>
          <h1 className="text-4xl font-semibold text-foreground mb-3 tracking-tight">Get in Touch</h1>
          <p className="text-muted-foreground text-base leading-relaxed">
            Have questions or feedback? We'd love to hear from you.
          </p>
        </div>

        <div className="apple-card p-8">
          {submitted && (
            <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-2xl">
              <div className="flex items-start gap-3">
                <CheckCircleIcon className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-emerald-800">Message sent!</p>
                  <p className="text-xs text-emerald-700 mt-0.5">We've received your message and will get back to you soon.</p>
                </div>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="name" className="block text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                required
                className="w-full px-4 py-3 rounded-xl border border-border bg-secondary/40 text-foreground placeholder:text-muted-foreground/60 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
                className="w-full px-4 py-3 rounded-xl border border-border bg-secondary/40 text-foreground placeholder:text-muted-foreground/60 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="How can we help you?"
                required
                rows={5}
                className="w-full px-4 py-3 rounded-xl border border-border bg-secondary/40 text-foreground placeholder:text-muted-foreground/60 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all resize-none"
              />
            </div>

            <button
              type="submit"
              className="apple-btn w-full flex items-center justify-center gap-2 text-sm py-3"
            >
              <MailIcon className="w-4 h-4" />
              Send Message
            </button>
          </form>
        </div>

        <div className="mt-8 apple-card p-6 flex items-start gap-4">
          <div className="inline-flex p-2.5 rounded-xl bg-blue-50 flex-shrink-0">
            <MailIcon className="w-4 h-4 text-blue-500" />
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground mb-0.5">Prefer email?</p>
            <p className="text-xs text-muted-foreground">
              Reach us directly at{' '}
              <a href="mailto:hello@truthverify.ai" className="text-primary hover:underline">
                hello@truthverify.ai
              </a>
            </p>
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
            <Link href="/about" className="text-xs text-muted-foreground hover:text-foreground transition-colors">About</Link>
          </div>
          <p className="text-xs text-muted-foreground">© 2025 TruthVerify. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}