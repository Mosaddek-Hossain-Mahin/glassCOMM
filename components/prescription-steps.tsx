"use client"

import Image from "next/image"
import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { FileUp, Glasses, Truck, ArrowRight } from "lucide-react"
import Link from "next/link"

const steps = [
  {
    icon: FileUp,
    title: "Upload Prescription",
    desc: "Snap a photo of your prescription — we handle the rest.",
  },
  {
    icon: Glasses,
    title: "Choose Your Frame",
    desc: "Browse 120+ frames and lens coatings tailored to you.",
  },
  {
    icon: Truck,
    title: "Get Delivered",
    desc: "Free worldwide shipping in 5–7 days. Hassle-free returns.",
  },
]

export function PrescriptionSteps() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const imageY = useTransform(scrollYProgress, [0, 1], [80, -80])
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1.05, 1])

  return (
    <section
      id="prescription"
      ref={ref}
      className="relative border-t border-border/50 bg-background py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Left: Visual */}
          <motion.div
            style={{ y: imageY, scale: imageScale }}
            className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border/60 bg-muted/40 lg:sticky lg:top-24"
          >
            <Image
              src="/product-power.jpg"
              alt="Precision power lenses"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between rounded-2xl glass-strong px-5 py-4">
              <div>
                <div className="text-[10px] uppercase tracking-[0.25em] text-foreground/60">Lens tech</div>
                <div className="mt-1 font-serif text-lg">Precision Power 2.0</div>
              </div>
              <div className="text-right">
                <div className="text-[10px] uppercase tracking-[0.25em] text-foreground/60">Accuracy</div>
                <div className="mt-1 font-serif text-lg">99.98%</div>
              </div>
            </div>
          </motion.div>

          {/* Right: Steps */}
          <div className="flex flex-col justify-center">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="text-xs uppercase tracking-[0.3em] text-foreground/60"
            >
              — Prescription Lenses
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="mt-4 font-serif text-4xl leading-[1.05] tracking-tight sm:text-5xl md:text-6xl text-balance"
            >
              Your lenses, <span className="italic text-accent">three steps away</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-5 max-w-md text-foreground/70"
            >
              Our optical engineers calibrate every lens to sub-micron accuracy,
              so the world comes into focus — exactly as it should.
            </motion.p>

            <ol className="mt-12 space-y-6">
              {steps.map((s, i) => (
                <motion.li
                  key={s.title}
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.7, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex items-start gap-5 border-b border-border/50 pb-6 last:border-b-0"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border bg-muted/40 transition-all group-hover:bg-accent group-hover:text-accent-foreground group-hover:border-accent">
                    <s.icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-foreground/50">0{i + 1}</span>
                      <h3 className="font-serif text-2xl leading-tight">{s.title}</h3>
                    </div>
                    <p className="mt-2 text-foreground/70">{s.desc}</p>
                  </div>
                </motion.li>
              ))}
            </ol>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-10"
            >
              <Link
                href="#products"
                className="group inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm font-medium text-background transition-all hover:gap-3"
              >
                Start your order
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
