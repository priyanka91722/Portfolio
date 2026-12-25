import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion'

// left %, top %, size px, travel px
const petals = [[4, 18, 44, -260], [90, 12, 30, 200], [8, 70, 28, -420], [93, 55, 52, -340], [3, 45, 20, 280], [88, 85, 26, -200]]

function Petal({ p, y }: { p: number[]; y: MotionValue<number> }) {
  const still = useReducedMotion()
  const move = useTransform(y, [0, 1], [0, p[3]])
  const rotate = useTransform(y, [0, 1], [0, p[3]])
  return <motion.span style={{ left: `${p[0]}%`, top: `${p[1]}%`, fontSize: p[2], y: still ? 0 : move, rotate: still ? 0 : rotate }} className="absolute text-pink-400/50">✿</motion.span>
}

/** Flowers behind the page and a progress bar, both driven by scroll position. */
export function Scenery() {
  const { scrollYProgress } = useScroll()
  const smooth = useSpring(scrollYProgress, { stiffness: 80, damping: 20 })
  return (
    <>
      <motion.div style={{ scaleX: smooth }} className="fixed inset-x-0 top-0 z-10 h-1.5 origin-left bg-gradient-to-r from-pink-500 via-purple-500 to-orange-300" />
      <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">{petals.map((p, i) => <Petal key={i} p={p} y={smooth} />)}</div>
    </>
  )
}

/** A big line of words that slides sideways as you scroll. */
export function Ribbon({ words, reverse = false }: { words: string; reverse?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], reverse ? ['-30%', '0%'] : ['0%', '-30%'])
  return (
    <div ref={ref} aria-hidden className="mt-14 -mx-6 overflow-hidden py-2">
      <motion.p style={{ x: still ? 0 : x }} className="font-serif text-5xl whitespace-nowrap text-pink-700/25 italic">{`${words} ✿ `.repeat(4)}</motion.p>
    </div>
  )
}

/** A section heading drawn as a metro station, with a dot riding the line. */
export function Station({ id, title, right = false }: { id: string; title: string; right?: boolean }) {
  return (
    <div id={id} className={`relative mt-24 mb-10 flex ${right ? 'justify-end pr-[8%]' : 'pl-[8%]'}`}>
      <span aria-hidden className="absolute inset-x-0 top-1/2 h-1.5 rounded-full bg-pink-400" />
      <span aria-hidden className="rider absolute top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border-4 border-pink-600 bg-white" />
      <h2 className="relative rounded-full border-4 border-pink-400 bg-white px-8 py-2 font-serif text-3xl">{title}</h2>
    </div>
  )
}

export function Roles() {
  const roles = ['Full Stack Developer', 'Open Source Contributor', 'Always building something']
  const [i, setI] = useState(0)
  useEffect(() => { const t = setInterval(() => setI(n => (n + 1) % roles.length), 2500); return () => clearInterval(t) }, [roles.length])
  return <motion.p key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mx-auto mt-8 w-fit rounded-full bg-white px-6 py-2 text-2xl font-bold text-pink-700 shadow-lg">{roles[i]}</motion.p>
}

export type Stop = { id: number; month: string; title: string; detail: string; openSource: boolean }

/** Metro map: stops alternate sides and a train follows the scroll position. */
export function Journey({ stops }: { stops: Stop[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start center', 'end center'] })
  const top = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  return (
    <div ref={ref} className="relative">
      <span aria-hidden className="absolute inset-y-0 left-4 w-2 -translate-x-1/2 rounded-full bg-purple-400 md:left-1/2" />
      <motion.span aria-hidden style={{ top }} className="absolute left-4 z-10 -translate-x-1/2 -translate-y-1/2 text-4xl text-pink-600 md:left-1/2">✿</motion.span>
      {stops.map((s, i) => (
        <motion.article key={s.id} initial={{ opacity: 0, x: i % 2 ? 80 : -80 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ amount: 0.4 }}
          className={`relative mb-8 ml-12 md:ml-0 md:w-[46%] ${i % 2 ? 'md:ml-[54%]' : 'md:text-right'}`}>
          <span aria-hidden className={`absolute top-9 -left-8 h-5 w-5 -translate-x-1/2 rounded-full border-4 bg-white ${s.openSource ? 'border-orange-400' : 'border-purple-500'} ${i % 2 ? 'md:-left-[8.7%]' : 'md:left-[108.7%]'}`} />
          <div className={`rounded-3xl p-8 text-lg shadow-lg ${s.openSource ? 'bg-orange-50' : 'bg-white/85'}`}>
            <p className="font-bold text-pink-700">{s.month}{s.openSource && ' · open source'}</p>
            <h3 className="font-serif text-3xl">{s.title}</h3>
            <p className="mt-1">{s.detail}</p>
          </div>
        </motion.article>
      ))}
    </div>
  )
}

/** Skill chips on an endless conveyor; hover to pause. */
export function Conveyor({ items, reverse }: { items: string; reverse: boolean }) {
  const chips = items.split(', ')
  return (
    <div className="conveyor overflow-hidden py-2">
      <div className={`flex w-max ${reverse ? 'slide-back' : 'slide'}`}>
        {[0, 1, 2, 3].map(copy => (
          <div key={copy} aria-hidden={copy > 0} className="flex gap-4 pr-4">
            {chips.map(c => <span key={c} className="rounded-full bg-white/85 px-9 py-5 text-xl font-bold whitespace-nowrap shadow">{c}</span>)}
          </div>
        ))}
      </div>
    </div>
  )
}
