"use client"

import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion"
import { useEffect, useRef } from "react"

type Stat = {
  value: number
  suffix: string
  label: string
}

const stats: Stat[] = [
  { value: 10, suffix: "K+", label: "Happy customers" },
  { value: 120, suffix: "+", label: "Unique frames" },
  { value: 48, suffix: "hr", label: "Prescription turnaround" },
  { value: 99, suffix: "%", label: "Lens accuracy" },
]

export function StatsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section ref={ref} className="relative border-t border-border/50 bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-xs uppercase tracking-[0.3em] text-foreground/60"
            >
              — By the numbers
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="mt-3 max-w-xl font-serif text-3xl leading-[1.1] tracking-tight sm:text-4xl md:text-5xl text-balance"
            >
              Trusted by thousands, <span className="italic text-accent">worldwide</span>
            </motion.h2>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} className="bg-background p-6 sm:p-8">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
              >
                <Counter target={s.value} suffix={s.suffix} start={inView} />
                <div className="mt-2 text-sm text-foreground/60">{s.label}</div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Counter({ target, suffix, start }: { target: number; suffix: string; start: boolean }) {
  const mv = useMotionValue(0)
  const rounded = useTransform(mv, (v) => Math.round(v))
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!start) return
    const controls = animate(mv, target, {
      duration: 2,
      ease: [0.22, 1, 0.36, 1],
    })
    const unsub = rounded.on("change", (v) => {
      if (ref.current) ref.current.textContent = String(v)
    })
    return () => {
      controls.stop()
      unsub()
    }
  }, [start, target, mv, rounded])

  return (
    <div className="flex items-baseline gap-1 font-serif text-4xl tracking-tight sm:text-5xl md:text-6xl">
      <span ref={ref}>0</span>
      <span className="text-foreground/80">{suffix}</span>
    </div>
  )
}
