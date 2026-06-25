'use client'

import { useState } from 'react'
import { Textarea } from '@/components/ui/textarea'
import Link from 'next/link'
import {
  ShieldCheckIcon,
  AlertCircleIcon,
  CheckCircleIcon,
  XCircleIcon,
  LoaderIcon,
  ArrowRightIcon,
  SparklesIcon,
} from 'lucide-react'

interface AnalysisResult {
  credibilityScore: number
  verdict: string
  reasoning: string
  risks: string[]
  recommendations: string[]
}

function ScoreDisplay({ score }: { score: number }) {
  const color =
    score >= 70
      ? 'oklch(0.55 0.18 145)'
      : score >= 40
      ? 'oklch(0.75 0.18 75)'
      : 'oklch(0.60 0.22 25)'

  const label = score >= 70 ? 'Credible' : score >= 40 ? 'Uncertain' : 'Suspicious'

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="relative w-24 h-24 rounded-full flex items-center justify-center"
        style={{
          background: `conic-gradient(${color} ${score}%, oklch(0.93 0 0) 0)`,
        }}
      >
        <div className="absolute inset-2 bg-card rounded-full flex items-center justify-center">
          <span className="text-xl font-bold text-foreground">{score}</span>
        </div>
      </div>
      <span
        className="text-xs font-semibold uppercase tracking-widest"
        style={{ color }}
      >
        {label}
      </span>
    </div>
  )
}

export default function DetectPage() {
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [error, setError] = useState('')

  const handleAnalyze = async () => {
    if (!text.trim()) {
      setError('Please enter text to analyze')
      return
    }

    setLoading(true)
    setError('')
    setResult(null)

    try {
      const response = await fetch('/api/gemini/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      })

      if (!response.ok) {
        throw new Error('Analysis failed')
      }

      const data = await response.json()
      setResult(data)
    } catch (err) {
      setError('Failed to analyze text. Please try again.')
    } finally {
      setLoading(false)
    }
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
            <Link href="/detect" className="text-sm text-foreground font-medium transition-colors hover:text-primary">Detect</Link>
            <Link href="/about" className="text-sm text-muted-foreground transition-colors hover:text-foreground">About</Link>
            <Link href="/contact" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Contact</Link>
          </div>
          <Link href="/detect" className="apple-btn text-sm">
            Try Now
          </Link>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-16">
        <div className="mb-10">
          <h1 className="text-4xl font-semibold text-foreground mb-2 tracking-tight">Analyze Content</h1>
          <p className="text-muted-foreground text-base">Paste any URL, text, or news article to get an instant credibility assessment.</p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3 space-y-4">
            <div className="apple-card p-6">
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">
                Content to Analyze
              </label>
              <Textarea
                placeholder="Paste news content, an article, a URL, or any text you want to verify..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="min-h-56 bg-transparent border-0 text-foreground placeholder:text-muted-foreground/60 resize-none focus-visible:ring-0 focus-visible:ring-offset-0 p-0 text-sm leading-relaxed"
              />
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-border/60">
                <span className="text-xs text-muted-foreground">{text.length} characters</span>
                <button
                  onClick={handleAnalyze}
                  disabled={loading}
                  className="apple-btn flex items-center gap-2 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <LoaderIcon className="w-4 h-4 animate-spin" />
                      Analyzing…
                    </>
                  ) : (
                    <>
                      <SparklesIcon className="w-4 h-4" />
                      Analyze
                    </>
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-2xl text-sm text-red-700">
                <XCircleIcon className="w-4 h-4 flex-shrink-0" />
                {error}
              </div>
            )}

            {!result && !loading && (
              <div className="apple-card p-6 text-center text-muted-foreground">
                <SparklesIcon className="w-8 h-8 mx-auto mb-3 opacity-30" />
                <p className="text-sm">Your analysis results will appear here</p>
              </div>
            )}

            {result && (
              <div className="apple-card p-6 space-y-5 animate-in fade-in slide-in-from-bottom-2 duration-500">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-1">Verdict</p>
                    <p className="text-base font-semibold text-foreground">{result.verdict}</p>
                  </div>
                  <ScoreDisplay score={result.credibilityScore} />
                </div>

                <div className="h-px bg-border/60" />

                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2">Analysis</p>
                  <p className="text-sm text-foreground leading-relaxed">{result.reasoning}</p>
                </div>

                {result.risks.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2">Risk Factors</p>
                    <ul className="space-y-1.5">
                      {result.risks.map((risk, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                          <AlertCircleIcon className="w-3.5 h-3.5 text-amber-500 flex-shrink-0 mt-0.5" />
                          {risk}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {result.recommendations.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2">Recommendations</p>
                    <ul className="space-y-1.5">
                      {result.recommendations.map((rec, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                          <CheckCircleIcon className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                          {rec}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="lg:col-span-2 space-y-4">
            <div className="apple-card p-5">
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">How It Works</h3>
              <ul className="space-y-3">
                {[
                  { step: '1', label: 'Paste your content', desc: 'Any text, URL, or article' },
                  { step: '2', label: 'AI Analysis', desc: 'Gemini AI checks for patterns' },
                  { step: '3', label: 'Get your score', desc: 'Credibility score + breakdown' },
                ].map(({ step, label, desc }) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-primary text-white text-xs font-semibold flex items-center justify-center flex-shrink-0 mt-0.5">
                      {step}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-foreground">{label}</p>
                      <p className="text-xs text-muted-foreground">{desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="apple-card p-5">
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">Score Guide</h3>
              <ul className="space-y-2">
                <li className="flex items-center gap-3 text-xs">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 flex-shrink-0" />
                  <span className="text-foreground font-medium">70–100</span>
                  <span className="text-muted-foreground">Credible content</span>
                </li>
                <li className="flex items-center gap-3 text-xs">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500 flex-shrink-0" />
                  <span className="text-foreground font-medium">40–69</span>
                  <span className="text-muted-foreground">Uncertain — verify further</span>
                </li>
                <li className="flex items-center gap-3 text-xs">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500 flex-shrink-0" />
                  <span className="text-foreground font-medium">0–39</span>
                  <span className="text-muted-foreground">Likely misinformation</span>
                </li>
              </ul>
            </div>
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
            <Link href="/" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Home</Link>
            <Link href="/about" className="text-xs text-muted-foreground hover:text-foreground transition-colors">About</Link>
            <Link href="/contact" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Contact</Link>
          </div>
          <p className="text-xs text-muted-foreground">© 2025 TruthVerify. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}