"use client"

import { Package, FileText, History, ShoppingCart, MessageSquare } from "lucide-react"

const screens = [
  {
    title: "Parts Inventory",
    description: "Sprinkler heads, valves, fittings - all tracked by job",
    icon: Package,
    color: "bg-blue-500/10 text-blue-600",
  },
  {
    title: "Job Dashboard",
    description: "Wet systems, dry systems, inspections - full visibility",
    icon: FileText,
    color: "bg-emerald-500/10 text-emerald-600",
  },
  {
    title: "Audit Log",
    description: "Who pulled what, when, for which job",
    icon: History,
    color: "bg-amber-500/10 text-amber-600",
  },
  {
    title: "Purchase Orders",
    description: "Viking, Victaulic, and vendor tracking",
    icon: ShoppingCart,
    color: "bg-purple-500/10 text-purple-600",
  },
  {
    title: "Job Notes",
    description: "Site notes, photos, and change orders",
    icon: MessageSquare,
    color: "bg-rose-500/10 text-rose-600",
  },
]

export function ProductSection() {
  return (
    <section id="product" className="py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Inside the system
          </h2>
          <p className="mb-12 text-muted-foreground md:text-lg">
            Built specifically for fire protection operations
          </p>
        </div>

        <div className="mx-auto grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {screens.map((screen, index) => (
            <div
              key={index}
              className="group flex flex-col items-center rounded-2xl border border-border bg-card p-6 text-center transition-all hover:border-accent/50 hover:shadow-lg"
            >
              <div className={`mb-4 flex h-14 w-14 items-center justify-center rounded-xl ${screen.color} transition-transform group-hover:scale-110`}>
                <screen.icon className="h-7 w-7" />
              </div>
              <h3 className="mb-1 font-semibold text-foreground">{screen.title}</h3>
              <p className="text-xs leading-relaxed text-muted-foreground">{screen.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
