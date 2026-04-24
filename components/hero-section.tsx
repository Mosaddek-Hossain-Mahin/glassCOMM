"use client"

import Image from "next/image"
import Link from "next/link"
import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { ArrowRight, ChevronDown } from "lucide-react"

export function HeroSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  // Parallax layers
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])
  const midY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const frontY = useTransform(scrollYProgress, [0, 1], ["0%", "80%"])
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <section
      ref={ref}
      className="relative flex h-screen min-h-[720px] w-full items-center justify-center overflow-hidden"
    >
      {/* Gradient backdrop */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 -z-30"
        aria-hidden
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-muted" />
        <div className="absolute inset-0 opacity-[0.08] [background-image:radial-gradient(circle_at_25%_30%,var(--foreground)_0,transparent_40%),radial-gradient(circle_at_75%_70%,var(--accent)_0,transparent_45%)]" />
      </motion.div>

      {/* Far layer - large blurred glasses */}
      <motion.div
        style={{ y: midY }}
        className="absolute inset-0 -z-20 flex items-center justify-center"
        aria-hidden
      >
        <motion.div
          animate={{ y: [0, -18, 0] }}
          transition={{ duration: 8, ease: "easeInOut", repeat: Number.POSITIVE_INFINITY }}
          className="absolute left-[-10%] top-[18%] h-72 w-72 opacity-40 blur-[2px] sm:h-96 sm:w-96"
        >
          <Image
            src="/hero-sunglasses-2.jpg"
            alt=""
            fill
            sizes="(max-width: 768px) 300px, 500px"
            className="object-contain"
            priority
          />
        </motion.div>
        <motion.div
          animate={{ y: [0, 22, 0] }}
          transition={{ duration: 10, ease: "easeInOut", repeat: Number.POSITIVE_INFINITY, delay: 1 }}
          className="absolute right-[-8%] bottom-[14%] h-64 w-64 opacity-30 blur-[3px] sm:h-80 sm:w-80"
        >
          <Image
            src="/hero-sunglasses-1.jpg"
            alt=""
            fill
            sizes="(max-width: 768px) 260px, 400px"
            className="object-contain"
            priority
          />
        </motion.div>
      </motion.div>

      {/* Title - center */}
      <motion.div
        style={{ y: titleY, opacity }}
        className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-6 text-center"
      >
        <motion.span
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/40 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-foreground/70 backdrop-blur"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          New Season — 2026
        </motion.span>

        <motion.h1
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          className="font-serif text-[clamp(2.75rem,9vw,7.5rem)] font-medium leading-[0.95] tracking-tight text-balance"
        >
          See the World
          <br />
          <span className="italic text-accent">in Style</span>
        </motion.h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-6 max-w-xl text-pretty text-base text-foreground/70 sm:text-lg"
        >
          Premium Sunglasses &amp; Precision Power Lenses — crafted for clarity,
          engineered for you.
        </motion.p>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-10 flex flex-col items-center gap-3 sm:flex-row"
        >
          <Link
            href="#products"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm font-medium text-background transition-all hover:gap-3 hover:bg-foreground/90"
          >
            Shop Sunglasses
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Link
            href="#prescription"
            className="group inline-flex items-center justify-center gap-2 rounded-full border border-border/70 bg-background/30 px-7 py-3.5 text-sm font-medium backdrop-blur transition-all hover:bg-background/60"
          >
            Get Prescription Glass
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </motion.div>
      </motion.div>

      {/* Front layer - hero glasses (larger, sharper) */}
      <motion.div
        style={{ y: frontY }}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] flex justify-center"
        aria-hidden
      >
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 6, ease: "easeInOut", repeat: Number.POSITIVE_INFINITY }}
          className="relative h-[30vh] w-[90vw] max-w-4xl translate-y-[20%] sm:h-[36vh]"
        >
          <Image
            src="/hero-sunglasses-1.jpg"
            alt="Featured sunglasses floating"
            fill
            sizes="100vw"
            className="object-contain opacity-90 drop-shadow-2xl"
            priority
          />
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        style={{ opacity }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[0.25em] text-foreground/60"
      >
        <span>Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, ease: "easeInOut", repeat: Number.POSITIVE_INFINITY }}
        >
          <ChevronDown className="h-4 w-4" />
        </motion.div>
      </motion.div>
    </section>
  )
}
