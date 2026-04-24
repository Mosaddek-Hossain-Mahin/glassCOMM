"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { motion, useScroll, useMotionValueEvent } from "framer-motion"
import { ShoppingBag, Menu, X, Search } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { cn } from "@/lib/utils"

const links = [
  { label: "Sunglasses", href: "#products" },
  { label: "Power Lenses", href: "#prescription" },
  { label: "Collection", href: "#frames" },
  { label: "Story", href: "#story" },
]

export function Navbar() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useMotionValueEvent(scrollY, "change", (v) => {
    setScrolled(v > 24)
  })

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden"
    else document.body.style.overflow = ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled ? "py-2" : "py-4",
        )}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={cn(
              "flex items-center justify-between rounded-full px-4 py-3 transition-all duration-500 sm:px-6",
              scrolled ? "glass-strong shadow-lg shadow-foreground/5" : "bg-transparent",
            )}
          >
            <Link href="/" className="flex items-center gap-2" aria-label="LUMEN home">
              <span className="font-serif text-xl tracking-[0.3em] sm:text-2xl">LUMEN</span>
            </Link>

            <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="group relative text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
                >
                  {l.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-foreground transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Search"
                className="hidden h-9 w-9 items-center justify-center rounded-full border border-border/60 bg-background/40 backdrop-blur transition-colors hover:bg-background/70 md:inline-flex"
              >
                <Search className="h-4 w-4" />
              </button>
              <ThemeToggle />
              <button
                type="button"
                aria-label="Open cart"
                className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-border/60 bg-background/40 backdrop-blur transition-colors hover:bg-background/70"
              >
                <ShoppingBag className="h-4 w-4" />
                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-medium text-accent-foreground">
                  2
                </span>
              </button>
              <button
                type="button"
                aria-label="Open menu"
                onClick={() => setOpen(true)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border/60 bg-background/40 backdrop-blur transition-colors hover:bg-background/70 md:hidden"
              >
                <Menu className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <motion.div
        initial={false}
        animate={{
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
        }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-[60] md:hidden"
        aria-hidden={!open}
      >
        <div
          className="absolute inset-0 bg-background/80 backdrop-blur-xl"
          onClick={() => setOpen(false)}
        />
        <motion.div
          initial={false}
          animate={{ y: open ? 0 : -40 }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
          className="absolute inset-x-0 top-0 flex h-full flex-col bg-background/0 p-6"
        >
          <div className="flex items-center justify-between">
            <span className="font-serif text-xl tracking-[0.3em]">LUMEN</span>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/60 bg-background/40"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="mt-16 flex flex-col gap-6" aria-label="Mobile">
            {links.map((l, i) => (
              <motion.div
                key={l.href}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: open ? 0 : 20, opacity: open ? 1 : 0 }}
                transition={{ duration: 0.4, delay: open ? 0.1 + i * 0.05 : 0 }}
              >
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="font-serif text-4xl text-foreground"
                >
                  {l.label}
                </Link>
              </motion.div>
            ))}
          </nav>
        </motion.div>
      </motion.div>
    </>
  )
}
