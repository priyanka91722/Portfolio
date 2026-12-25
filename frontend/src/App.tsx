import { useEffect, useState } from 'react'

type Project = { id: number; title: string; summary: string; stack: string; period: string }
type Experience = { id: number; role: string; org: string; period: string; detail: string }
type Skill = { id: number; category: string; items: string }

const get = async <T,>(path: string): Promise<T> => {
  const r = await fetch(path)
  if (!r.ok) throw new Error(path)
  return r.json()
}
const card = 'rounded-3xl bg-white/80 p-6 shadow-lg transition hover:-translate-y-1'
const heading = 'mt-16 mb-6 font-serif text-3xl'

export default function App() {
  const [projects, setProjects] = useState<Project[]>([])
  const [experience, setExperience] = useState<Experience[]>([])
  const [skills, setSkills] = useState<Skill[]>([])
  const [picked, setPicked] = useState('')
  const [status, setStatus] = useState('Loading…')

  useEffect(() => {
    Promise.all([get<Project[]>('/api/projects'), get<Experience[]>('/api/experience'), get<Skill[]>('/api/skills')])
      .then(([p, e, s]) => { setProjects(p); setExperience(e); setSkills(s); setStatus('') })
      .catch(() => setStatus('The backend is not reachable yet. Refresh in a moment.'))
  }, [])

  const uses = (p: Project) => !picked || p.stack.split(', ').includes(picked)
  const filters = ['Java', 'Python', 'React.js', 'Node.js', 'MongoDB', 'PostgreSQL']

  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-orange-100 px-6 py-16 text-purple-950">
      <div className="mx-auto max-w-4xl">
        <p className="font-semibold">✿ Priyanka Chavan · Mumbai</p>
        <h1 className="mt-4 font-serif text-5xl">Hi, I’m Priyanka. I make <em className="text-pink-700">thoughtful</em> things with code.</h1>
        <p className="mt-4 max-w-2xl text-lg">Computer Engineering student with hands-on experience in full-stack development and Java through internships, academic projects and open source contributions. Focused on backend development and building web applications.</p>
        <p className="mt-4 font-semibold">B.E. Computer Engineering, St. Francis Institute of Technology, 2023 – 2027 · CGPA 8.71</p>
        <p className="mt-4 flex flex-wrap gap-4 font-semibold text-pink-700">
          <a href="mailto:priyankachavan220406@gmail.com">Email</a>
          <a href="https://linkedin.com/in/priyankachavan220406">LinkedIn</a>
          <a href="https://github.com/priyanka91722">GitHub</a>
        </p>
        <p className="mt-8">{status}</p>

        <h2 className={heading}>Projects</h2>
        <div className="mb-6 flex flex-wrap gap-2">
          {filters.map(f => (
            <button key={f} aria-pressed={picked === f} onClick={() => setPicked(picked === f ? '' : f)}
              className={`cursor-pointer rounded-full px-4 py-2 font-semibold ${picked === f ? 'bg-pink-700 text-white' : 'bg-white/80'}`}>{f}</button>
          ))}
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {projects.filter(uses).map(p => (
            <article key={p.id} className={card}>
              <h3 className="font-serif text-2xl">{p.title}</h3>
              <p className="text-sm">{p.period}</p>
              <p className="mt-2">{p.summary}</p>
              <p className="mt-4 text-sm font-semibold text-pink-700">{p.stack}</p>
            </article>
          ))}
        </div>

        <h2 className={heading}>Experience</h2>
        <div className="space-y-4">
          {experience.map(e => (
            <article key={e.id} className={card}>
              <h3 className="font-serif text-xl">{e.role}</h3>
              <p className="text-sm font-semibold">{e.org} · {e.period}</p>
              <p className="mt-2">{e.detail}</p>
            </article>
          ))}
        </div>

        <h2 className={heading}>Skills</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {skills.map(s => (
            <div key={s.id} className={card}><h3 className="font-serif text-xl">{s.category}</h3><p className="mt-2">{s.items}</p></div>
          ))}
        </div>
      </div>
    </main>
  )
}
