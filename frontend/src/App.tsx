import { useEffect, useState } from 'react'
import { MotionConfig, motion } from 'framer-motion'
import Palette from './Palette'
import { Conveyor, Journey, Ribbon, Roles, Scenery, Station, type Stop } from './Motion'

type Project = { id: number; title: string; summary: string; stack: string; period: string }
type Skill = { id: number; category: string; items: string }

const get = async <T,>(path: string): Promise<T> => {
  const r = await fetch(path)
  if (!r.ok) throw new Error(path)
  return r.json()
}
type Repo = { name: string; html_url: string; language: string | null; pushed_at: string }
const rise = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: false, amount: 0.2 }, transition: { duration: 0.6 } }
const card = 'rounded-3xl bg-white/80 p-8 text-lg shadow-lg md:p-10 hover:shadow-2xl'

export default function App() {
  const [projects, setProjects] = useState<Project[]>([])
  const [stops, setStops] = useState<Stop[]>([])
  const [skills, setSkills] = useState<Skill[]>([])
  const [picked, setPicked] = useState('')
  const [status, setStatus] = useState('Loading… the free server can take about a minute to wake up.')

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
    Promise.all([get<Project[]>('/api/projects'), get<Stop[]>('/api/journey'), get<Skill[]>('/api/skills')])
      .then(([p, e, s]) => { setProjects(p); setStops(e); setSkills(s); setStatus('') })
      .catch(() => setStatus('The backend is not reachable yet. Refresh in a moment.'))
  }, [])

  const uses = (p: Project) => !picked || p.stack.split(', ').includes(picked)
  const filters = ['Java', 'Python', 'React.js', 'Node.js', 'MongoDB', 'PostgreSQL']

  return (
    <MotionConfig reducedMotion="user">
    <main className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-orange-100 overflow-x-clip px-6 py-16 text-purple-950">
      <Scenery />
      <div className="relative mx-auto max-w-6xl">
        <header className="flex min-h-[85vh] items-center justify-center text-center">
          <div>
            <p className="text-xl font-semibold">✿ Mumbai</p>
            <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }} className="mt-4 font-serif text-5xl leading-tight md:text-7xl">Hi, I’m <span className="relative inline-block"><em className="shimmer pr-2">Priyanka</em>
                <svg aria-hidden viewBox="0 0 300 20" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-4 w-full">
                  <motion.path d="M4 14 Q 80 2 150 11 T 296 8" fill="none" stroke="#db2777" strokeWidth="4" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.8, duration: 1.4 }} />
                </svg>
              </span> Chavan.</motion.h1>
            <Roles />
            <p className="mx-auto mt-8 max-w-3xl text-xl leading-relaxed">Computer Engineering student with hands-on experience in full-stack development and Java through internships, academic projects and open source contributions. Focused on backend development and building web applications.</p>
            <p className="mt-5 text-lg font-semibold">B.E. Computer Engineering, St. Francis Institute of Technology, 2023 – 2027</p>
            <p className="mt-8 flex flex-wrap justify-center gap-4 text-lg font-semibold">
              {[['Email', 'mailto:priyankachavan220406@gmail.com'], ['LinkedIn', 'https://linkedin.com/in/priyankachavan220406'], ['GitHub', 'https://github.com/priyanka91722']].map(([name, url]) => (
                <a key={name} href={url} className="rounded-full bg-pink-700 px-10 py-4 text-white shadow-lg">{name}</a>
              ))}
            </p>
          </div>
        </header>
        <p className="mt-8">{status}</p>

        <Station id="projects" title="Things I have built" />
        <div className="mb-6 flex flex-wrap gap-2">
          {filters.map(f => (
            <button key={f} aria-pressed={picked === f} onClick={() => setPicked(picked === f ? '' : f)}
              className={`cursor-pointer rounded-full px-4 py-2 font-semibold ${picked === f ? 'bg-pink-700 text-white' : 'bg-white/80'}`}>{f}</button>
          ))}
        </div>
        <div className="flex flex-col gap-10">
          {projects.filter(uses).map((p, i) => (
            <motion.div className={`w-full md:w-4/5 ${i % 2 ? 'self-end' : 'self-start'}`} key={p.id} id={`project-${p.id}`} layout {...rise} initial={{ opacity: 0, x: i % 2 ? 60 : -60, rotate: i % 2 ? 2 : -2 }} whileInView={{ opacity: 1, x: 0, rotate: 0 }} whileHover={{ y: -8 }}><article className={`${card} h-full`}>
              <span aria-hidden className="float-right font-serif text-6xl text-pink-300">0{i + 1}</span>
              <h3 className="font-serif text-4xl">{p.title}</h3>
              <p className="mt-1 text-base">{p.period}</p>
              <p className="mt-2">{p.summary}</p>
              <p className="mt-5 text-base font-semibold text-pink-700">{p.stack}</p>
            </article></motion.div>
          ))}
        </div>

        <Station id="journey" title="My journey so far" right />
        <Journey stops={stops} />

        <Ribbon words="Build ✿ Learn ✿ Ship ✿ Repeat" />
        <Station id="skills" title="Tools I use" />
        {skills.map((k, i) => (
          <div key={k.id} className="mb-4"><h3 className={`font-serif text-xl ${i % 2 ? 'text-right' : ''}`}>{k.category}</h3><Conveyor items={k.items} reverse={i % 2 === 1} /></div>
        ))}

        <Station id="github" title="Latest on GitHub" right />
        {repos.length === 0 && <p>GitHub activity is not available right now.</p>}
        <div className="grid gap-4 sm:grid-cols-2">
          {repos.map(g => (
            <motion.a key={g.name} {...rise} href={g.html_url} className={card}>
              <h3 className="font-serif text-2xl">{g.name}</h3>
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
