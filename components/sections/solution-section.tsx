"use client"

import { useState, useEffect, useRef } from "react"
import { 
  Package, 
  ClipboardList, 
  Truck, 
  Bell, 
  MessageSquare, 
  Shield,
  BarChart3,
  Users,
  Scan
} from "lucide-react"

const features = [
  {
    icon: Package,
    title: "Parts Inventory by Job",
    description: "Every sprinkler head, valve, and fitting tied to a job number. Real-time stock levels. Know exactly what's allocated vs available.",
    preview: (
      <div className="space-y-2">
        {[
          { part: "1/2\" Sprinkler Heads", stock: 142, allocated: 48 },
          { part: "2\" Victaulic Couplings", stock: 24, allocated: 8 },
          { part: "1\" Viking Valves", stock: 4, allocated: 2, low: true },
        ].map((item, i) => (
          <div key={i} className={`flex items-center justify-between rounded px-2 py-1 ${item.low ? 'bg-amber-50' : 'bg-muted/50'}`}>
            <span className="text-xs">{item.part}</span>
            <span className={`text-xs font-medium ${item.low ? 'text-amber-500' : 'text-foreground'}`}>
              {item.stock} ({item.allocated} alloc)
            </span>
          </div>
        ))}
      </div>
    )
  },
  {
    icon: ClipboardList,
    title: "Job-Level Tracking",
    description: "Wet systems, dry systems, inspections - track materials, labor, and progress for every job from bid to completion.",
    preview: (
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium">Hillside Learning Center</span>
          <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs text-emerald-600">Active</span>
        </div>
        <div className="text-xs text-muted-foreground">New Install - Wet System</div>
        <div className="h-1.5 w-full rounded-full bg-muted">
          <div className="h-1.5 w-2/3 rounded-full bg-accent" />
        </div>
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>142/212 parts pulled</span>
          <span>67%</span>
        </div>
      </div>
    )
  },
  {
    icon: Scan,
    title: "Full Audit Trail",
    description: "Who pulled what, when, for which job. Timestamped records for every part movement. Perfect for inspections and disputes.",
    preview: (
      <div className="space-y-1.5">
        {[
          { user: "Mike R.", action: "Pulled 24x heads", job: "#1042", time: "9:42 AM" },
          { user: "Sarah K.", action: "Returned 6x fittings", job: "#1039", time: "2:15 PM" },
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
    icon: Truck,
    title: "PO Management",
    description: "Track purchase orders from Viking, Victaulic, and your other vendors. Know what's ordered, shipped, and received.",
    preview: (
      <div className="space-y-2">
        {[
          { vendor: "Viking", status: "Shipped", po: "#892", color: "bg-sky-400" },
          { vendor: "Victaulic", status: "Pending", po: "#894", color: "bg-amber-400" },
          { vendor: "?"+"SM", status: "Received", po: "#889", color: "bg-emerald-400" },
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
    icon: Bell,
    title: "Low Stock Alerts",
    description: "Get notified before you run out of critical parts. Set thresholds per item. Never delay a job because you forgot to reorder.",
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
    icon: MessageSquare,
    title: "Job Notes & Photos",
    description: "Site conditions, client requests, change orders - all documented and tied to the job. No more lost texts.",
    preview: (
      <div className="space-y-2">
        <div className="rounded bg-muted/50 p-1.5">
          <div className="flex justify-between text-xs">
            <span className="font-medium">Mike R.</span>
            <span className="text-muted-foreground">Today</span>
          </div>
          <p className="mt-0.5 text-xs text-muted-foreground">Client wants extra coverage in server room. Adding 4 heads.</p>
        </div>
      </div>
    )
  },
  {
    icon: Shield,
    title: "Role-Based Access",
    description: "Techs see their jobs. Office sees everything. Admins control it all. Everyone gets exactly what they need.",
    preview: (
      <div className="space-y-2">
        {["Admin - Full access", "Office - Jobs + Inventory", "Field Tech - Assigned jobs only"].map((role, i) => (
          <div key={i} className="flex items-center justify-between">
            <span className="text-xs">{role}</span>
            <div className="flex gap-0.5">
              {[...Array(4)].map((_, j) => (
                <div key={j} className={`h-2 w-2 rounded-sm ${
                  (i === 0 || j < 3 - i) ? 'bg-accent' : 'bg-muted'
                }`} />
              ))}
            </div>
          </div>
        ))}
      </div>
    )
  },
  {
    icon: BarChart3,
    title: "Job Costing & Reports",
    description: "See actual vs estimated materials per job. Track margins. Export reports for billing and analysis.",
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
    title: "Crew Assignment",
    description: "See who's on which job. Track field activity. Coordinate between warehouse and job sites.",
    preview: (
      <div className="space-y-2">
        {[
          { name: "Mike R.", job: "Hillside LC", status: "On site" },
          { name: "Sarah K.", job: "Apex Mfg", status: "En route" },
          { name: "John D.", job: "—", status: "Warehouse" },
        ].map((crew, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="h-5 w-5 rounded-full bg-muted" />
            <span className="text-xs">{crew.name}</span>
            <span className="ml-auto text-xs text-muted-foreground">{crew.job}</span>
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
            Built for how fire protection actually works
          </h2>
          <p className="mb-12 text-muted-foreground md:text-lg">
            Not another generic tool. Every feature designed around sprinkler contractors.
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
