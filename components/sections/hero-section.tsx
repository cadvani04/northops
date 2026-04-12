"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Play, Flame, Package, Users, ClipboardCheck, Bell, Zap, BarChart3, FileText, Truck, Wrench, MapPin } from "lucide-react"
import { useEffect, useState } from "react"

export function HeroSection() {
  const [activeModule, setActiveModule] = useState(0)
  const modules = ["Jobs", "Parts", "POs", "Crews"]
  
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveModule((prev) => (prev + 1) % modules.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [modules.length])

  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      {/* Animated background elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-4 top-1/4 h-72 w-72 rounded-full bg-accent/5 blur-3xl" />
        <div className="absolute -right-4 top-1/2 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
      </div>
      
      <div className="container relative mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-4xl text-center">
          {/* Eyebrow */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm font-medium text-accent">
            <Flame className="h-4 w-4" />
            Operations Software for Fire Protection Contractors
          </div>

          <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
            Stop losing sprinkler heads, pipe fittings, and profit to spreadsheet chaos
          </h1>

          <p className="mx-auto mb-8 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl">
            NorthOps builds custom operations systems for fire protection contractors. Track every sprinkler head, valve, and fitting from warehouse to job site. Know who pulled what, when, and for which job.
          </p>

          <div className="mb-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" className="gap-2 bg-primary px-8 text-primary-foreground hover:bg-primary/90" asChild>
              <a href="https://calendly.com/advanicurran/30min" target="_blank" rel="noopener noreferrer">
                Book a Walkthrough
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button variant="outline" size="lg" className="gap-2 px-8" asChild>
              <a href="#demo-video" rel="noopener noreferrer">
                <Play className="h-4 w-4" />
                Watch Demo
              </a>
            </Button>
          </div>

          {/* Value props - Fire Protection Specific */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="group rounded-xl border border-border bg-card/80 p-4 backdrop-blur-sm transition-all hover:border-accent/50 hover:shadow-lg">
              <div className="mb-2 flex items-center justify-center">
                <div className="rounded-lg bg-accent/10 p-2">
                  <Package className="h-5 w-5 text-accent" />
                </div>
              </div>
              <p className="text-sm font-medium text-foreground">Every part tied to a job number</p>
            </div>
            <div className="group rounded-xl border border-border bg-card/80 p-4 backdrop-blur-sm transition-all hover:border-accent/50 hover:shadow-lg">
              <div className="mb-2 flex items-center justify-center">
                <div className="rounded-lg bg-accent/10 p-2">
                  <ClipboardCheck className="h-5 w-5 text-accent" />
                </div>
              </div>
              <p className="text-sm font-medium text-foreground">Full audit trail for inspections</p>
            </div>
            <div className="group rounded-xl border border-border bg-card/80 p-4 backdrop-blur-sm transition-all hover:border-accent/50 hover:shadow-lg">
              <div className="mb-2 flex items-center justify-center">
                <div className="rounded-lg bg-accent/10 p-2">
                  <Wrench className="h-5 w-5 text-accent" />
                </div>
              </div>
              <p className="text-sm font-medium text-foreground">Built for fire protection workflows</p>
            </div>
          </div>
        </div>

        {/* Fire Protection Dashboard Preview */}
        <div className="relative mx-auto mt-16 max-w-6xl">
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
            {/* Browser chrome */}
            <div className="flex items-center justify-between border-b border-border bg-muted/50 px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-red-400" />
                  <div className="h-3 w-3 rounded-full bg-yellow-400" />
                  <div className="h-3 w-3 rounded-full bg-green-400" />
                </div>
                <div className="hidden rounded-md bg-background/80 px-3 py-1 text-xs text-muted-foreground sm:block">
                  ops.totalfire.com/dashboard
                </div>
              </div>
              <div className="flex items-center gap-2">
                {modules.map((module, i) => (
                  <button
                    key={module}
                    onClick={() => setActiveModule(i)}
                    className={`rounded-md px-3 py-1 text-xs font-medium transition-all ${
                      activeModule === i 
                        ? "bg-accent text-accent-foreground" 
                        : "text-muted-foreground hover:bg-muted"
                    }`}
                  >
                    {module}
                  </button>
                ))}
              </div>
            </div>
            
            {/* Dashboard content */}
            <div className="bg-muted/20 p-4 md:p-6">
              <div className="grid gap-4 md:grid-cols-4">
                {/* Sidebar */}
                <div className="hidden space-y-2 rounded-xl border border-border bg-card p-3 md:block">
                  <div className="flex items-center gap-2 rounded-lg bg-accent/10 px-3 py-2">
                    <BarChart3 className="h-4 w-4 text-accent" />
                    <span className="text-xs font-medium text-foreground">Dashboard</span>
                  </div>
                  {[
                    { icon: ClipboardCheck, label: "Active Jobs" },
                    { icon: Package, label: "Parts Inventory" },
                    { icon: Truck, label: "Purchase Orders" },
                    { icon: Users, label: "Field Crews" },
                    { icon: MapPin, label: "Job Sites" },
                    { icon: FileText, label: "Reports" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 rounded-lg px-3 py-2 text-muted-foreground transition-colors hover:bg-muted/50">
                      <item.icon className="h-4 w-4" />
                      <span className="text-xs">{item.label}</span>
                    </div>
                  ))}
                </div>
                
                {/* Main content */}
                <div className="space-y-4 md:col-span-3">
                  {/* Stats row - Fire Protection Specific */}
                  <div className="grid gap-3 sm:grid-cols-4">
                    {[
                      { label: "Active Jobs", value: "18", change: "6 this week", icon: ClipboardCheck, color: "text-emerald-500" },
                      { label: "Sprinkler Heads", value: "2,847", change: "142 allocated", icon: Package, color: "text-sky-500" },
                      { label: "Pending POs", value: "5", change: "Viking, Victaulic", icon: Truck, color: "text-amber-500" },
                      { label: "Crews Out", value: "4", change: "12 techs active", icon: Users, color: "text-violet-500" },
                    ].map((stat, i) => (
                      <div key={i} className="group rounded-xl border border-border bg-card p-3 transition-all hover:border-accent/30 hover:shadow-md">
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-muted-foreground">{stat.label}</span>
                          <stat.icon className={`h-4 w-4 ${stat.color}`} />
                        </div>
                        <div className="mt-1 text-xl font-bold text-foreground">{stat.value}</div>
                        <div className="mt-1 text-xs text-muted-foreground">{stat.change}</div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Activity & Jobs */}
                  <div className="grid gap-4 md:grid-cols-2">
                    {/* Recent Activity - Fire Protection Specific */}
                    <div className="rounded-xl border border-border bg-card p-4">
                      <div className="mb-3 flex items-center justify-between">
                        <span className="text-sm font-medium text-foreground">Parts Activity</span>
                        <span className="flex items-center gap-1 text-xs text-emerald-500">
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                          Live
                        </span>
                      </div>
                      <div className="space-y-2">
                        {[
                          { user: "Mike R.", action: "Pulled 24x 1/2\" Sprinkler Heads", job: "Hillside Learning Center", time: "Just now", color: "border-l-emerald-500" },
                          { user: "Sarah K.", action: "Pulled 8x 2\" Victaulic Couplings", job: "Apex Manufacturing", time: "12m ago", color: "border-l-sky-500" },
                          { user: "System", action: "Low stock: 1\" Viking Valves (4 left)", job: "", time: "25m ago", color: "border-l-amber-500" },
                          { user: "John D.", action: "Returned 6x unused pipe fittings", job: "Cedar Medical", time: "1h ago", color: "border-l-violet-500" },
                        ].map((activity, i) => (
                          <div key={i} className={`rounded-lg border-l-2 bg-muted/30 p-2 ${activity.color}`}>
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-medium text-foreground">{activity.user}</span>
                              <span className="text-xs text-muted-foreground">{activity.time}</span>
                            </div>
                            <p className="mt-0.5 text-xs text-muted-foreground">
                              {activity.action} {activity.job && <span className="text-accent">{activity.job}</span>}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    {/* Active Jobs */}
                    <div className="rounded-xl border border-border bg-card p-4">
                      <div className="mb-3 flex items-center justify-between">
                        <span className="text-sm font-medium text-foreground">Active Jobs</span>
                        <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-600">18 Active</span>
                      </div>
                      <div className="space-y-2">
                        {[
                          { name: "Hillside Learning Center", type: "New Install - Wet System", progress: 67, parts: "142/212" },
                          { name: "Apex Manufacturing", type: "Retrofit - Dry System", progress: 34, parts: "89/260" },
                          { name: "Cedar Medical Center", type: "Inspection & Repair", progress: 90, parts: "12/12" },
                        ].map((job, i) => (
                          <div key={i} className="rounded-lg bg-muted/30 p-2">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-medium text-foreground">{job.name}</span>
                              <span className="text-xs text-muted-foreground">{job.parts} parts</span>
                            </div>
                            <p className="mt-0.5 text-xs text-muted-foreground">{job.type}</p>
                            <div className="mt-2 h-1.5 w-full rounded-full bg-muted">
                              <div className="h-1.5 rounded-full bg-accent" style={{ width: `${job.progress}%` }} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Floating notifications - Fire Protection Specific */}
          <div className="absolute -right-2 top-24 hidden animate-pulse rounded-lg border border-border bg-card p-3 shadow-lg lg:block">
            <div className="flex items-center gap-2">
              <Bell className="h-4 w-4 text-amber-500" />
              <span className="text-xs text-foreground">Low stock: Viking Valves</span>
            </div>
          </div>
          <div className="absolute -left-2 bottom-32 hidden rounded-lg border border-border bg-card p-3 shadow-lg lg:block">
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-emerald-500" />
              <span className="text-xs text-foreground">PO #892 from Victaulic arrived</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
