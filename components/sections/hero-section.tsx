import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-accent" />
            Deployed in a live fire protection operation
          </div>

          <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
            How Total Fire Improved Inventory, Job Tracking, and Operational Visibility
          </h1>

          <p className="mx-auto mb-8 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl">
            A custom operations system built to reduce part errors, improve accountability, and give real-time visibility across jobs, inventory, and field teams.
          </p>

          <div className="mb-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" className="gap-2 bg-primary px-8 text-primary-foreground hover:bg-primary/90" asChild>
              <a href="https://calendly.com/advanicurran/30min" target="_blank" rel="noopener noreferrer">
                Book a Walkthrough
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button variant="outline" size="lg" className="gap-2 px-8" asChild>
              <a href="https://calendly.com/advanicurran/30min" target="_blank" rel="noopener noreferrer">
                <Play className="h-4 w-4" />
                View System Demo
              </a>
            </Button>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg border border-border bg-card p-4">
              <p className="text-sm font-medium text-foreground">Real-time inventory tracking tied to jobs</p>
            </div>
            <div className="rounded-lg border border-border bg-card p-4">
              <p className="text-sm font-medium text-foreground">Full audit logs showing who pulled what and when</p>
            </div>
            <div className="rounded-lg border border-border bg-card p-4">
              <p className="text-sm font-medium text-foreground">Centralized coordination across purchasing, jobs, and field teams</p>
            </div>
          </div>
        </div>

        <div className="relative mx-auto mt-16 max-w-5xl">
          <div className="overflow-hidden rounded-xl border border-border bg-card shadow-2xl">
            <div className="flex items-center gap-2 border-b border-border bg-muted/50 px-4 py-3">
              <div className="flex gap-1.5">
                <div className="h-3 w-3 rounded-full bg-border" />
                <div className="h-3 w-3 rounded-full bg-border" />
                <div className="h-3 w-3 rounded-full bg-border" />
              </div>
              <div className="flex-1 text-center text-xs text-muted-foreground">
                Operations Dashboard
              </div>
            </div>
            <div className="aspect-[16/9] bg-muted/30 p-6">
              <div className="grid h-full gap-4 md:grid-cols-3">
                <div className="rounded-lg border border-border bg-card p-4">
                  <div className="mb-2 text-xs font-medium text-muted-foreground">Active Jobs</div>
                  <div className="text-2xl font-bold text-foreground">24</div>
                  <div className="mt-2 h-2 w-full rounded-full bg-muted">
                    <div className="h-2 w-3/4 rounded-full bg-accent" />
                  </div>
                </div>
                <div className="rounded-lg border border-border bg-card p-4">
                  <div className="mb-2 text-xs font-medium text-muted-foreground">Inventory Items</div>
                  <div className="text-2xl font-bold text-foreground">1,847</div>
                  <div className="mt-2 h-2 w-full rounded-full bg-muted">
                    <div className="h-2 w-1/2 rounded-full bg-primary" />
                  </div>
                </div>
                <div className="rounded-lg border border-border bg-card p-4">
                  <div className="mb-2 text-xs font-medium text-muted-foreground">Pending POs</div>
                  <div className="text-2xl font-bold text-foreground">8</div>
                  <div className="mt-2 h-2 w-full rounded-full bg-muted">
                    <div className="h-2 w-1/3 rounded-full bg-accent" />
                  </div>
                </div>
                <div className="col-span-full hidden rounded-lg border border-border bg-card p-4 md:block">
                  <div className="mb-3 text-xs font-medium text-muted-foreground">Recent Activity</div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between rounded-md bg-muted/50 p-2 text-xs">
                      <span className="text-muted-foreground">Mike pulled 4x Sprinkler Heads</span>
                      <span className="text-muted-foreground">Job #1042</span>
                    </div>
                    <div className="flex items-center justify-between rounded-md bg-muted/50 p-2 text-xs">
                      <span className="text-muted-foreground">PO #892 marked as received</span>
                      <span className="text-muted-foreground">Vendor: ABC Supply</span>
                    </div>
                    <div className="flex items-center justify-between rounded-md bg-muted/50 p-2 text-xs">
                      <span className="text-muted-foreground">Sarah updated Job #1039 notes</span>
                      <span className="text-muted-foreground">2 min ago</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
