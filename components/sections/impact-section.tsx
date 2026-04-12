"use client"

import { useEffect, useRef, useState } from "react"
import { TrendingDown, Users, Clock, Package, FileCheck } from "lucide-react"

const outcomes = [
  {
    icon: TrendingDown,
    title: "Fewer job delays",
    description: "Parts allocated before crews arrive on site. No more waiting on missing fittings.",
    color: "from-emerald-500 to-teal-500",
    bgColor: "bg-emerald-500/10",
    iconColor: "text-emerald-500"
  },
  {
    icon: Package,
    title: "Stop losing inventory",
    description: "Every sprinkler head, valve, and coupling tracked. End of month counts finally match.",
    color: "from-sky-500 to-cyan-500",
    bgColor: "bg-sky-500/10",
    iconColor: "text-sky-500"
  },
  {
    icon: Users,
    title: "Know who pulled what",
    description: "Full audit trail for every part movement. No more finger pointing or inventory mysteries.",
    color: "from-amber-500 to-orange-500",
    bgColor: "bg-amber-500/10",
    iconColor: "text-amber-500"
  },
  {
    icon: Clock,
    title: "Reorder before you run out",
    description: "Low stock alerts mean you order from Viking and Victaulic before it's a crisis.",
    color: "from-violet-500 to-purple-500",
    bgColor: "bg-violet-500/10",
    iconColor: "text-violet-500"
  },
  {
    icon: FileCheck,
    title: "Inspection-ready records",
    description: "Documentation tied to every job. Pull reports in seconds, not hours.",
    color: "from-rose-500 to-pink-500",
    bgColor: "bg-rose-500/10",
    iconColor: "text-rose-500"
  }
]

export function ImpactSection() {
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
    <section ref={sectionRef} className="border-t border-border bg-card py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className={`mx-auto max-w-3xl text-center transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            What changes when your ops are dialed in
          </h2>
          <p className="mb-12 text-muted-foreground md:text-lg">
            Total Fire saw these results within the first month
          </p>
        </div>

        {/* Bento grid layout */}
        <div className={`mx-auto grid max-w-5xl gap-4 transition-all delay-200 duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          {/* Top row - 2 large cards */}
          <div className="grid gap-4 md:grid-cols-2">
            {outcomes.slice(0, 2).map((outcome, index) => (
              <div
                key={index}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`group relative overflow-hidden rounded-2xl border border-border bg-background p-8 transition-all duration-500 hover:border-transparent hover:shadow-2xl ${
                  hoveredIndex === index ? 'scale-[1.02]' : ''
                }`}
              >
                {/* Gradient background on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${outcome.color} opacity-0 transition-opacity duration-500 group-hover:opacity-5`} />
                
                <div className="relative">
                  <div className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl ${outcome.bgColor} transition-transform duration-300 group-hover:scale-110`}>
                    <outcome.icon className={`h-8 w-8 ${outcome.iconColor}`} />
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-foreground">{outcome.title}</h3>
                  <p className="text-muted-foreground">{outcome.description}</p>
                </div>
                
                {/* Decorative element */}
                <div className={`absolute -bottom-8 -right-8 h-32 w-32 rounded-full bg-gradient-to-br ${outcome.color} opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-20`} />
              </div>
            ))}
          </div>
          
          {/* Bottom row - 3 smaller cards */}
          <div className="grid gap-4 sm:grid-cols-3">
            {outcomes.slice(2).map((outcome, index) => (
              <div
                key={index + 2}
                onMouseEnter={() => setHoveredIndex(index + 2)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`group relative overflow-hidden rounded-2xl border border-border bg-background p-6 transition-all duration-500 hover:border-transparent hover:shadow-2xl ${
                  hoveredIndex === index + 2 ? 'scale-[1.02]' : ''
                }`}
              >
                {/* Gradient background on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${outcome.color} opacity-0 transition-opacity duration-500 group-hover:opacity-5`} />
                
                <div className="relative">
                  <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${outcome.bgColor} transition-transform duration-300 group-hover:scale-110`}>
                    <outcome.icon className={`h-6 w-6 ${outcome.iconColor}`} />
                  </div>
                  <h3 className="mb-1 font-bold text-foreground">{outcome.title}</h3>
                  <p className="text-sm text-muted-foreground">{outcome.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
