import { CheckCircle2 } from "lucide-react"

const steps = [
  {
    title: "Mapped existing workflows before building",
    description: "We spent time understanding how the team actually works, not how software assumes they should."
  },
  {
    title: "Built around real operational processes",
    description: "Every feature designed to fit into existing workflows, minimizing disruption."
  },
  {
    title: "Rolled out features iteratively",
    description: "Phased deployment let the team adapt gradually instead of all at once."
  },
  {
    title: "Adjusted based on team feedback",
    description: "Regular check-ins ensured the system evolved with actual usage patterns."
  },
  {
    title: "Ongoing support post-launch",
    description: "Continued partnership to address new needs and optimize workflows."
  }
]

export function ImplementationSection() {
  return (
    <section id="implementation" className="border-t border-border bg-card py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-5xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                Controlled rollout, not a risky overhaul
              </h2>
              <p className="mb-8 text-muted-foreground md:text-lg">
                We believe in reducing risk, not creating it. Our implementation approach ensures minimal disruption while maximizing adoption.
              </p>

              <div className="space-y-4">
                {steps.map((step, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                    <div>
                      <h3 className="font-semibold text-foreground">{step.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="rounded-xl border border-border bg-background p-6">
                <div className="mb-6 flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-accent/10" />
                  <div>
                    <div className="h-3 w-32 rounded bg-muted" />
                    <div className="mt-2 h-2 w-24 rounded bg-muted/70" />
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">1</div>
                    <div className="flex-1">
                      <div className="h-2 w-full rounded-full bg-muted">
                        <div className="h-2 w-full rounded-full bg-accent" />
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground">Discovery</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">2</div>
                    <div className="flex-1">
                      <div className="h-2 w-full rounded-full bg-muted">
                        <div className="h-2 w-full rounded-full bg-accent" />
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground">Build</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">3</div>
                    <div className="flex-1">
                      <div className="h-2 w-full rounded-full bg-muted">
                        <div className="h-2 w-3/4 rounded-full bg-accent" />
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground">Deploy</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-xs font-bold text-muted-foreground">4</div>
                    <div className="flex-1">
                      <div className="h-2 w-full rounded-full bg-muted">
                        <div className="h-2 w-1/4 rounded-full bg-accent" />
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground">Optimize</span>
                  </div>
                </div>

                <div className="mt-6 rounded-lg bg-muted/50 p-4">
                  <p className="text-xs text-muted-foreground">
                    Current phase: <span className="font-medium text-foreground">Active Support</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
