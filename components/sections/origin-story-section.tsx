"use client"

import { useEffect, useRef, useState } from "react"
import { 
  FileSpreadsheet, 
  MessageSquare, 
  Phone, 
  Mail, 
  Puzzle,
  AlertTriangle,
  Clock,
  Package,
  Users,
  ArrowRight,
  CheckCircle2,
  Layers,
  BarChart3,
  Workflow
} from "lucide-react"

function FragmentationStage() {
  return (
    <div className="relative flex flex-col items-center">
      {/* Stage Label */}
      <div className="mb-4 text-xs font-medium uppercase tracking-widest text-muted-foreground">
        Before
      </div>
      
      {/* Visual Container */}
      <div className="relative h-64 w-full max-w-xs">
        {/* Scattered cards representing chaos */}
        <div className="absolute left-[10%] top-[5%] flex h-12 w-12 -rotate-12 items-center justify-center rounded-lg border border-red-200 bg-red-50 shadow-sm transition-transform hover:scale-105">
          <FileSpreadsheet className="h-5 w-5 text-red-400" />
        </div>
        <div className="absolute right-[15%] top-[8%] flex h-10 w-10 rotate-6 items-center justify-center rounded-lg border border-orange-200 bg-orange-50 shadow-sm transition-transform hover:scale-105">
          <MessageSquare className="h-4 w-4 text-orange-400" />
        </div>
        <div className="absolute left-[25%] top-[25%] flex h-11 w-11 rotate-3 items-center justify-center rounded-lg border border-amber-200 bg-amber-50 shadow-sm transition-transform hover:scale-105">
          <Phone className="h-4 w-4 text-amber-500" />
        </div>
        <div className="absolute right-[20%] top-[30%] flex h-12 w-12 -rotate-6 items-center justify-center rounded-lg border border-yellow-200 bg-yellow-50 shadow-sm transition-transform hover:scale-105">
          <Mail className="h-5 w-5 text-yellow-500" />
        </div>
        <div className="absolute left-[5%] top-[50%] flex h-10 w-10 rotate-12 items-center justify-center rounded-lg border border-rose-200 bg-rose-50 shadow-sm transition-transform hover:scale-105">
          <Puzzle className="h-4 w-4 text-rose-400" />
        </div>
        <div className="absolute left-[40%] top-[45%] flex h-14 w-14 -rotate-3 items-center justify-center rounded-lg border border-red-200 bg-red-50 shadow-sm transition-transform hover:scale-105">
          <FileSpreadsheet className="h-6 w-6 text-red-400" />
        </div>
        <div className="absolute right-[5%] top-[55%] flex h-11 w-11 rotate-9 items-center justify-center rounded-lg border border-orange-200 bg-orange-50 shadow-sm transition-transform hover:scale-105">
          <MessageSquare className="h-5 w-5 text-orange-400" />
        </div>
        <div className="absolute bottom-[15%] left-[20%] flex h-10 w-10 -rotate-6 items-center justify-center rounded-lg border border-amber-200 bg-amber-50 shadow-sm transition-transform hover:scale-105">
          <Phone className="h-4 w-4 text-amber-500" />
        </div>
        <div className="absolute bottom-[10%] right-[25%] flex h-12 w-12 rotate-6 items-center justify-center rounded-lg border border-yellow-200 bg-yellow-50 shadow-sm transition-transform hover:scale-105">
          <Mail className="h-5 w-5 text-yellow-500" />
        </div>
        
        {/* Connecting chaos lines */}
        <svg className="absolute inset-0 h-full w-full" style={{ zIndex: -1 }}>
          <line x1="20%" y1="15%" x2="45%" y2="35%" stroke="currentColor" strokeWidth="1" className="text-red-200" strokeDasharray="4,4" />
          <line x1="75%" y1="20%" x2="50%" y2="50%" stroke="currentColor" strokeWidth="1" className="text-orange-200" strokeDasharray="4,4" />
          <line x1="30%" y1="55%" x2="60%" y2="40%" stroke="currentColor" strokeWidth="1" className="text-amber-200" strokeDasharray="4,4" />
          <line x1="85%" y1="60%" x2="55%" y2="75%" stroke="currentColor" strokeWidth="1" className="text-yellow-200" strokeDasharray="4,4" />
        </svg>
      </div>
      
      {/* Stage Title */}
      <div className="mt-6 text-center">
        <h4 className="text-sm font-semibold text-foreground">Fragmentation</h4>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
          Spreadsheets, texts, calls, emails
        </p>
      </div>
    </div>
  )
}

function BottleneckStage() {
  return (
    <div className="relative flex flex-col items-center">
      {/* Stage Label */}
      <div className="mb-4 text-xs font-medium uppercase tracking-widest text-muted-foreground">
        The Problem
      </div>
      
      {/* Visual Container */}
      <div className="relative flex h-64 w-full max-w-xs items-center justify-center">
        {/* Central bottleneck funnel */}
        <div className="relative">
          {/* Incoming chaos arrows */}
          <div className="absolute -left-16 -top-16 flex items-center gap-1 text-red-400">
            <FileSpreadsheet className="h-4 w-4" />
            <ArrowRight className="h-3 w-3" />
          </div>
          <div className="absolute -left-20 top-0 flex items-center gap-1 text-orange-400">
            <MessageSquare className="h-4 w-4" />
            <ArrowRight className="h-3 w-3" />
          </div>
          <div className="absolute -left-16 top-16 flex items-center gap-1 text-amber-400">
            <Phone className="h-4 w-4" />
            <ArrowRight className="h-3 w-3" />
          </div>
          
          {/* Bottleneck visual */}
          <div className="relative flex h-32 w-32 items-center justify-center">
            {/* Outer stress ring */}
            <div className="absolute inset-0 animate-pulse rounded-full border-2 border-dashed border-red-300 opacity-60" />
            
            {/* Inner bottleneck */}
            <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full border-2 border-red-400 bg-red-50">
              <AlertTriangle className="h-6 w-6 text-red-500" />
            </div>
          </div>
          
          {/* Problem indicators around */}
          <div className="absolute -right-20 -top-12 flex items-center gap-2 rounded-md border border-red-200 bg-card px-2 py-1 text-xs text-red-600 shadow-sm">
            <Clock className="h-3 w-3" />
            Delays
          </div>
          <div className="absolute -right-24 top-4 flex items-center gap-2 rounded-md border border-orange-200 bg-card px-2 py-1 text-xs text-orange-600 shadow-sm">
            <Package className="h-3 w-3" />
            Inventory
          </div>
          <div className="absolute -right-20 top-20 flex items-center gap-2 rounded-md border border-amber-200 bg-card px-2 py-1 text-xs text-amber-600 shadow-sm">
            <Users className="h-3 w-3" />
            Misaligned
          </div>
        </div>
      </div>
      
      {/* Stage Title */}
      <div className="mt-6 text-center">
        <h4 className="text-sm font-semibold text-foreground">Bottleneck</h4>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
          Workflows collide, handoffs break
        </p>
      </div>
    </div>
  )
}

function ClarityStage() {
  return (
    <div className="relative flex flex-col items-center">
      {/* Stage Label */}
      <div className="mb-4 text-xs font-medium uppercase tracking-widest text-accent">
        After
      </div>
      
      {/* Visual Container */}
      <div className="relative flex h-64 w-full max-w-xs items-center justify-center">
        {/* Central system hub */}
        <div className="relative">
          {/* Connected modules */}
          <div className="absolute -left-16 -top-10 flex h-12 w-12 items-center justify-center rounded-lg border border-emerald-200 bg-emerald-50 shadow-sm transition-transform hover:scale-105">
            <Package className="h-5 w-5 text-emerald-600" />
          </div>
          <div className="absolute -right-16 -top-10 flex h-12 w-12 items-center justify-center rounded-lg border border-sky-200 bg-sky-50 shadow-sm transition-transform hover:scale-105">
            <BarChart3 className="h-5 w-5 text-sky-600" />
          </div>
          <div className="absolute -left-16 top-10 flex h-12 w-12 items-center justify-center rounded-lg border border-violet-200 bg-violet-50 shadow-sm transition-transform hover:scale-105">
            <Workflow className="h-5 w-5 text-violet-600" />
          </div>
          <div className="absolute -right-16 top-10 flex h-12 w-12 items-center justify-center rounded-lg border border-cyan-200 bg-cyan-50 shadow-sm transition-transform hover:scale-105">
            <Users className="h-5 w-5 text-cyan-600" />
          </div>
          
          {/* Connection lines */}
          <svg className="absolute inset-0 h-full w-full" style={{ zIndex: -1, left: '-4rem', top: '-2.5rem', width: 'calc(100% + 8rem)', height: 'calc(100% + 5rem)' }}>
            <line x1="25%" y1="30%" x2="50%" y2="50%" stroke="currentColor" strokeWidth="2" className="text-emerald-300" />
            <line x1="75%" y1="30%" x2="50%" y2="50%" stroke="currentColor" strokeWidth="2" className="text-sky-300" />
            <line x1="25%" y1="70%" x2="50%" y2="50%" stroke="currentColor" strokeWidth="2" className="text-violet-300" />
            <line x1="75%" y1="70%" x2="50%" y2="50%" stroke="currentColor" strokeWidth="2" className="text-cyan-300" />
          </svg>
          
          {/* Central hub */}
          <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl border-2 border-accent bg-card shadow-lg">
            <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-accent">
              <Layers className="h-8 w-8 text-accent-foreground" />
            </div>
            
            {/* Status indicator */}
            <div className="absolute -bottom-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full border-2 border-card bg-emerald-500">
              <CheckCircle2 className="h-4 w-4 text-white" />
            </div>
          </div>
        </div>
      </div>
      
      {/* Stage Title */}
      <div className="mt-6 text-center">
        <h4 className="text-sm font-semibold text-foreground">Operational Clarity</h4>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
          One connected system
        </p>
      </div>
    </div>
  )
}

function ProgressArrow() {
  return (
    <div className="hidden items-center justify-center px-4 md:flex">
      <div className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-secondary">
        <ArrowRight className="h-5 w-5 text-muted-foreground" />
      </div>
    </div>
  )
}

export function OriginStorySection() {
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
    <section 
      ref={sectionRef}
      className="relative overflow-hidden border-t border-border/40 bg-secondary/30 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`mx-auto max-w-3xl text-center transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl lg:text-5xl">
            We started by seeing operations break in real time
          </h2>
          <p className="mt-6 text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            Not because businesses lacked demand. Because as work volume grew, purchasing, inventory, job tracking, and team coordination kept getting held together by spreadsheets, calls, texts, and manual follow-up. We built internal ops systems to replace that chaos with one clear operational layer.
          </p>
        </div>
        
        {/* 3-Stage Visual Journey */}
        <div className={`mt-16 transition-all delay-300 duration-700 md:mt-20 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          {/* Desktop: Horizontal layout */}
          <div className="hidden items-center justify-center md:flex">
            <FragmentationStage />
            <ProgressArrow />
            <BottleneckStage />
            <ProgressArrow />
            <ClarityStage />
          </div>
          
          {/* Mobile: Vertical layout */}
          <div className="flex flex-col items-center gap-8 md:hidden">
            <FragmentationStage />
            <div className="flex h-10 w-10 rotate-90 items-center justify-center rounded-full border border-border bg-secondary">
              <ArrowRight className="h-5 w-5 text-muted-foreground" />
            </div>
            <BottleneckStage />
            <div className="flex h-10 w-10 rotate-90 items-center justify-center rounded-full border border-border bg-secondary">
              <ArrowRight className="h-5 w-5 text-muted-foreground" />
            </div>
            <ClarityStage />
          </div>
        </div>
        
        {/* Supporting line */}
        <div className={`mt-16 text-center transition-all delay-500 duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <p className="text-sm font-medium text-muted-foreground">
            From fragmented workflows to a system teams can actually run on.
          </p>
        </div>
      </div>
    </section>
  )
}
