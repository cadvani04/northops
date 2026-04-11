"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Play, Package, Users, ClipboardCheck, TrendingUp, Bell, Zap, BarChart3, FileText, Truck } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export function HeroSection() {
  const [activeModule, setActiveModule] = useState(0)
  const modules = ["Jobs", "Inventory", "Purchasing", "Analytics"]
  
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
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Custom Operations Systems for Field Service Businesses
          </div>

          <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
            We build the operations layer your business is missing
          </h1>

          <p className="mx-auto mb-8 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl">
            NorthOps creates custom internal systems that connect inventory, jobs, purchasing, and field teams into one platform - built specifically for how your company operates.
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

          {/* Value props */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="group rounded-xl border border-border bg-card/80 p-4 backdrop-blur-sm transition-all hover:border-accent/50 hover:shadow-lg">
              <div className="mb-2 flex items-center justify-center">
                <div className="rounded-lg bg-accent/10 p-2">
                  <Package className="h-5 w-5 text-accent" />
                </div>
              </div>
              <p className="text-sm font-medium text-foreground">Inventory tied to every job</p>
            </div>
            <div className="group rounded-xl border border-border bg-card/80 p-4 backdrop-blur-sm transition-all hover:border-accent/50 hover:shadow-lg">
              <div className="mb-2 flex items-center justify-center">
                <div className="rounded-lg bg-accent/10 p-2">
                  <ClipboardCheck className="h-5 w-5 text-accent" />
                </div>
              </div>
              <p className="text-sm font-medium text-foreground">Complete audit trail</p>
            </div>
            <div className="group rounded-xl border border-border bg-card/80 p-4 backdrop-blur-sm transition-all hover:border-accent/50 hover:shadow-lg">
              <div className="mb-2 flex items-center justify-center">
                <div className="rounded-lg bg-accent/10 p-2">
                  <Users className="h-5 w-5 text-accent" />
                </div>
              </div>
              <p className="text-sm font-medium text-foreground">Built for your workflow</p>
            </div>
          </div>
        </div>

        {/* Premium Dashboard Preview */}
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
                    { icon: ClipboardCheck, label: "Jobs" },
                    { icon: Package, label: "Inventory" },
                    { icon: Truck, label: "Purchasing" },
                    { icon: Users, label: "Teams" },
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
                  {/* Stats row */}
                  <div className="grid gap-3 sm:grid-cols-4">
                    {[
                      { label: "Active Jobs", value: "24", change: "+3 today", icon: ClipboardCheck, color: "text-emerald-500" },
                      { label: "Inventory Items", value: "1,847", change: "98% stocked", icon: Package, color: "text-sky-500" },
                      { label: "Pending POs", value: "8", change: "2 arriving", icon: Truck, color: "text-amber-500" },
                      { label: "Team Online", value: "12", change: "3 in field", icon: Users, color: "text-violet-500" },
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
                  
                  {/* Activity & Charts */}
                  <div className="grid gap-4 md:grid-cols-2">
                    {/* Recent Activity */}
                    <div className="rounded-xl border border-border bg-card p-4">
                      <div className="mb-3 flex items-center justify-between">
                        <span className="text-sm font-medium text-foreground">Live Activity</span>
                        <span className="flex items-center gap-1 text-xs text-emerald-500">
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                          Real-time
                        </span>
                      </div>
                      <div className="space-y-2">
                        {[
                          { user: "Mike R.", action: "Pulled 4x Sprinkler Heads", job: "#1042", time: "Just now", color: "border-l-emerald-500" },
                          { user: "Sarah K.", action: "Updated job notes", job: "#1039", time: "2m ago", color: "border-l-sky-500" },
                          { user: "System", action: "Low stock alert: Fire Valves", job: "", time: "5m ago", color: "border-l-amber-500" },
                          { user: "Admin", action: "PO #892 marked received", job: "", time: "12m ago", color: "border-l-violet-500" },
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
                    
                    {/* Chart placeholder */}
                    <div className="rounded-xl border border-border bg-card p-4">
                      <div className="mb-3 flex items-center justify-between">
                        <span className="text-sm font-medium text-foreground">Job Completion Rate</span>
                        <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-600">+12%</span>
                      </div>
                      <div className="flex h-32 items-end justify-between gap-2">
                        {[65, 45, 78, 52, 88, 73, 95].map((height, i) => (
                          <div key={i} className="relative flex-1">
                            <div 
                              className="w-full rounded-t-sm bg-accent/20 transition-all hover:bg-accent/40"
                              style={{ height: `${height}%` }}
                            >
                              <div 
                                className="absolute bottom-0 w-full rounded-t-sm bg-accent transition-all"
                                style={{ height: `${height * 0.7}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                        <span>Mon</span>
                        <span>Tue</span>
                        <span>Wed</span>
                        <span>Thu</span>
                        <span>Fri</span>
                        <span>Sat</span>
                        <span>Sun</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Floating notifications */}
          <div className="absolute -right-2 top-24 hidden animate-pulse rounded-lg border border-border bg-card p-3 shadow-lg lg:block">
            <div className="flex items-center gap-2">
              <Bell className="h-4 w-4 text-amber-500" />
              <span className="text-xs text-foreground">Low stock: Fire Valves</span>
            </div>
          </div>
          <div className="absolute -left-2 bottom-32 hidden rounded-lg border border-border bg-card p-3 shadow-lg lg:block">
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-emerald-500" />
              <span className="text-xs text-foreground">Job #1042 completed</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
