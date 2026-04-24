"use client"

import Image from "next/image"
import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { ArrowUpRight } from "lucide-react"

type Product = {
  title: string
  subtitle: string
  price: string
  image: string
  tag: string
  parallax: number
}

const products: Product[] = [
  {
    title: "Sunglasses",
    subtitle: "Shade, defined.",
    price: "From $189",
    image: "/product-sunglasses.jpg",
    tag: "Bestseller",
    parallax: 60,
  },
  {
    title: "Power Glasses",
    subtitle: "Precision lenses, crafted.",
    price: "From $229",
    image: "/product-power.jpg",
    tag: "New",
    parallax: 120,
  },
  {
    title: "Blue Light",
    subtitle: "Screens without strain.",
    price: "From $149",
    image: "/product-blue.jpg",
    tag: "Essential",
    parallax: 40,
  },
]

export function ProductShowcase() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const headerY = useTransform(scrollYProgress, [0, 1], [60, -60])

  return (
    <section
      id="products"
      ref={ref}
      className="relative border-t border-border/50 bg-background py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div style={{ y: headerY }} className="mb-16 flex flex-col items-end gap-6 md:mb-24 md:flex-row md:justify-between">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="text-xs uppercase tracking-[0.3em] text-foreground/60"
            >
              — Collections
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
              className="mt-4 max-w-2xl font-serif text-4xl leading-[1.05] tracking-tight sm:text-5xl md:text-6xl text-balance"
            >
              Eyewear engineered for <span className="italic text-accent">every moment</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-sm text-foreground/70"
          >
            Explore our three signature collections — each designed with premium
            materials and fit for real life.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6 lg:gap-8">
          {products.map((p, i) => (
            <ProductCard key={p.title} product={p} index={i} scrollProgress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProductCard({
  product,
  index,
  scrollProgress,
}: {
  product: Product
  index: number
  scrollProgress: ReturnType<typeof useScroll>["scrollYProgress"]
}) {
  const y = useTransform(scrollProgress, [0, 1], [product.parallax, -product.parallax])

  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="group relative"
    >
      <motion.div style={{ y }} className="will-change-transform">
        <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-muted/40">
          <div className="relative aspect-4/5 w-full">
            <Image
              src={product.image}
              alt={product.title}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-all duration-900 ease-out group-hover:scale-[1.06]"
              loading="lazy"
            />
          </div>
          {/* Glow */}
          <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100 [background:radial-gradient(circle_at_50%_50%,color-mix(in_oklab,var(--accent)_25%,transparent)_0%,transparent_60%)]" />
          <div className="absolute left-4 top-4 inline-flex items-center rounded-full bg-background/80 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-foreground backdrop-blur">
            {product.tag}
          </div>
          <div className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-foreground text-background opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:rotate-45">
            <ArrowUpRight className="h-4 w-4" />
          </div>
        </div>
        <div className="mt-5 flex items-end justify-between">
          <div>
            <h3 className="font-serif text-2xl leading-tight">{product.title}</h3>
            <p className="mt-1 text-sm text-foreground/60">{product.subtitle}</p>
          </div>
          <span className="text-sm font-medium text-foreground/80">{product.price}</span>
        </div>
      </motion.div>
    </motion.article>
  )
}
