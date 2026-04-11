"use client"

import { useEffect, useRef, useState } from "react"
import { Play } from "lucide-react"

export function VideoDemoSection() {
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
    <section ref={sectionRef} id="demo-video" className="py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className={`mx-auto max-w-3xl text-center transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            See it in action
          </h2>
          <p className="mb-12 text-muted-foreground md:text-lg">
            Watch how Total Fire uses the system daily
          </p>
        </div>

        <div className={`mx-auto max-w-5xl transition-all delay-200 duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="relative mx-auto max-w-4xl overflow-hidden rounded-2xl border border-border bg-black shadow-2xl">
            <div className="relative w-full overflow-hidden" style={{ paddingBottom: "62.5%" }}>
              <iframe
                src="https://www.youtube.com/embed/-PlKl5xnV4M?rel=0&modestbranding=1"
                className="absolute inset-0 h-full w-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                title="Total Fire System Demo"
              />
            </div>
          </div>
          
          {/* Video highlights */}
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              { time: "0:15", label: "Dashboard Overview" },
              { time: "1:30", label: "Inventory Management" },
              { time: "3:00", label: "Job Tracking Flow" },
            ].map((highlight, i) => (
              <button
                key={i}
                className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 text-left transition-all hover:border-accent hover:shadow-md"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                  <Play className="h-4 w-4 text-accent" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">{highlight.time}</div>
                  <div className="font-medium text-foreground">{highlight.label}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
