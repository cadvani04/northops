"use client"

import { useEffect, useRef, useState } from "react"
import { Play, Pause, Volume2, VolumeX, Maximize } from "lucide-react"
import { Button } from "@/components/ui/button"

export function VideoDemoSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(true)
  const sectionRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  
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

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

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
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
            {/* Video placeholder - replace src with actual video */}
            <div className="relative aspect-video bg-muted/50">
              {/* Placeholder content when no video */}
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-primary/5 to-accent/5">
                <div className="mb-4 rounded-full border border-border bg-card p-6 shadow-lg">
                  <Play className="h-12 w-12 text-accent" />
                </div>
                <p className="text-lg font-medium text-foreground">Demo Video Coming Soon</p>
                <p className="mt-2 text-sm text-muted-foreground">Add your video file to /public/videos/demo.mp4</p>
              </div>
              
              {/* Actual video element - uncomment when video is available */}
              {/* <video
                ref={videoRef}
                className="h-full w-full object-cover"
                poster="/images/video-poster.jpg"
                muted={isMuted}
                onEnded={() => setIsPlaying(false)}
              >
                <source src="/videos/demo.mp4" type="video/mp4" />
              </video> */}
              
              {/* Video controls overlay */}
              {/* <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={togglePlay}
                      className="h-10 w-10 rounded-full bg-white/20 text-white hover:bg-white/30"
                    >
                      {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={toggleMute}
                      className="h-10 w-10 rounded-full bg-white/20 text-white hover:bg-white/30"
                    >
                      {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                    </Button>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-10 w-10 rounded-full bg-white/20 text-white hover:bg-white/30"
                  >
                    <Maximize className="h-5 w-5" />
                  </Button>
                </div>
              </div> */}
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
