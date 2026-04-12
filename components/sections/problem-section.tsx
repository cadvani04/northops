"use client"

import { useEffect, useRef, useState } from "react"
import { Package, Eye, Clock, FileX, Truck } from "lucide-react"

const problems = [
  {
    icon: Package,
    title: "Sprinkler heads vanish from inventory",
    description: "Parts get pulled but never logged. End of month counts never match. You're buying duplicates of what you already have.",
    visual: (
      <div className="relative h-full w-full">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="grid grid-cols-3 gap-2">
            {[...Array(9)].map((_, i) => (
              <div key={i} className={`h-8 w-8 rounded transition-all ${i === 4 || i === 7 ? 'border-2 border-dashed border-red-300 bg-red-50' : 'bg-red-100'}`}>
                {(i === 4 || i === 7) && <span className="flex h-full items-center justify-center text-xs text-red-400">?</span>}
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  },
  {
    icon: Eye,
    title: "No idea who pulled what",
    description: "Tech says he didn't take it. Warehouse says it was there yesterday. No audit trail means no accountability.",
    visual: (
      <div className="relative h-full w-full">
        <div className="flex h-full flex-col items-center justify-center gap-1">
          {["Mike R.", "Sarah K.", "???", "John D."].map((name, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className={`h-3 w-3 rounded-full ${i === 2 ? 'bg-red-300' : 'bg-muted'}`} />
              <div className={`text-xs ${i === 2 ? 'font-medium text-red-500' : 'text-muted-foreground'}`}>{name}</div>
              <div className={`h-2 w-12 rounded ${i === 2 ? 'bg-red-200' : 'bg-muted'}`} />
            </div>
          ))}
        </div>
      </div>
    )
  },
  {
    icon: Clock,
    title: "Crews waiting on missing fittings",
    description: "Tech arrives on site. Needs 2\" Victaulic couplings. Nobody ordered them. Job gets pushed. Client gets angry.",
    visual: (
      <div className="relative h-full w-full">
        <div className="flex h-full items-center justify-center">
          <div className="relative">
            <div className="h-20 w-20 rounded-full border-4 border-amber-200 bg-amber-50" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Clock className="h-8 w-8 text-amber-500" />
            </div>
            <div className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">!</div>
          </div>
        </div>
      </div>
    )
  },
  {
    icon: FileX,
    title: "POs lost in email threads",
    description: "Did Viking ship that order? When does Victaulic arrive? Nobody knows because it's buried in someone's inbox.",
    visual: (
      <div className="relative h-full w-full">
        <div className="flex h-full items-center justify-center">
          <div className="relative">
            <div className="h-16 w-24 rounded-lg border-2 border-dashed border-muted bg-muted/30" />
            <div className="absolute -bottom-2 -right-2 h-12 w-16 rotate-12 rounded-lg border-2 border-red-300 bg-red-50">
              <FileX className="mx-auto mt-2 h-6 w-6 text-red-400" />
            </div>
          </div>
        </div>
      </div>
    )
  },
  {
    icon: Truck,
    title: "Vendors and job costs disconnected",
    description: "Parts show up but you can't tie them to jobs. Margins are a mystery until it's too late.",
    visual: (
      <div className="relative h-full w-full">
        <div className="flex h-full items-center justify-center gap-4">
          <div className="flex flex-col items-center gap-1">
            <Truck className="h-6 w-6 text-muted-foreground" />
            <div className="h-1 w-8 rounded bg-orange-300" />
          </div>
          <div className="text-2xl text-muted-foreground">?</div>
          <div className="flex flex-col items-center gap-1">
            <Package className="h-6 w-6 text-muted-foreground" />
            <div className="h-1 w-8 rounded bg-orange-300" />
          </div>
        </div>
      </div>
    )
  }
]

export function ProblemSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const sectionRef = useRef<HTMLElement>(null)
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )
    
    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }
    
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="problem" className="border-t border-border bg-card py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className={`mx-auto max-w-3xl text-center transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Sound familiar?
          </h2>
          <p className="mb-12 text-muted-foreground md:text-lg">
            Every fire protection contractor we talk to has these same problems
          </p>
        </div>

        <div className={`mx-auto grid max-w-5xl gap-4 transition-all delay-200 duration-700 sm:grid-cols-2 lg:grid-cols-5 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          {problems.map((problem, index) => (
            <div
              key={index}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`group relative overflow-hidden rounded-2xl border-2 transition-all duration-300 ${
                hoveredIndex === index 
                  ? 'border-accent bg-accent/5 shadow-xl' 
                  : 'border-border bg-background hover:border-accent/50'
              }`}
            >
              {/* Visual area */}
              <div className="h-32 p-4">
                {problem.visual}
              </div>
              
              {/* Title area */}
              <div className="border-t border-border bg-card p-4">
                <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-muted transition-colors group-hover:bg-accent/10">
                  <problem.icon className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-accent" />
                </div>
                <h3 className="text-sm font-semibold text-foreground">{problem.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
