"use client"

import { useEffect, useRef, useState } from "react"
import { FileX, Eye, Calculator, ShoppingCart, Clock } from "lucide-react"

const problems = [
  {
    icon: FileX,
    title: "The list gets lost",
    description: "Printed inventory gets passed around. Someone takes it home. Someone spills coffee on it. By Friday, it's gone.",
    visual: (
      <div className="relative h-full w-full">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative">
            <div className="absolute -right-2 -top-1 rotate-12 rounded border border-gray-200 bg-white p-2 opacity-40 shadow-sm">
              <div className="h-8 w-12 bg-gray-100" />
            </div>
            <div className="absolute -left-3 top-2 -rotate-6 rounded border border-gray-200 bg-white p-2 opacity-60 shadow-sm">
              <div className="h-8 w-12 bg-gray-100" />
            </div>
            <div className="relative rounded border-2 border-dashed border-red-300 bg-red-50 p-3">
              <FileX className="h-8 w-8 text-red-400" />
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-red-100 px-2 py-0.5 text-xs text-red-600">Where is it?</span>
            </div>
          </div>
        </div>
      </div>
    )
  },
  {
    icon: Eye,
    title: "Parts pulled without logging",
    description: "Guy grabs sprinkler heads on the way out. Never writes it down. You don't find out until the job needs more.",
    visual: (
      <div className="relative h-full w-full">
        <div className="flex h-full flex-col items-center justify-center gap-1">
          <div className="grid grid-cols-4 gap-1">
            {[...Array(12)].map((_, i) => (
              <div key={i} className={`h-4 w-4 rounded ${
                i === 3 || i === 7 || i === 10 ? 'border-2 border-dashed border-red-300 bg-transparent' : 'bg-muted'
              }`} />
            ))}
          </div>
          <span className="mt-2 text-xs text-red-500">3 missing - no record</span>
        </div>
      </div>
    )
  },
  {
    icon: Calculator,
    title: "Counts never match",
    description: "End of month inventory count: 847. System says 892. Shelf has 814. Nobody knows what's real.",
    visual: (
      <div className="relative h-full w-full">
        <div className="flex h-full flex-col items-center justify-center gap-2">
          <div className="flex items-center gap-2 rounded bg-muted/50 px-2 py-1">
            <span className="text-xs text-muted-foreground">List says:</span>
            <span className="text-xs font-bold">892</span>
          </div>
          <div className="flex items-center gap-2 rounded bg-amber-50 px-2 py-1">
            <span className="text-xs text-muted-foreground">Shelf has:</span>
            <span className="text-xs font-bold text-amber-600">814</span>
          </div>
          <div className="text-lg font-bold text-red-500">= ?</div>
        </div>
      </div>
    )
  },
  {
    icon: ShoppingCart,
    title: "Ordering duplicates",
    description: "You order 50 couplings. Turns out there were 40 in the back nobody knew about. Money wasted.",
    visual: (
      <div className="relative h-full w-full">
        <div className="flex h-full items-center justify-center">
          <div className="relative">
            <div className="rounded border border-amber-200 bg-amber-50 p-2">
              <div className="flex items-center gap-2">
                <ShoppingCart className="h-5 w-5 text-amber-500" />
                <span className="text-xs font-medium text-amber-700">+50 ordered</span>
              </div>
            </div>
            <div className="absolute -bottom-2 -right-2 rounded bg-red-100 px-2 py-0.5 text-xs text-red-600">
              Already had 40
            </div>
          </div>
        </div>
      </div>
    )
  },
  {
    icon: Clock,
    title: "Jobs wait on missing parts",
    description: "Crew shows up, needs fittings. Fittings aren't there. Nobody ordered them because the list was wrong.",
    visual: (
      <div className="relative h-full w-full">
        <div className="flex h-full items-center justify-center">
          <div className="relative">
            <div className="h-16 w-16 rounded-full border-4 border-red-200 bg-red-50" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Clock className="h-6 w-6 text-red-500" />
            </div>
            <div className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">!</div>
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
            This is what&apos;s actually happening
          </h2>
          <p className="mb-12 text-muted-foreground md:text-lg">
            Every purchasing manager we talk to has the same story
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
