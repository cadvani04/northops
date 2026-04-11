import { HeroSection } from "@/components/sections/hero-section"
import { OriginStorySection } from "@/components/sections/origin-story-section"
import { ProblemSection } from "@/components/sections/problem-section"
import { SolutionSection } from "@/components/sections/solution-section"
import { ImpactSection } from "@/components/sections/impact-section"
import { ProductSection } from "@/components/sections/product-section"
import { VideoDemoSection } from "@/components/sections/video-demo-section"
import { ImplementationSection } from "@/components/sections/implementation-section"
import { AudienceSection } from "@/components/sections/audience-section"
import { CtaSection } from "@/components/sections/cta-section"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function CaseStudyPage() {
  return (
    <div className="min-h-screen bg-background p-3 md:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl border border-border bg-card shadow-xl md:rounded-3xl">
        <Header />
        <main>
          <HeroSection />
          <OriginStorySection />
          <ProblemSection />
          <SolutionSection />
          <ImpactSection />
          <ProductSection />
          <VideoDemoSection />
          <ImplementationSection />
          <AudienceSection />
          <CtaSection />
        </main>
        <Footer />
      </div>
    </div>
  )
}
