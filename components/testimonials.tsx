"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useEffect, useState } from "react"
import { Quote, Star } from "lucide-react"

type Testimonial = {
  name: string
  role: string
  text: string
  initials: string
}

const testimonials: Testimonial[] = [
  {
    name: "Amara Okafor",
    role: "Creative Director",
    text: "The Atlas is hands-down the most comfortable frame I own. The lenses are razor-sharp and the build feels bulletproof.",
    initials: "AO",
  },
  {
    name: "Julian Reyes",
    role: "Photographer",
    text: "I travel constantly for work. These handled salt air, heat, and rain — and still look brand new a year on.",
    initials: "JR",
  },
  {
    name: "Sana Kapoor",
    role: "Architect",
    text: "Ordered prescription lenses in 48 hours. The power accuracy is better than my previous optometrist's.",
    initials: "SK",
  },
  {
    name: "Noah Bennett",
    role: "Endurance Athlete",
    text: "The clarity on these is something else. I forget I'm wearing them — that's the highest compliment I can give.",
    initials: "NB",
  },
]

export function Testimonials() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((v) => (v + 1) % testimonials.length)
    }, 5500)
    return () => clearInterval(id)
  }, [])

  const active = testimonials[index]

  return (
    <section className="relative border-t border-border/50 bg-muted/30 py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-xs uppercase tracking-[0.3em] text-foreground/60"
          >
            — Loved worldwide
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mt-4 font-serif text-4xl leading-[1.05] tracking-tight sm:text-5xl md:text-6xl text-balance"
          >
            Words from our <span className="italic text-accent">community</span>
          </motion.h2>
        </div>

        <div className="relative mx-auto mt-16 h-[320px] max-w-3xl sm:h-[280px]">
          <AnimatePresence mode="wait">
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -40, scale: 0.96 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="glass absolute inset-0 flex flex-col justify-between rounded-3xl p-8 sm:p-10"
            >
              <div>
                <Quote className="h-8 w-8 text-accent" />
                <p className="mt-5 font-serif text-xl leading-relaxed text-foreground/90 sm:text-2xl text-balance">
                  &ldquo;{active.text}&rdquo;
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-foreground text-background">
                    <span className="text-xs font-semibold tracking-wider">{active.initials}</span>
                  </div>
                  <div className="text-left">
                    <div className="text-sm font-medium">{active.name}</div>
                    <div className="text-xs text-foreground/60">{active.role}</div>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-accent text-accent" />
                  ))}
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex items-center justify-center gap-2">
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              type="button"
              aria-label={`Show testimonial from ${t.name}`}
              onClick={() => setIndex(i)}
              className={`h-1 rounded-full transition-all duration-500 ${
                i === index ? "w-10 bg-foreground" : "w-4 bg-foreground/30 hover:bg-foreground/60"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
