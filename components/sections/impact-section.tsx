import { TrendingDown, Users, Zap, Search, BarChart3 } from "lucide-react"

const outcomes = [
  {
    icon: TrendingDown,
    title: "Reduced part-related job delays",
    description: "Jobs start on time with the right materials already allocated"
  },
  {
    icon: Users,
    title: "Improved accountability across teams",
    description: "Clear audit trails show exactly who did what and when"
  },
  {
    icon: Zap,
    title: "Faster coordination between office and field",
    description: "Real-time updates eliminate back-and-forth phone calls"
  },
  {
    icon: Search,
    title: "Less manual tracking and follow-up",
    description: "Automated workflows replace spreadsheets and sticky notes"
  },
  {
    icon: BarChart3,
    title: "Clear visibility into inventory and job status",
    description: "Dashboards provide instant answers to common questions"
  }
]

export function ImpactSection() {
  return (
    <section className="border-t border-border bg-card py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Operational impact
          </h2>
          <p className="mb-12 text-muted-foreground md:text-lg">
            Tangible improvements in day-to-day operations
          </p>
        </div>

        <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2 lg:grid-cols-3">
          {outcomes.map((outcome, index) => (
            <div key={index} className="text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-accent/10">
                <outcome.icon className="h-7 w-7 text-accent" />
              </div>
              <h3 className="mb-2 font-semibold text-foreground">{outcome.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{outcome.description}</p>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-16 max-w-2xl rounded-xl border border-border bg-background p-6 text-center">
          <p className="text-sm italic text-muted-foreground">
            &quot;Metrics available upon request. We focus on real operational improvements, not vanity numbers.&quot;
          </p>
        </div>
      </div>
    </section>
  )
}
