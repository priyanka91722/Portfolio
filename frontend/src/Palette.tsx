import { useEffect, useState } from 'react'

type Result = { hits: { id: number; title: string; score: number; snippet: string }[]; dbMs: number; sql: string }

export default function Palette({ close }: { close: () => void }) {
  const [q, setQ] = useState('')
  const [result, setResult] = useState<Result>()
  const [total, setTotal] = useState(0)
  const [error, setError] = useState(false)

  useEffect(() => {
    const abort = new AbortController()
    const timer = setTimeout(async () => {
      const start = performance.now()
      try {
        const r = await fetch(`/api/search?q=${encodeURIComponent(q)}`, { signal: abort.signal })
        if (!r.ok) throw new Error()
        setResult(await r.json()); setTotal(performance.now() - start); setError(false)
      } catch { if (!abort.signal.aborted) setError(true) }
    }, 200)
    return () => { clearTimeout(timer); abort.abort() }
  }, [q])

  const jump = (id: string) => { close(); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }) }

  return (
    <div className="fixed inset-0 z-20 overflow-y-auto bg-purple-950/40 p-4 backdrop-blur-sm" onClick={close}>
      <div role="dialog" aria-label="Search" className="mx-auto mt-16 max-w-xl rounded-3xl bg-pink-50 p-5 shadow-2xl" onClick={e => e.stopPropagation()}>
        <input autoFocus aria-label="Search projects" value={q} onChange={e => setQ(e.target.value)} placeholder="Try java, ocr, attendance…"
          className="w-full rounded-full border-2 border-pink-300 bg-white px-5 py-3 outline-pink-600" />
        <div className="mt-3 flex flex-wrap gap-3 text-sm font-semibold text-pink-700">
          {['projects', 'experience', 'skills', 'github'].map(s => <button key={s} className="cursor-pointer capitalize" onClick={() => jump(s)}>{s}</button>)}
          <button className="ml-auto cursor-pointer" onClick={close}>Close (Esc)</button>
        </div>
        {error && <p className="mt-3">Search is unavailable right now.</p>}
        {!error && q && result && result.hits.length === 0 && <p className="mt-3">No matching project.</p>}
        {!error && q && result?.hits.map(h => (
          <button key={h.id} onClick={() => jump(`project-${h.id}`)} className="mt-3 block w-full cursor-pointer rounded-2xl bg-white p-4 text-left">
            <b>{h.title}</b> <span className="text-xs">score {h.score.toFixed(3)}</span>
            <span className="block text-sm">{h.snippet.split(/[[\]]/).map((part, i) => i % 2 ? <mark key={i} className="bg-pink-200">{part}</mark> : part)}</span>
          </button>
        ))}
        {!error && q && result && (
          <details className="mt-4 text-sm">
            <summary className="cursor-pointer font-semibold">Under the hood: database {result.dbMs.toFixed(1)} ms, round trip {total.toFixed(0)} ms</summary>
            <p className="mt-2">React, then nginx, then Spring Boot, then PostgreSQL.</p>
            <pre className="mt-2 overflow-x-auto rounded-2xl bg-white p-3 text-xs">{result.sql}</pre>
          </details>
        )}
      </div>
    </div>
  )
}
