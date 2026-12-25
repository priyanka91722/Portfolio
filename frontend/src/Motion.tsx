import { useRef, type ReactNode } from 'react'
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

/** A line that draws itself down the side as you read. */
export function Timeline({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] })
  return (
    <div ref={ref} className="relative space-y-6 pl-8">
      <motion.div style={{ scaleY: scrollYProgress }} className="absolute top-0 bottom-0 left-2 w-1 origin-top rounded-full bg-pink-500" />
      {children}
    </div>
  )
}
