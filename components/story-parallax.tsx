"use client"

import Image from "next/image"
import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

export function StoryParallax() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const bgY = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"])
  const textY = useTransform(scrollYProgress, [0, 1], ["60%", "-60%"])
  const textOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1.1, 1.2])

  return (
    <section id="story" ref={ref} className="relative h-[110vh] overflow-hidden">
      <motion.div style={{ y: bgY, scale }} className="absolute inset-0">
        <Image
          src="/story-bg.jpg"
          alt="Person wearing LUMEN sunglasses at golden hour"
          fill
          sizes="100vw"
          className="object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/20 to-background/70" />
      </motion.div>

      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
      >
        <span className="mb-6 text-xs uppercase tracking-[0.35em] text-foreground/80">
          — Our Craft
        </span>
        <h2 className="max-w-5xl font-serif text-[clamp(2.5rem,8vw,6.5rem)] font-medium leading-[0.95] tracking-tight text-balance text-foreground">
          Crafted for <span className="italic text-accent">Clarity</span>
          <br />&amp; Style
        </h2>
        <p className="mt-8 max-w-xl text-pretty text-lg text-foreground/80">
          Every pair is assembled by hand in our atelier — because details, however
          small, change how you see the world.
        </p>
      </motion.div>
    </section>
  )
}
