"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Play, FileSpreadsheet, Package, ClipboardCheck, Bell, BarChart3, FileText, Truck, Users, AlertTriangle } from "lucide-react"
import { useEffect, useState } from "react"

export function HeroSection() {
  const [activeModule, setActiveModule] = useState(0)
  const modules = ["Inventory", "Jobs", "POs", "Logs"]
  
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
            <FileSpreadsheet className="h-4 w-4" />
            For Purchasing Managers Tired of Spreadsheet Hell
          </div>

          <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
            Your inventory list is getting passed around the shop. Then it disappears. Then boom.
          </h1>

          <p className="mx-auto mb-8 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl">
            Parts pulled without logging. Lists scribbled on paper. Nobody knows what&apos;s actually in the warehouse. You&apos;re ordering duplicates of what you already have - or running out of what you need mid-job.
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

          {/* Value props - Purchasing Manager Specific */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="group rounded-xl border border-border bg-card/80 p-4 backdrop-blur-sm transition-all hover:border-accent/50 hover:shadow-lg">
              <div className="mb-2 flex items-center justify-center">
                <div className="rounded-lg bg-accent/10 p-2">
                  <Package className="h-5 w-5 text-accent" />
                </div>
              </div>
              <p className="text-sm font-medium text-foreground">Know exactly what&apos;s in stock - right now</p>
            </div>
            <div className="group rounded-xl border border-border bg-card/80 p-4 backdrop-blur-sm transition-all hover:border-accent/50 hover:shadow-lg">
              <div className="mb-2 flex items-center justify-center">
                <div className="rounded-lg bg-accent/10 p-2">
                  <ClipboardCheck className="h-5 w-5 text-accent" />
                </div>
              </div>
              <p className="text-sm font-medium text-foreground">Every pull logged automatically</p>
            </div>
            <div className="group rounded-xl border border-border bg-card/80 p-4 backdrop-blur-sm transition-all hover:border-accent/50 hover:shadow-lg">
              <div className="mb-2 flex items-center justify-center">
                <div className="rounded-lg bg-accent/10 p-2">
                  <Bell className="h-5 w-5 text-accent" />
                </div>
              </div>
              <p className="text-sm font-medium text-foreground">Alerts before you run out</p>
            </div>
          </div>
        </div>

        {/* Dashboard Preview - Purchasing Manager View */}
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
                  ops.totalfire.com/inventory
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
                    <Package className="h-4 w-4 text-accent" />
                    <span className="text-xs font-medium text-foreground">Inventory</span>
                  </div>
                  {[
                    { icon: ClipboardCheck, label: "Active Jobs" },
                    { icon: Truck, label: "Purchase Orders" },
                    { icon: FileText, label: "Pull History" },
                    { icon: Users, label: "Who Pulled What" },
                    { icon: Bell, label: "Low Stock Alerts" },
                    { icon: BarChart3, label: "Reports" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 rounded-lg px-3 py-2 text-muted-foreground transition-colors hover:bg-muted/50">
                      <item.icon className="h-4 w-4" />
                      <span className="text-xs">{item.label}</span>
                    </div>
                  ))}
                </div>
                
                {/* Main content */}
                <div className="space-y-4 md:col-span-3">
                  {/* Stats row - Inventory Focused */}
                  <div className="grid gap-3 sm:grid-cols-4">
                    {[
                      { label: "Total Parts", value: "2,847", change: "Across 142 SKUs", icon: Package, color: "text-sky-500" },
                      { label: "Allocated", value: "486", change: "To active jobs", icon: ClipboardCheck, color: "text-emerald-500" },
                      { label: "Low Stock Items", value: "3", change: "Need reorder", icon: AlertTriangle, color: "text-amber-500" },
                      { label: "Pending POs", value: "5", change: "$12,400 incoming", icon: Truck, color: "text-violet-500" },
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
                  
                  {/* Activity & Inventory */}
                  <div className="grid gap-4 md:grid-cols-2">
                    {/* Pull Activity Log */}
                    <div className="rounded-xl border border-border bg-card p-4">
                      <div className="mb-3 flex items-center justify-between">
                        <span className="text-sm font-medium text-foreground">Who Pulled What</span>
                        <span className="flex items-center gap-1 text-xs text-emerald-500">
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                          Live
                        </span>
                      </div>
                      <div className="space-y-2">
                        {[
                          { user: "Mike R.", action: "Pulled 24x 1/2\" sprinkler heads", job: "Job #1042", time: "Just now", color: "border-l-emerald-500" },
                          { user: "Sarah K.", action: "Pulled 8x 2\" Victaulic couplings", job: "Job #1039", time: "12m ago", color: "border-l-sky-500" },
                          { user: "System", action: "Low stock alert: 1\" valves (4 left)", job: "", time: "25m ago", color: "border-l-amber-500" },
                          { user: "John D.", action: "Returned 6x unused fittings", job: "Job #1038", time: "1h ago", color: "border-l-violet-500" },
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
                    
                    {/* Current Inventory */}
                    <div className="rounded-xl border border-border bg-card p-4">
                      <div className="mb-3 flex items-center justify-between">
                        <span className="text-sm font-medium text-foreground">Inventory Snapshot</span>
                        <span className="rounded-full bg-sky-500/10 px-2 py-0.5 text-xs font-medium text-sky-600">142 SKUs</span>
                      </div>
                      <div className="space-y-2">
                        {[
                          { name: "1/2\" Sprinkler Heads", stock: 847, allocated: 142, status: "good" },
                          { name: "2\" Victaulic Couplings", stock: 124, allocated: 32, status: "good" },
                          { name: "1\" Viking Valves", stock: 4, allocated: 2, status: "low" },
                          { name: "Pipe Hangers (assorted)", stock: 312, allocated: 86, status: "good" },
                        ].map((item, i) => (
                          <div key={i} className="rounded-lg bg-muted/30 p-2">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-medium text-foreground">{item.name}</span>
                              <span className={`rounded-full px-2 py-0.5 text-xs ${
                                item.status === "low" 
                                  ? "bg-amber-100 text-amber-600" 
                                  : "bg-emerald-100 text-emerald-600"
                              }`}>
                                {item.stock} in stock
                              </span>
                            </div>
                            <div className="mt-1 flex items-center justify-between">
                              <span className="text-xs text-muted-foreground">{item.allocated} allocated to jobs</span>
                              <span className="text-xs text-muted-foreground">{item.stock - item.allocated} available</span>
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
          
          {/* Floating notifications - Purchasing Manager Specific */}
          <div className="absolute -right-2 top-24 hidden animate-pulse rounded-lg border border-amber-200 bg-amber-50 p-3 shadow-lg lg:block">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-500" />
              <span className="text-xs text-amber-700">Low stock: 1&quot; Valves (4 left)</span>
            </div>
          </div>
          <div className="absolute -left-2 bottom-32 hidden rounded-lg border border-emerald-200 bg-emerald-50 p-3 shadow-lg lg:block">
            <div className="flex items-center gap-2">
              <Truck className="h-4 w-4 text-emerald-500" />
              <span className="text-xs text-emerald-700">PO #892 arrived - 48 items received</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
