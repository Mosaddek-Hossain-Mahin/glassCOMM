"use client"

import Image from "next/image"
import Link from "next/link"
import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { ArrowRight } from "lucide-react"

export function CtaSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const bgY = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"])
  const scale = useTransform(scrollYProgress, [0, 1], [1.1, 1.25])

  return (
    <section ref={ref} className="relative h-[90vh] min-h-[560px] overflow-hidden border-t border-border/50">
      <motion.div style={{ y: bgY, scale }} className="absolute inset-0" aria-hidden>
        <Image
          src="/cta-bg.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/30" />
      </motion.div>

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-xs uppercase tracking-[0.35em] text-foreground/70"
        >
          — Ready when you are
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-5xl font-serif text-[clamp(2.75rem,9vw,7rem)] font-medium leading-[0.95] tracking-tight text-balance"
        >
          Upgrade your <span className="italic text-accent">vision</span> today
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-6 max-w-xl text-pretty text-base text-foreground/80 sm:text-lg"
        >
          Free shipping. 30-day returns. Lifetime frame warranty.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-10"
        >
          <Link
            href="#products"
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-foreground px-8 py-4 text-sm font-medium text-background transition-all"
          >
            <span className="absolute inset-0 -translate-x-full bg-accent transition-transform duration-500 ease-out group-hover:translate-x-0" />
            <span className="relative z-10 transition-colors group-hover:text-accent-foreground">
              Shop the collection
            </span>
            <ArrowRight className="relative z-10 h-4 w-4 transition-all group-hover:translate-x-1 group-hover:text-accent-foreground" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
