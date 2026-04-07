import { 
  LayoutDashboard, 
  Package, 
  ClipboardList, 
  Truck, 
  Bell, 
  MessageSquare, 
  Shield 
} from "lucide-react"

const features = [
  {
    icon: LayoutDashboard,
    title: "Job tracking dashboard",
    description: "Real-time updates on job status, progress, and field team assignments"
  },
  {
    icon: Package,
    title: "Automated inventory deduction",
    description: "Inventory automatically decrements when parts are pulled for specific jobs"
  },
  {
    icon: ClipboardList,
    title: "Complete audit logs",
    description: "Every action tracked by user, job, and timestamp for full accountability"
  },
  {
    icon: Truck,
    title: "Purchase order tracking",
    description: "End-to-end visibility from vendor order to warehouse receipt"
  },
  {
    icon: Bell,
    title: "Backorder notifications",
    description: "Automatic alerts when items are on backorder affecting active jobs"
  },
  {
    icon: MessageSquare,
    title: "Threaded notes",
    description: "Internal communication tied directly to jobs for context-rich coordination"
  },
  {
    icon: Shield,
    title: "Role-based access",
    description: "Different permission levels for office staff, field teams, and managers"
  }
]

export function SolutionSection() {
  return (
    <section id="solution" className="py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            A system built around how the team actually operates
          </h2>
          <p className="mb-12 text-muted-foreground md:text-lg">
            Every feature designed to solve real operational challenges, not generic workflows
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-accent/50 hover:shadow-md"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-muted transition-colors group-hover:bg-accent/10">
                <feature.icon className="h-6 w-6 text-muted-foreground transition-colors group-hover:text-accent" />
              </div>
              <h3 className="mb-2 font-semibold text-foreground">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
