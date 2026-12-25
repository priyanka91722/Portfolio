import { useEffect, useState } from 'react'
import { MotionConfig, motion } from 'framer-motion'
import Palette from './Palette'
import { Ribbon, Scenery, Timeline } from './Motion'

type Project = { id: number; title: string; summary: string; stack: string; period: string }
type Experience = { id: number; role: string; org: string; period: string; detail: string }
type Skill = { id: number; category: string; items: string }

const get = async <T,>(path: string): Promise<T> => {
  const r = await fetch(path)
  if (!r.ok) throw new Error(path)
  return r.json()
}
type Repo = { name: string; html_url: string; language: string | null; pushed_at: string }
const rise = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: false, amount: 0.2 }, transition: { duration: 0.6 } }
const card = 'rounded-3xl bg-white/80 p-6 shadow-lg hover:shadow-2xl'
const heading = 'mt-16 mb-6 font-serif text-3xl'

export default function App() {
  const [projects, setProjects] = useState<Project[]>([])
  const [experience, setExperience] = useState<Experience[]>([])
  const [skills, setSkills] = useState<Skill[]>([])
  const [picked, setPicked] = useState('')
  const [status, setStatus] = useState('Loading…')

  const [repos, setRepos] = useState<Repo[]>([])
  const [open, setOpen] = useState(false)

  useEffect(() => {
    get<Repo[]>('/api/github').then(setRepos).catch(() => {})
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setOpen(o => !o) }
      if (e.key === 'Escape') setOpen(false)
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    Promise.all([get<Project[]>('/api/projects'), get<Experience[]>('/api/experience'), get<Skill[]>('/api/skills')])
      .then(([p, e, s]) => { setProjects(p); setExperience(e); setSkills(s); setStatus('') })
      .catch(() => setStatus('The backend is not reachable yet. Refresh in a moment.'))
  }, [])

  const uses = (p: Project) => !picked || p.stack.split(', ').includes(picked)
  const filters = ['Java', 'Python', 'React.js', 'Node.js', 'MongoDB', 'PostgreSQL']

  return (
    <MotionConfig reducedMotion="user">
    <main className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-orange-100 overflow-x-clip px-6 py-16 text-purple-950">
      <Scenery />
      <div className="relative mx-auto max-w-4xl">
        <p className="font-semibold">✿ Priyanka Chavan · Mumbai</p>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="mt-4 font-serif text-5xl">Hi, I’m Priyanka. I make <em className="text-pink-700">thoughtful</em> things with code.</motion.h1>
        <p className="mt-4 max-w-2xl text-lg">Computer Engineering student with hands-on experience in full-stack development and Java through internships, academic projects and open source contributions. Focused on backend development and building web applications.</p>
        <p className="mt-4 font-semibold">B.E. Computer Engineering, St. Francis Institute of Technology, 2023 – 2027</p>
        <p className="mt-4 flex flex-wrap gap-4 font-semibold text-pink-700">
          <a href="mailto:priyankachavan220406@gmail.com">Email</a>
          <a href="https://linkedin.com/in/priyankachavan220406">LinkedIn</a>
          <a href="https://github.com/priyanka91722">GitHub</a>
        </p>
        <p className="mt-8">{status}</p>

        <Ribbon words="Java ✿ Spring Boot ✿ React ✿ PostgreSQL" />
        <h2 id="projects" className={heading}>Projects</h2>
        <div className="mb-6 flex flex-wrap gap-2">
          {filters.map(f => (
            <button key={f} aria-pressed={picked === f} onClick={() => setPicked(picked === f ? '' : f)}
              className={`cursor-pointer rounded-full px-4 py-2 font-semibold ${picked === f ? 'bg-pink-700 text-white' : 'bg-white/80'}`}>{f}</button>
          ))}
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {projects.filter(uses).map((p, i) => (
            <motion.div key={p.id} id={`project-${p.id}`} layout {...rise} initial={{ opacity: 0, x: i % 2 ? 60 : -60, rotate: i % 2 ? 2 : -2 }} whileInView={{ opacity: 1, x: 0, rotate: 0 }} whileHover={{ y: -8 }}><article className={`${card} h-full`}>
              <h3 className="font-serif text-2xl">{p.title}</h3>
              <p className="text-sm">{p.period}</p>
              <p className="mt-2">{p.summary}</p>
              <p className="mt-4 text-sm font-semibold text-pink-700">{p.stack}</p>
            </article></motion.div>
          ))}
        </div>

        <Ribbon words="Build ✿ Learn ✿ Ship ✿ Repeat" reverse />
        <h2 id="experience" className={heading}>Experience</h2>
        <Timeline>
          {experience.map(e => (
            <motion.article key={e.id} {...rise} className={card}>
              <h3 className="font-serif text-xl">{e.role}</h3>
              <p className="text-sm font-semibold">{e.org} · {e.period}</p>
              <p className="mt-2">{e.detail}</p>
            </motion.article>
          ))}
        </Timeline>

        <h2 id="skills" className={heading}>Skills</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {skills.map(s => (
            <div key={s.id} className={card}><h3 className="font-serif text-xl">{s.category}</h3><p className="mt-2">{s.items}</p></div>
          ))}
        </div>
        <h2 id="github" className={heading}>Latest on GitHub</h2>
        {repos.length === 0 && <p>GitHub activity is not available right now.</p>}
        <div className="grid gap-4 sm:grid-cols-2">
          {repos.map(g => (
            <motion.a key={g.name} {...rise} href={g.html_url} className={card}>
              <h3 className="font-serif text-xl">{g.name}</h3>
              <p className="text-sm">{g.language ?? 'Mixed'} · updated {new Date(g.pushed_at).toLocaleDateString()}</p>
            </motion.a>
          ))}
        </div>
      </div>
    <button onClick={() => { setPicked(''); setOpen(true) }} className="fixed right-5 bottom-5 cursor-pointer rounded-full bg-pink-700 px-5 py-3 font-semibold text-white shadow-xl">Search · Ctrl+K</button>
    {open && <Palette close={() => setOpen(false)} />}
    </main>
    </MotionConfig>
  )
}
