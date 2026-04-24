import { HeroSection } from "@/components/hero-section"
import { ProductShowcase } from "@/components/product-showcase"
import { FrameSelector } from "@/components/frame-selector"
import { PrescriptionSteps } from "@/components/prescription-steps"
import { StoryParallax } from "@/components/story-parallax"
import { Testimonials } from "@/components/testimonials"
import { StatsSection } from "@/components/stats-section"
import { CtaSection } from "@/components/cta-section"
import { SiteFooter } from "@/components/site-footer"

export default function HomePage() {
  return (
    <main className="relative">
      <HeroSection />
      <ProductShowcase />
      <FrameSelector />
      <PrescriptionSteps />
      <StoryParallax />
      <Testimonials />
      <StatsSection />
      <CtaSection />
      <SiteFooter />
    </main>
  )
}
