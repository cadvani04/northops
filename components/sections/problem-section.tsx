import { AlertCircle, Eye, Clock, Users, Wrench } from "lucide-react"

const problems = [
  {
    icon: AlertCircle,
    title: "Inventory not clearly tied to specific jobs",
    description: "Parts were tracked globally but not linked to individual projects, making job costing inaccurate."
  },
  {
    icon: Eye,
    title: "Limited visibility into who pulled materials",
    description: "No clear audit trail meant accountability gaps and difficulty tracking down missing parts."
  },
  {
    icon: Clock,
    title: "Delays caused by missing or incorrect parts",
    description: "Field teams often arrived on-site only to discover they were missing critical components."
  },
  {
    icon: Users,
    title: "Manual coordination between purchasing and field teams",
    description: "Communication relied on phone calls and sticky notes, leading to frequent miscommunication."
  },
  {
    icon: Wrench,
    title: "Existing tools didn&apos;t match real workflows",
    description: "Off-the-shelf software required the team to change how they worked, not the other way around."
  }
]

export function ProblemSection() {
  return (
    <section id="problem" className="border-t border-border bg-card py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            The operational bottlenecks
          </h2>
          <p className="mb-12 text-muted-foreground md:text-lg">
            Before the system, Total Fire faced these challenges daily
          </p>
        </div>

        <div className="mx-auto grid max-w-4xl gap-4">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="flex items-start gap-4 rounded-lg border border-border bg-background p-5 transition-colors hover:border-accent/50"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted">
                <problem.icon className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{problem.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{problem.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
