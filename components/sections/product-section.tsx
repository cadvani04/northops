const screenshots = [
  {
    title: "Inventory View",
    description: "Real-time stock levels with job allocations and reorder alerts",
    mockContent: (
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-foreground">Inventory Overview</span>
          <span className="text-xs text-muted-foreground">1,847 items</span>
        </div>
        <div className="space-y-2">
          {["Sprinkler Heads - 1\" Chrome", "Fire Extinguisher - 5lb ABC", "Pipe Fitting - 90° Elbow"].map((item, i) => (
            <div key={i} className="flex items-center justify-between rounded-md bg-muted/50 p-2 text-xs">
              <span className="text-muted-foreground">{item}</span>
              <span className="text-foreground">{(50 - i * 15).toString()}</span>
            </div>
          ))}
        </div>
      </div>
    )
  },
  {
    title: "Job Detail View",
    description: "Complete job information with materials, notes, and status history",
    mockContent: (
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-foreground">Job #1042</span>
          <span className="rounded-full bg-accent/20 px-2 py-0.5 text-xs text-accent">In Progress</span>
        </div>
        <div className="space-y-1 text-xs text-muted-foreground">
          <p>Client: Apex Manufacturing</p>
          <p>Location: 1200 Industrial Blvd</p>
          <p>Assigned: Mike, Sarah</p>
        </div>
        <div className="h-1 w-full rounded-full bg-muted">
          <div className="h-1 w-2/3 rounded-full bg-accent" />
        </div>
      </div>
    )
  },
  {
    title: "Audit Log",
    description: "Complete activity history with user, timestamp, and action details",
    mockContent: (
      <div className="space-y-3">
        <span className="text-xs font-medium text-foreground">Recent Activity</span>
        <div className="space-y-2">
          {[
            { user: "Mike", action: "Pulled 4x Sprinkler Heads", time: "2m ago" },
            { user: "Sarah", action: "Updated job notes", time: "15m ago" },
            { user: "Admin", action: "Received PO #892", time: "1h ago" }
          ].map((log, i) => (
            <div key={i} className="rounded-md bg-muted/50 p-2 text-xs">
              <div className="flex justify-between">
                <span className="font-medium text-foreground">{log.user}</span>
                <span className="text-muted-foreground">{log.time}</span>
              </div>
              <p className="text-muted-foreground">{log.action}</p>
            </div>
          ))}
        </div>
      </div>
    )
  },
  {
    title: "Purchasing / PO Flow",
    description: "Track orders from vendor quote to warehouse receipt",
    mockContent: (
      <div className="space-y-3">
        <span className="text-xs font-medium text-foreground">Purchase Orders</span>
        <div className="space-y-2">
          {[
            { po: "PO #895", vendor: "ABC Supply", status: "Pending" },
            { po: "PO #894", vendor: "FirePro Inc", status: "Shipped" },
            { po: "PO #893", vendor: "Sprinkler Co", status: "Received" }
          ].map((order, i) => (
            <div key={i} className="flex items-center justify-between rounded-md bg-muted/50 p-2 text-xs">
              <div>
                <span className="font-medium text-foreground">{order.po}</span>
                <p className="text-muted-foreground">{order.vendor}</p>
              </div>
              <span className={`rounded-full px-2 py-0.5 ${
                order.status === "Received" ? "bg-primary/20 text-primary" :
                order.status === "Shipped" ? "bg-accent/20 text-accent" :
                "bg-muted text-muted-foreground"
              }`}>{order.status}</span>
            </div>
          ))}
        </div>
      </div>
    )
  },
  {
    title: "Notes / Communication",
    description: "Threaded discussions tied to jobs for context-rich coordination",
    mockContent: (
      <div className="space-y-3">
        <span className="text-xs font-medium text-foreground">Job #1042 Notes</span>
        <div className="space-y-2">
          <div className="rounded-md bg-muted/50 p-2 text-xs">
            <div className="flex justify-between">
              <span className="font-medium text-foreground">Sarah</span>
              <span className="text-muted-foreground">Today 9:42 AM</span>
            </div>
            <p className="mt-1 text-muted-foreground">Client requested additional coverage in the west wing. Adding 6 more heads.</p>
          </div>
          <div className="rounded-md bg-accent/10 p-2 text-xs">
            <div className="flex justify-between">
              <span className="font-medium text-foreground">Mike</span>
              <span className="text-muted-foreground">Today 10:15 AM</span>
            </div>
            <p className="mt-1 text-muted-foreground">Parts pulled. Ready for install tomorrow.</p>
          </div>
        </div>
      </div>
    )
  }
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
            Purpose-built interfaces for every operational need
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {screenshots.map((screen, index) => (
            <div
              key={index}
              className="group overflow-hidden rounded-xl border border-border bg-card transition-all hover:border-accent/50 hover:shadow-lg"
            >
              <div className="border-b border-border bg-muted/30 p-4">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    <div className="h-2 w-2 rounded-full bg-border" />
                    <div className="h-2 w-2 rounded-full bg-border" />
                    <div className="h-2 w-2 rounded-full bg-border" />
                  </div>
                  <span className="text-xs text-muted-foreground">{screen.title}</span>
                </div>
              </div>
              <div className="p-4">
                {screen.mockContent}
              </div>
              <div className="border-t border-border bg-muted/20 p-4">
                <h3 className="font-semibold text-foreground">{screen.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{screen.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
