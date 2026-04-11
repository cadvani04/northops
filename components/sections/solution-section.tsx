"use client"

import { useState, useEffect, useRef } from "react"
import { 
  LayoutDashboard, 
  Package, 
  ClipboardList, 
  Truck, 
  Bell, 
  MessageSquare, 
  Shield,
  BarChart3,
  Users
} from "lucide-react"

const features = [
  {
    icon: LayoutDashboard,
    title: "Job Tracking",
    preview: (
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium">Job #1042</span>
          <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs text-emerald-600">Active</span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-muted">
          <div className="h-1.5 w-2/3 rounded-full bg-accent" />
        </div>
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Apex Manufacturing</span>
          <span>67%</span>
        </div>
      </div>
    )
  },
  {
    icon: Package,
    title: "Inventory Control",
    preview: (
      <div className="space-y-2">
        {["Sprinkler Heads", "Fire Valves", "Pipe Fittings"].map((item, i) => (
          <div key={i} className="flex items-center justify-between rounded bg-muted/50 px-2 py-1">
            <span className="text-xs">{item}</span>
            <span className={`text-xs font-medium ${i === 1 ? 'text-amber-500' : 'text-foreground'}`}>
              {[142, 8, 89][i]}
            </span>
          </div>
        ))}
      </div>
    )
  },
  {
    icon: ClipboardList,
    title: "Audit Logs",
    preview: (
      <div className="space-y-1.5">
        {[
          { user: "Mike", action: "Pulled parts", time: "2m" },
          { user: "Sarah", action: "Updated job", time: "15m" },
        ].map((log, i) => (
          <div key={i} className="rounded bg-muted/50 p-1.5">
            <div className="flex justify-between text-xs">
              <span className="font-medium">{log.user}</span>
              <span className="text-muted-foreground">{log.time}</span>
            </div>
            <p className="text-xs text-muted-foreground">{log.action}</p>
          </div>
        ))}
      </div>
    )
  },
  {
    icon: Truck,
    title: "PO Tracking",
    preview: (
      <div className="space-y-2">
        {["Pending", "Shipped", "Received"].map((status, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className={`h-2 w-2 rounded-full ${
              i === 0 ? 'bg-amber-400' : i === 1 ? 'bg-sky-400' : 'bg-emerald-400'
            }`} />
            <span className="text-xs">{status}</span>
            <span className="ml-auto text-xs text-muted-foreground">{[3, 2, 12][i]}</span>
          </div>
        ))}
      </div>
    )
  },
  {
    icon: Bell,
    title: "Smart Alerts",
    preview: (
      <div className="space-y-2">
        <div className="flex items-center gap-2 rounded bg-amber-50 p-1.5">
          <div className="h-2 w-2 rounded-full bg-amber-400" />
          <span className="text-xs text-amber-700">Low stock: Fire Valves</span>
        </div>
        <div className="flex items-center gap-2 rounded bg-emerald-50 p-1.5">
          <div className="h-2 w-2 rounded-full bg-emerald-400" />
          <span className="text-xs text-emerald-700">PO #892 arrived</span>
        </div>
      </div>
    )
  },
  {
    icon: MessageSquare,
    title: "Job Notes",
    preview: (
      <div className="space-y-2">
        <div className="rounded bg-muted/50 p-1.5">
          <div className="flex justify-between text-xs">
            <span className="font-medium">Sarah</span>
            <span className="text-muted-foreground">9:42 AM</span>
          </div>
          <p className="mt-0.5 text-xs text-muted-foreground">Client wants extra coverage in west wing</p>
        </div>
      </div>
    )
  },
  {
    icon: Shield,
    title: "Role Access",
    preview: (
      <div className="space-y-2">
        {["Admin", "Field", "Office"].map((role, i) => (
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
    title: "Analytics",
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
    title: "Team View",
    preview: (
      <div className="space-y-2">
        {["Mike R.", "Sarah K.", "John D."].map((name, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="h-5 w-5 rounded-full bg-muted" />
            <span className="text-xs">{name}</span>
            <span className={`ml-auto text-xs ${i === 0 ? 'text-emerald-500' : 'text-muted-foreground'}`}>
              {i === 0 ? 'Online' : 'Offline'}
            </span>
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
            Built around how your team actually works
          </h2>
          <p className="mb-12 text-muted-foreground md:text-lg">
            Hover to preview each feature from a live dashboard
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
                <h3 className="text-lg font-semibold text-foreground">{feature.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
