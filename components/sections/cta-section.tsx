import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"

export function CtaSection() {
  return (
    <section className="border-t border-border bg-card py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            See how this could work for your team
          </h2>
          <p className="mb-8 text-muted-foreground md:text-lg">
            We build systems that fit how you already work. Let&apos;s discuss your operational challenges.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" className="gap-2 bg-primary px-8 text-primary-foreground hover:bg-primary/90" asChild>
              <a href="https://calendly.com/advanicurran/30min" target="_blank" rel="noopener noreferrer">
                Book a Walkthrough
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button variant="outline" size="lg" className="gap-2 px-8" asChild>
              <a href="https://calendly.com/advanicurran/30min" target="_blank" rel="noopener noreferrer">
                <Play className="h-4 w-4" />
                Request Demo
              </a>
            </Button>
          </div>

          <p className="mt-8 text-sm text-muted-foreground">
            No commitment required. Just a conversation about your operations.
          </p>
        </div>
      </div>
    </section>
  )
}
