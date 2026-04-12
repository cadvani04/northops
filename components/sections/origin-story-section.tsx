"use client"

import { useEffect, useRef, useState } from "react"
import { 
  FileSpreadsheet, 
  MessageSquare, 
  Phone, 
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Layers,
  Flame,
  Package,
  Truck,
} from "lucide-react"

export function OriginStorySection() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeStage, setActiveStage] = useState(0)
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
  
  useEffect(() => {
    if (isVisible) {
      const interval = setInterval(() => {
        setActiveStage((prev) => (prev + 1) % 3)
      }, 2500)
      return () => clearInterval(interval)
    }
  }, [isVisible])
  
  return (
    <section 
      ref={sectionRef}
      className="relative overflow-hidden border-t border-border/40 bg-secondary/30 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`mx-auto max-w-3xl text-center transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
            We watched fire protection crews lose jobs to missing fittings
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            Techs standing idle because someone pulled parts without logging them. POs lost in email threads. Jobs delayed because nobody knew what was in the warehouse.
          </p>
        </div>
        
        {/* 3-Stage Visual Journey */}
        <div className={`mt-16 transition-all delay-300 duration-700 md:mt-20 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="flex flex-col items-center justify-center gap-6 md:flex-row md:gap-4">
            
            {/* Stage 1: Fragmentation */}
            <div 
              className={`group relative cursor-pointer transition-all duration-500 ${activeStage === 0 ? 'scale-105' : 'scale-95 opacity-60'}`}
              onClick={() => setActiveStage(0)}
            >
              <div className="relative h-56 w-72 overflow-hidden rounded-2xl border-2 border-red-200 bg-gradient-to-br from-red-50 to-orange-50 p-6 shadow-lg transition-all group-hover:border-red-300 group-hover:shadow-xl md:h-64 md:w-80">
                {/* Animated scattered icons - Fire Protection Specific */}
                <div className="absolute inset-0">
                  <div className="absolute left-[15%] top-[15%] animate-bounce rounded-lg border border-red-200 bg-white p-2 shadow-sm" style={{ animationDelay: '0s', animationDuration: '3s' }}>
                    <FileSpreadsheet className="h-5 w-5 text-red-400" />
                    <span className="absolute -right-1 -top-1 text-xs">Parts.xlsx</span>
                  </div>
                  <div className="absolute right-[20%] top-[20%] animate-bounce rounded-lg border border-orange-200 bg-white p-2 shadow-sm" style={{ animationDelay: '0.5s', animationDuration: '2.5s' }}>
                    <MessageSquare className="h-4 w-4 text-orange-400" />
                  </div>
                  <div className="absolute left-[30%] top-[45%] animate-bounce rounded-lg border border-amber-200 bg-white p-2 shadow-sm" style={{ animationDelay: '1s', animationDuration: '2.8s' }}>
                    <Phone className="h-5 w-5 text-amber-500" />
                  </div>
                  <div className="absolute right-[15%] top-[50%] animate-bounce rounded-lg border border-yellow-200 bg-white p-2 shadow-sm" style={{ animationDelay: '0.3s', animationDuration: '3.2s' }}>
                    <Package className="h-4 w-4 text-yellow-500" />
                  </div>
                  <div className="absolute bottom-[20%] left-[20%] animate-bounce rounded-lg border border-red-200 bg-white p-2 shadow-sm" style={{ animationDelay: '0.7s', animationDuration: '2.6s' }}>
                    <Truck className="h-4 w-4 text-red-400" />
                  </div>
                </div>
                
                {/* Dashed chaos lines */}
                <svg className="absolute inset-0 h-full w-full opacity-30">
                  <line x1="20%" y1="20%" x2="60%" y2="50%" stroke="#ef4444" strokeWidth="1" strokeDasharray="4,4" />
                  <line x1="80%" y1="25%" x2="35%" y2="70%" stroke="#f97316" strokeWidth="1" strokeDasharray="4,4" />
                  <line x1="25%" y1="75%" x2="75%" y2="55%" stroke="#eab308" strokeWidth="1" strokeDasharray="4,4" />
                </svg>
              </div>
              <div className="mt-4 text-center">
                <span className="text-xs font-semibold uppercase tracking-wider text-red-500">Before</span>
                <h4 className="mt-1 text-lg font-semibold text-foreground">Spreadsheets & Texts</h4>
              </div>
            </div>
            
            {/* Arrow */}
            <div className="hidden items-center md:flex">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card shadow-sm">
                <ArrowRight className="h-5 w-5 text-muted-foreground" />
              </div>
            </div>
            <div className="flex rotate-90 items-center md:hidden">
              <ArrowRight className="h-5 w-5 text-muted-foreground" />
            </div>
            
            {/* Stage 2: Bottleneck */}
            <div 
              className={`group relative cursor-pointer transition-all duration-500 ${activeStage === 1 ? 'scale-105' : 'scale-95 opacity-60'}`}
              onClick={() => setActiveStage(1)}
            >
              <div className="relative flex h-56 w-72 items-center justify-center overflow-hidden rounded-2xl border-2 border-amber-200 bg-gradient-to-br from-amber-50 to-red-50 shadow-lg transition-all group-hover:border-amber-300 group-hover:shadow-xl md:h-64 md:w-80">
                {/* Central bottleneck */}
                <div className="relative">
                  <div className="absolute -inset-8 animate-ping rounded-full border border-red-300 opacity-20" style={{ animationDuration: '2s' }} />
                  <div className="absolute -inset-4 animate-pulse rounded-full border-2 border-dashed border-red-300 opacity-40" />
                  
                  <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-red-400 bg-white shadow-lg">
                    <AlertTriangle className="h-8 w-8 text-red-500" />
                  </div>
                </div>
                
                {/* Problem badges - Fire Protection Specific */}
                <div className="absolute left-4 top-4 rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-600">Crews waiting</div>
                <div className="absolute right-4 top-4 rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-600">Missing parts</div>
                <div className="absolute bottom-4 left-4 rounded-full bg-orange-100 px-3 py-1 text-xs font-medium text-orange-600">Lost POs</div>
                <div className="absolute bottom-4 right-4 rounded-full bg-yellow-100 px-3 py-1 text-xs font-medium text-yellow-600">No records</div>
              </div>
              <div className="mt-4 text-center">
                <span className="text-xs font-semibold uppercase tracking-wider text-amber-500">The Problem</span>
                <h4 className="mt-1 text-lg font-semibold text-foreground">Jobs Delayed, Money Lost</h4>
              </div>
            </div>
            
            {/* Arrow */}
            <div className="hidden items-center md:flex">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card shadow-sm">
                <ArrowRight className="h-5 w-5 text-muted-foreground" />
              </div>
            </div>
            <div className="flex rotate-90 items-center md:hidden">
              <ArrowRight className="h-5 w-5 text-muted-foreground" />
            </div>
            
            {/* Stage 3: Clarity */}
            <div 
              className={`group relative cursor-pointer transition-all duration-500 ${activeStage === 2 ? 'scale-105' : 'scale-95 opacity-60'}`}
              onClick={() => setActiveStage(2)}
            >
              <div className="relative flex h-56 w-72 items-center justify-center overflow-hidden rounded-2xl border-2 border-emerald-200 bg-gradient-to-br from-emerald-50 to-cyan-50 shadow-lg transition-all group-hover:border-emerald-300 group-hover:shadow-xl md:h-64 md:w-80">
                {/* Central hub */}
                <div className="relative">
                  <div className="absolute -inset-12">
                    <div className="absolute left-0 top-1/2 h-0.5 w-8 -translate-y-1/2 bg-emerald-300" />
                    <div className="absolute right-0 top-1/2 h-0.5 w-8 -translate-y-1/2 bg-emerald-300" />
                    <div className="absolute left-1/2 top-0 h-8 w-0.5 -translate-x-1/2 bg-emerald-300" />
                    <div className="absolute bottom-0 left-1/2 h-8 w-0.5 -translate-x-1/2 bg-emerald-300" />
                  </div>
                  
                  <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border-4 border-emerald-400 bg-white shadow-lg">
                    <Flame className="h-8 w-8 text-emerald-600" />
                    <div className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-emerald-500 shadow-sm">
                      <CheckCircle2 className="h-4 w-4 text-white" />
                    </div>
                  </div>
                </div>
                
                {/* Connected modules - Fire Protection Specific */}
                <div className="absolute left-4 top-1/2 -translate-y-1/2 rounded-lg border border-emerald-200 bg-white px-2 py-1 shadow-sm">
                  <span className="text-xs font-medium text-emerald-600">Parts</span>
                </div>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 rounded-lg border border-cyan-200 bg-white px-2 py-1 shadow-sm">
                  <span className="text-xs font-medium text-cyan-600">Jobs</span>
                </div>
                <div className="absolute left-1/2 top-4 -translate-x-1/2 rounded-lg border border-sky-200 bg-white px-2 py-1 shadow-sm">
                  <span className="text-xs font-medium text-sky-600">POs</span>
                </div>
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-lg border border-teal-200 bg-white px-2 py-1 shadow-sm">
                  <span className="text-xs font-medium text-teal-600">Crews</span>
                </div>
              </div>
              <div className="mt-4 text-center">
                <span className="text-xs font-semibold uppercase tracking-wider text-emerald-500">After</span>
                <h4 className="mt-1 text-lg font-semibold text-foreground">One Connected System</h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
