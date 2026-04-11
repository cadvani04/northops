"use client"

import { useEffect, useRef, useState } from "react"
import { Settings, ArrowRight, Building2, Workflow, Palette } from "lucide-react"

export function ImplementationSection() {
  const [isVisible, setIsVisible] = useState(false)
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
    <section ref={sectionRef} id="implementation" className="border-t border-border bg-card py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-5xl">
          <div className={`grid items-center gap-12 lg:grid-cols-2 transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
            {/* Left: Message */}
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm font-medium text-accent">
                <Settings className="h-4 w-4" />
                Custom-Built For You
              </div>
              
              <h2 className="mb-6 text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
                Your system adapts to you - not the other way around
              </h2>
              
              <p className="mb-8 text-lg text-muted-foreground">
                We don&apos;t sell a one-size-fits-all product. Every system is built from the ground up to match your company&apos;s specific workflows, terminology, and processes.
              </p>
              
              <div className="space-y-4">
                {[
                  { icon: Building2, text: "Designed around your operations" },
                  { icon: Workflow, text: "Matches your existing workflows" },
                  { icon: Palette, text: "Your branding, your dashboard" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                      <item.icon className="h-5 w-5 text-accent" />
                    </div>
                    <span className="font-medium text-foreground">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Visual */}
            <div className={`relative transition-all delay-300 duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
              <div className="relative rounded-2xl border border-border bg-background p-6 shadow-xl">
                {/* Generic template */}
                <div className="mb-4 flex items-center gap-3 opacity-40">
                  <div className="h-10 w-10 rounded-lg bg-muted" />
                  <div className="space-y-1">
                    <div className="h-3 w-24 rounded bg-muted" />
                    <div className="h-2 w-16 rounded bg-muted/70" />
                  </div>
                </div>
                
                {/* Arrow */}
                <div className="flex justify-center py-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10">
                    <ArrowRight className="h-5 w-5 rotate-90 text-accent" />
                  </div>
                </div>
                
                {/* Customized result */}
                <div className="rounded-xl border-2 border-accent bg-accent/5 p-4">
                  <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent">
                      <span className="text-sm font-bold text-accent-foreground">TF</span>
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">Total Fire Ops</div>
                      <div className="text-xs text-muted-foreground">Custom Dashboard</div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-2">
                    {["Jobs", "Inventory", "POs"].map((label) => (
                      <div key={label} className="rounded-lg bg-card p-2 text-center">
                        <div className="text-xs text-muted-foreground">{label}</div>
                        <div className="font-bold text-foreground">{Math.floor(Math.random() * 50) + 10}</div>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Floating labels */}
                <div className="absolute -left-3 top-1/4 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium shadow-lg">
                  Generic Template
                </div>
                <div className="absolute -right-3 bottom-1/4 rounded-lg border border-accent bg-accent/10 px-3 py-1.5 text-xs font-medium text-accent shadow-lg">
                  Your System
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
