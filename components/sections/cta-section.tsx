import { Button } from "@/components/ui/button"
import { ArrowRight, Phone } from "lucide-react"

export function CtaSection() {
  return (
    <section className="border-t border-border bg-card py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Ready to know what&apos;s actually in your warehouse?
          </h2>
          <p className="mb-8 text-muted-foreground md:text-lg">
            We&apos;ll show you exactly how Total Fire stopped losing inventory and started trusting their counts. 30 minutes, no pitch deck.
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
                <Phone className="h-4 w-4" />
                Schedule a Call
              </a>
            </Button>
          </div>

          <p className="mt-8 text-sm text-muted-foreground">
            Built by someone who watched inventory lists get lost one too many times.
          </p>
        </div>
      </div>
    </section>
  )
}
