import { useEffect, useState } from 'react'

type Project = { id: number; title: string; summary: string; stack: string }

export default function App() {
  const [projects, setProjects] = useState<Project[]>([])
  const [status, setStatus] = useState('Loading projects…')

  useEffect(() => {
    fetch('/api/projects')
      .then(r => { if (!r.ok) throw new Error(); return r.json() })
      .then((data: Project[]) => { setProjects(data); setStatus('') })
      .catch(() => setStatus('The backend is not reachable yet. Refresh in a moment.'))
  }, [])

  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-orange-100 px-6 py-16 text-purple-950">
      <div className="mx-auto max-w-4xl">
        <p className="font-semibold">✿ Priyanka · final-year computer engineering</p>
        <h1 className="mt-4 font-serif text-5xl">Hi, I’m Priyanka. I make <em className="text-pink-700">thoughtful</em> things with code.</h1>
        <p className="mt-8">{status}</p>
        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map(p => (
            <article key={p.id} className="rounded-3xl bg-white/80 p-6 shadow-lg transition hover:-translate-y-2">
              <h2 className="font-serif text-2xl">{p.title}</h2>
              <p className="mt-2">{p.summary}</p>
              <p className="mt-4 text-sm font-semibold text-pink-700">{p.stack}</p>
            </article>
          ))}
        </div>
      </div>
    </main>
  )
}
