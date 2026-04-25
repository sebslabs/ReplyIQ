import { Navbar } from "@/components/landing/Navbar"
import { Hero, ScrollProgress } from "@/components/landing/Hero"
import { LogoMarquee, IndustrySolutions, Problem, HowItWorks } from "@/components/landing/MainSections"
import { FeaturesBento, LiveDemo } from "@/components/landing/InteractiveSections"
import { Testimonials, Pricing, FAQ, FinalCTA, Footer } from "@/components/landing/BottomSections"

export default function Home() {
  return (
    <main className="relative bg-[#080810] min-h-screen selection:bg-primary/30">
      <ScrollProgress />
      <Navbar />
      <Hero />
      <IndustrySolutions />
      <Problem />
      <HowItWorks />
      <FeaturesBento />
      <LiveDemo />
      <Testimonials />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  )
}
