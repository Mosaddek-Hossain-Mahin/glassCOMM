"use client"

import Image from "next/image"
import { useRef, useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { cn } from "@/lib/utils"

type Frame = {
  name: string
  style: string
  image: string
  colors: { name: string; hex: string }[]
}

const frames: Frame[] = [
  {
    name: "Atlas",
    style: "Wayfarer",
    image: "/frame-1.jpg",
    colors: [
      { name: "Obsidian", hex: "#0f0f0f" },
      { name: "Tortoise", hex: "#6a3d1f" },
      { name: "Crystal", hex: "#b4b4b4" },
    ],
  },
  {
    name: "Orion",
    style: "Aviator",
    image: "/frame-2.jpg",
    colors: [
      { name: "Gold", hex: "#c9a55b" },
      { name: "Silver", hex: "#c0c0c0" },
      { name: "Graphite", hex: "#3a3a3a" },
    ],
  },
  {
    name: "Luna",
    style: "Round",
    image: "/frame-3.jpg",
    colors: [
      { name: "Tortoise", hex: "#6a3d1f" },
      { name: "Onyx", hex: "#0f0f0f" },
      { name: "Amber", hex: "#b88447" },
    ],
  },
  {
    name: "Halo",
    style: "Oversized",
    image: "/frame-4.jpg",
    colors: [
      { name: "Clear", hex: "#e5e5e5" },
      { name: "Smoke", hex: "#5b5b5b" },
      { name: "Rose", hex: "#d4a5a5" },
    ],
  },
  {
    name: "Vega",
    style: "Rectangular",
    image: "/frame-5.jpg",
    colors: [
      { name: "Matte Silver", hex: "#aaaaaa" },
      { name: "Midnight", hex: "#1a2238" },
      { name: "Bronze", hex: "#a0632e" },
    ],
  },
]

export function FrameSelector() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  const x = useTransform(scrollYProgress, [0, 1], ["5%", "-25%"])

  return (
    <section
      id="frames"
      ref={ref}
      className="relative overflow-hidden border-t border-border/50 bg-muted/30 py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto mb-16 max-w-7xl px-6 lg:px-8">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-xs uppercase tracking-[0.3em] text-foreground/60"
        >
          — Frame Atelier
        </motion.span>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-4 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end"
        >
          <h2 className="max-w-2xl font-serif text-4xl leading-[1.05] tracking-tight sm:text-5xl md:text-6xl text-balance">
            Find <span className="italic text-accent">your frame</span>
          </h2>
          <p className="max-w-sm text-foreground/70">
            Hover a frame to rotate it, then tap a color chip to preview your
            favorite finish.
          </p>
        </motion.div>
      </div>

      <motion.div style={{ x }} className="flex gap-6 pl-6 will-change-transform sm:gap-8 sm:pl-10">
        {frames.map((f) => (
          <FrameCard key={f.name} frame={f} />
        ))}
      </motion.div>
    </section>
  )
}

function FrameCard({ frame }: { frame: Frame }) {
  const [color, setColor] = useState(frame.colors[0])
  const cardRef = useRef<HTMLDivElement>(null)

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    el.style.setProperty("--rx", `${y * -10}deg`)
    el.style.setProperty("--ry", `${x * 14}deg`)
  }

  function handleLeave() {
    const el = cardRef.current
    if (!el) return
    el.style.setProperty("--rx", "0deg")
    el.style.setProperty("--ry", "0deg")
  }

  return (
    <div
      className="w-[78vw] shrink-0 sm:w-[360px] md:w-[420px]"
      style={{ perspective: "1200px" }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="group relative aspect-[4/5] overflow-hidden rounded-3xl border border-border/60 bg-background transition-transform duration-300 ease-out"
        style={{
          transform: "rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg))",
          transformStyle: "preserve-3d",
        }}
      >
        <div
          className="absolute inset-0 transition-colors duration-500"
          style={{
            background: `radial-gradient(circle at 50% 35%, ${color.hex}22 0%, transparent 60%)`,
          }}
        />
        <Image
          src={frame.image}
          alt={`${frame.name} ${frame.style} frame`}
          fill
          sizes="(max-width: 768px) 78vw, 420px"
          className="object-contain p-10 transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-0 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-80"
          style={{ background: color.hex, mixBlendMode: "color" }}
        />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-foreground/60">{frame.style}</div>
            <div className="font-serif text-2xl">{frame.name}</div>
          </div>
          <div className="flex items-center gap-2">
            {frame.colors.map((c) => (
              <button
                key={c.name}
                type="button"
                aria-label={`Select ${c.name} color`}
                onClick={() => setColor(c)}
                className={cn(
                  "h-5 w-5 rounded-full border border-foreground/20 ring-offset-2 ring-offset-background transition-all",
                  color.name === c.name ? "ring-2 ring-foreground scale-110" : "hover:scale-110",
                )}
                style={{ background: c.hex }}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between text-sm">
        <span className="text-foreground/60">{color.name}</span>
        <span className="font-medium">$219</span>
      </div>
    </div>
  )
}
