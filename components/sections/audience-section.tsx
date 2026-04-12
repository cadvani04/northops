import { Flame, Building2, Wrench, HardHat } from "lucide-react"

const audiences = [
  {
    icon: Flame,
    label: "Fire sprinkler contractors"
  },
  {
    icon: Building2,
    label: "Commercial fire protection"
  },
  {
    icon: Wrench,
    label: "Sprinkler service companies"
  },
  {
    icon: HardHat,
    label: "Multi-crew operations"
  }
]

export function AudienceSection() {
  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Built for fire protection contractors
          </h2>
          <p className="mb-12 text-lg text-muted-foreground md:text-xl">
            If you install, service, or inspect fire sprinkler systems and you&apos;re tired of spreadsheet chaos, this is for you.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {audiences.map((audience, index) => (
              <div
                key={index}
                className="flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2"
              >
                <audience.icon className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium text-foreground">{audience.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
