"use client"

import { useState, useEffect, useRef } from "react"
import { 
  Package, 
  ClipboardList, 
  Truck, 
  Bell, 
  Search, 
  History,
  BarChart3,
  Users,
  Scan
} from "lucide-react"

const features = [
  {
    icon: Package,
    title: "Real-Time Inventory",
    description: "See exactly what's in stock right now. Not yesterday. Not what the list says. What's actually on the shelf.",
    preview: (
      <div className="space-y-2">
        {[
          { part: "1/2\" Sprinkler Heads", stock: 847, status: "good" },
          { part: "2\" Victaulic Couplings", stock: 124, status: "good" },
          { part: "1\" Viking Valves", stock: 4, status: "low" },
        ].map((item, i) => (
          <div key={i} className={`flex items-center justify-between rounded px-2 py-1 ${item.status === 'low' ? 'bg-amber-50' : 'bg-muted/50'}`}>
            <span className="text-xs">{item.part}</span>
            <span className={`text-xs font-medium ${item.status === 'low' ? 'text-amber-500' : 'text-foreground'}`}>
              {item.stock}
            </span>
          </div>
        ))}
      </div>
    )
  },
  {
    icon: Scan,
    title: "Every Pull Logged",
    description: "Who took what, when, for which job. Automatic. No paper. No forgetting. Full history.",
    preview: (
      <div className="space-y-1.5">
        {[
          { user: "Mike R.", action: "Pulled 24x heads", job: "#1042", time: "9:42 AM" },
          { user: "Sarah K.", action: "Pulled 8x couplings", job: "#1039", time: "2:15 PM" },
        ].map((log, i) => (
          <div key={i} className="rounded bg-muted/50 p-1.5">
            <div className="flex justify-between text-xs">
              <span className="font-medium">{log.user}</span>
              <span className="text-muted-foreground">{log.time}</span>
            </div>
            <p className="text-xs text-muted-foreground">{log.action} <span className="text-accent">{log.job}</span></p>
          </div>
        ))}
      </div>
    )
  },
  {
    icon: ClipboardList,
    title: "Tied to Jobs",
    description: "See what's allocated to each job. Know what's available vs. what's spoken for.",
    preview: (
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium">Job #1042</span>
          <span className="rounded-full bg-sky-100 px-2 py-0.5 text-xs text-sky-600">142 parts</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium">Job #1039</span>
          <span className="rounded-full bg-sky-100 px-2 py-0.5 text-xs text-sky-600">89 parts</span>
        </div>
        <div className="text-xs text-muted-foreground">2,616 available (not allocated)</div>
      </div>
    )
  },
  {
    icon: Bell,
    title: "Low Stock Alerts",
    description: "Get notified before you run out. Set your own thresholds. Never emergency order again.",
    preview: (
      <div className="space-y-2">
        <div className="flex items-center gap-2 rounded bg-amber-50 p-1.5">
          <div className="h-2 w-2 rounded-full bg-amber-400" />
          <span className="text-xs text-amber-700">1&quot; Viking Valves: 4 left</span>
        </div>
        <div className="flex items-center gap-2 rounded bg-red-50 p-1.5">
          <div className="h-2 w-2 rounded-full bg-red-400" />
          <span className="text-xs text-red-700">2&quot; Couplings: 2 left</span>
        </div>
      </div>
    )
  },
  {
    icon: Truck,
    title: "PO Tracking",
    description: "Know what's on order, what's shipped, what's received. No more digging through emails.",
    preview: (
      <div className="space-y-2">
        {[
          { vendor: "Viking", status: "Shipped", po: "#892", color: "bg-sky-400" },
          { vendor: "Victaulic", status: "Pending", po: "#894", color: "bg-amber-400" },
          { vendor: "Ferguson", status: "Received", po: "#889", color: "bg-emerald-400" },
        ].map((order, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className={`h-2 w-2 rounded-full ${order.color}`} />
            <span className="text-xs">{order.vendor}</span>
            <span className="text-xs text-muted-foreground">{order.po}</span>
            <span className="ml-auto text-xs text-muted-foreground">{order.status}</span>
          </div>
        ))}
      </div>
    )
  },
  {
    icon: Search,
    title: "Find Anything Instantly",
    description: "Search by part number, description, vendor, job. Find it in seconds, not minutes.",
    preview: (
      <div className="space-y-2">
        <div className="flex items-center gap-2 rounded border border-border bg-background px-2 py-1.5">
          <Search className="h-3 w-3 text-muted-foreground" />
          <span className="text-xs text-muted-foreground">1/2&quot; sprinkler...</span>
        </div>
        <div className="rounded bg-muted/50 p-1.5">
          <span className="text-xs font-medium">3 results found</span>
        </div>
      </div>
    )
  },
  {
    icon: History,
    title: "Full Audit Trail",
    description: "Complete history of every part movement. Perfect for end-of-month reconciliation.",
    preview: (
      <div className="space-y-1">
        {["Apr 11 - 47 transactions", "Apr 10 - 52 transactions", "Apr 9 - 38 transactions"].map((day, i) => (
          <div key={i} className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">{day}</span>
            <div className="h-1 w-12 rounded bg-accent/30">
              <div className="h-1 rounded bg-accent" style={{ width: `${70 + i * 10}%` }} />
            </div>
          </div>
        ))}
      </div>
    )
  },
  {
    icon: BarChart3,
    title: "Usage Reports",
    description: "See what you're using most. Track trends. Make smarter ordering decisions.",
    preview: (
      <div className="flex h-full items-end justify-between gap-1 pt-2">
        {[40, 65, 45, 80, 60, 90, 75].map((h, i) => (
          <div key={i} className="flex-1 rounded-t bg-accent/60" style={{ height: `${h}%` }} />
        ))}
      </div>
    )
  },
  {
    icon: Users,
    title: "Team Access",
    description: "Everyone sees the same inventory. Warehouse, office, field - one source of truth.",
    preview: (
      <div className="space-y-2">
        {[
          { name: "Office", access: "Full access" },
          { name: "Warehouse", access: "Pulls & receives" },
          { name: "Field Techs", access: "View allocated" },
        ].map((role, i) => (
          <div key={i} className="flex items-center justify-between">
            <span className="text-xs">{role.name}</span>
            <span className="text-xs text-muted-foreground">{role.access}</span>
          </div>
        ))}
      </div>
    )
  }
]

export function SolutionSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )
    
    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }
    
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="solution" className="py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className={`mx-auto max-w-3xl text-center transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            What changes when everything is in one system
          </h2>
          <p className="mb-12 text-muted-foreground md:text-lg">
            No more paper lists. No more guessing. No more &quot;who took that?&quot;
          </p>
        </div>

        <div className={`mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3 transition-all delay-200 duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          {features.map((feature, index) => (
            <div
              key={index}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:border-accent hover:shadow-xl"
            >
              {/* Preview area - shows on hover */}
              <div className={`absolute inset-0 bg-card p-4 transition-all duration-300 ${
                hoveredIndex === index ? 'opacity-100' : 'opacity-0'
              }`}>
                <div className="mb-2 flex items-center gap-2 border-b border-border pb-2">
                  <div className="flex gap-1">
                    <div className="h-2 w-2 rounded-full bg-red-400" />
                    <div className="h-2 w-2 rounded-full bg-yellow-400" />
                    <div className="h-2 w-2 rounded-full bg-green-400" />
                  </div>
                  <span className="text-xs text-muted-foreground">{feature.title}</span>
                </div>
                <div className="h-24">
                  {feature.preview}
                </div>
              </div>
              
              {/* Default state */}
              <div className={`p-6 transition-all duration-300 ${
                hoveredIndex === index ? 'opacity-0' : 'opacity-100'
              }`}>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-muted transition-colors group-hover:bg-accent/10">
                  <feature.icon className="h-6 w-6 text-muted-foreground transition-colors group-hover:text-accent" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
