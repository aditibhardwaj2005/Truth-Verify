export default function AnalysisResult({ result }) {
  const getScoreColor = (score) => {
    if (score >= 70) return '#10b981'
    if (score >= 40) return '#f59e0b'
    return '#ef4444'
  }

  const getVerdictStyle = (verdict) => {
    if (verdict.includes('Likely Fake')) return 'bg-red-50 text-red-700 border border-red-200'
    if (verdict.includes('Possibly Fake')) return 'bg-amber-50 text-amber-700 border border-amber-200'
    return 'bg-emerald-50 text-emerald-700 border border-emerald-200'
  }

  const scoreColor = getScoreColor(result.score)

  return (
    <div className="space-y-5 animate-in fade-in slide-in-from-bottom-2 duration-400">
      <div className="apple-card p-7">
        <h2 className="text-lg font-semibold text-foreground mb-5">Analysis Results</h2>

        <div className="grid md:grid-cols-2 gap-5 mb-5">
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2">Confidence Score</p>
            <div className="text-5xl font-bold tabular-nums" style={{ color: scoreColor }}>
              {result.score}%
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2">Verdict</p>
            <div className={`inline-block px-3 py-2 rounded-xl text-sm font-semibold ${getVerdictStyle(result.verdict)}`}>
              {result.verdict}
            </div>
          </div>
        </div>

        <div className="h-px bg-border/60 mb-5" />

        <div>
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2">Explanation</p>
          <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap">
            {result.explanation}
          </p>
        </div>
      </div>
    </div>
  )
}