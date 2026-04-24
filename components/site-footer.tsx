"use client"

import Link from "next/link"
import { Instagram, Twitter, Youtube, Github } from "lucide-react"
import { motion } from "framer-motion"

const columns = [
  {
    title: "Shop",
    links: ["Sunglasses", "Power Lenses", "Blue Light", "New Arrivals", "Best Sellers"],
  },
  {
    title: "Help",
    links: ["Prescription Guide", "Frame Fit", "Shipping", "Returns", "Warranty"],
  },
  {
    title: "Company",
    links: ["Our Craft", "Sustainability", "Stores", "Journal", "Contact"],
  },
]

export function SiteFooter() {
  const year = new Date().getUTCFullYear()

  return (
    <footer className="relative border-t border-border/60 bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="font-serif text-2xl tracking-[0.3em]" aria-label="LUMEN home">
              LUMEN
            </Link>
            <p className="mt-5 max-w-sm text-sm text-foreground/70">
              Premium eyewear engineered for clarity, designed for the way you
              live. Worldwide shipping, lifetime frame warranty.
            </p>
            <form
              className="mt-8 flex w-full max-w-md overflow-hidden rounded-full border border-border bg-background"
              onSubmit={(e) => e.preventDefault()}
              aria-label="Newsletter"
            >
              <input
                type="email"
                required
                placeholder="your@email.com"
                className="flex-1 bg-transparent px-5 py-3 text-sm outline-none placeholder:text-foreground/40"
                aria-label="Email address"
              />
              <button
                type="submit"
                className="bg-foreground px-5 py-3 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
              >
                Subscribe
              </button>
            </form>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs uppercase tracking-[0.3em] text-foreground/60">{col.title}</h3>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <Link
                      href="#"
                      className="text-sm text-foreground/80 transition-colors hover:text-foreground"
                    >
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-border/60 pt-8 md:flex-row md:items-center">
          <p className="text-xs text-foreground/50">
            © {year} LUMEN Eyewear. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            {[
              { Icon: Instagram, label: "Instagram" },
              { Icon: Twitter, label: "Twitter" },
              { Icon: Youtube, label: "YouTube" },
              { Icon: Github, label: "GitHub" },
            ].map(({ Icon, label }) => (
              <motion.a
                key={label}
                href="#"
                aria-label={label}
                whileHover={{ y: -2 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background transition-colors hover:bg-muted"
              >
                <Icon className="h-4 w-4" />
              </motion.a>
            ))}
          </div>
          <div className="flex gap-4 text-xs text-foreground/50">
            <Link href="#" className="hover:text-foreground">Privacy</Link>
            <Link href="#" className="hover:text-foreground">Terms</Link>
            <Link href="#" className="hover:text-foreground">Cookies</Link>
          </div>
        </div>
      </div>
      <div className="select-none overflow-hidden pb-6">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="font-serif text-[clamp(3rem,18vw,16rem)] leading-none tracking-tighter text-foreground/5">
            LUMEN
          </div>
        </div>
      </div>
    </footer>
  )
}
