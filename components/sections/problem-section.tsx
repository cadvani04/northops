"use client"

import { useEffect, useRef, useState } from "react"
import { AlertCircle, Eye, Clock, Users, Wrench } from "lucide-react"

const problems = [
  {
    icon: AlertCircle,
    title: "Inventory not tied to jobs",
    visual: (
      <div className="relative h-full w-full">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="grid grid-cols-3 gap-2">
            {[...Array(9)].map((_, i) => (
              <div key={i} className="h-8 w-8 rounded bg-red-100 transition-all hover:bg-red-200" />
            ))}
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="rounded-full bg-white/90 p-2 shadow-lg">
              <span className="text-lg font-bold text-red-500">?</span>
            </div>
          </div>
        </div>
      </div>
    )
  },
  {
    icon: Eye,
    title: "No visibility on who pulled what",
    visual: (
      <div className="relative h-full w-full">
        <div className="flex h-full flex-col items-center justify-center gap-1">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-muted" />
              <div className="h-2 w-16 rounded bg-muted" />
              <div className="h-2 w-8 rounded bg-red-200" />
            </div>
          ))}
        </div>
      </div>
    )
  },
  {
    icon: Clock,
    title: "Jobs delayed by missing parts",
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
    icon: Users,
    title: "Manual coordination chaos",
    visual: (
      <div className="relative h-full w-full">
        <div className="flex h-full items-center justify-center gap-4">
          <div className="flex flex-col items-center gap-1">
            <div className="h-8 w-8 rounded-full bg-muted" />
            <div className="h-1 w-12 rounded bg-orange-300" />
          </div>
          <div className="flex flex-col items-center gap-1">
            <div className="h-8 w-8 rounded-full bg-muted" />
            <div className="h-1 w-12 rounded bg-orange-300" />
          </div>
          <div className="flex flex-col items-center gap-1">
            <div className="h-8 w-8 rounded-full bg-muted" />
            <div className="h-1 w-12 rounded bg-orange-300" />
          </div>
        </div>
      </div>
    )
  },
  {
    icon: Wrench,
    title: "Tools don&apos;t match workflows",
    visual: (
      <div className="relative h-full w-full">
        <div className="flex h-full items-center justify-center">
          <div className="relative">
            <div className="h-16 w-24 rounded-lg border-2 border-dashed border-muted bg-muted/30" />
            <div className="absolute -bottom-2 -right-2 h-12 w-16 rotate-12 rounded-lg border-2 border-red-300 bg-red-50" />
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
          <h2 className="mb-12 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            The operational bottlenecks
          </h2>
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
