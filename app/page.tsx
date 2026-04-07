import { HeroSection } from "@/components/sections/hero-section"
import { ProblemSection } from "@/components/sections/problem-section"
import { SolutionSection } from "@/components/sections/solution-section"
import { ImpactSection } from "@/components/sections/impact-section"
import { ProductSection } from "@/components/sections/product-section"
import { ImplementationSection } from "@/components/sections/implementation-section"
import { AudienceSection } from "@/components/sections/audience-section"
import { CtaSection } from "@/components/sections/cta-section"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function CaseStudyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <ImpactSection />
        <ProductSection />
        <ImplementationSection />
        <AudienceSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  )
}
