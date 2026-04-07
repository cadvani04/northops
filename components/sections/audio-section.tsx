"use client"

import { useState, useRef } from "react"
import { Play, Pause, Volume2 } from "lucide-react"
import { Button } from "@/components/ui/button"

interface AudioTestimonial {
  id: string
  title: string
  speaker: string
  role: string
  duration: string
  audioUrl: string
  transcript?: string
}

const audioTestimonials: AudioTestimonial[] = [
  {
    id: "1",
    title: "From chaos to clarity",
    speaker: "Operations Manager",
    role: "Total Fire",
    duration: "2:34",
    audioUrl: "/audio/testimonial-1.mp3",
    transcript: "Before the system, we were juggling spreadsheets, phone calls, and paper trails. Now everything is in one place..."
  },
  {
    id: "2",
    title: "Inventory finally makes sense",
    speaker: "Warehouse Lead",
    role: "Total Fire",
    duration: "1:48",
    audioUrl: "/audio/testimonial-2.mp3",
    transcript: "I used to spend hours tracking down equipment. Now I can see exactly what we have, where it is, and when it was last serviced..."
  },
  {
    id: "3",
    title: "Techs love the mobile experience",
    speaker: "Field Supervisor",
    role: "Total Fire",
    duration: "2:12",
    audioUrl: "/audio/testimonial-3.mp3",
    transcript: "The guys in the field were skeptical at first, but once they saw how easy it was to log jobs and access info on their phones..."
  }
]

function AudioPlayer({ testimonial }: { testimonial: AudioTestimonial }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [hasError, setHasError] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  const togglePlay = async () => {
    if (!audioRef.current || hasError) return
    
    try {
      if (isPlaying) {
        audioRef.current.pause()
        setIsPlaying(false)
      } else {
        await audioRef.current.play()
        setIsPlaying(true)
      }
    } catch {
      setHasError(true)
      setIsPlaying(false)
    }
  }

  const handleTimeUpdate = () => {
    if (audioRef.current && audioRef.current.duration) {
      const current = audioRef.current.currentTime
      const duration = audioRef.current.duration
      setProgress((current / duration) * 100)
    }
  }

  const handleEnded = () => {
    setIsPlaying(false)
    setProgress(0)
  }

  const handleError = () => {
    setHasError(true)
    setIsPlaying(false)
  }

  const handleCanPlay = () => {
    setIsLoaded(true)
  }

  return (
    <div className="group rounded-2xl border border-border/60 bg-card p-6 transition-all hover:border-border hover:shadow-md">
      <audio
        ref={audioRef}
        src={testimonial.audioUrl}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        onError={handleError}
        onCanPlay={handleCanPlay}
        preload="none"
      />
      
      <div className="mb-4 flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold text-foreground">{testimonial.title}</h3>
          <p className="text-sm text-muted-foreground">
            {testimonial.speaker} &middot; {testimonial.role}
          </p>
        </div>
        <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-muted-foreground">
          {testimonial.duration}
        </span>
      </div>

      <div className="mb-4 flex items-center gap-4">
        <Button
          variant="outline"
          size="icon"
          onClick={togglePlay}
          disabled={hasError}
          className="h-12 w-12 shrink-0 rounded-full border-border/60 transition-all hover:border-accent hover:bg-accent/10 disabled:cursor-not-allowed disabled:opacity-50"
          title={hasError ? "Audio file not available" : isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? (
            <Pause className="h-5 w-5 text-accent" />
          ) : (
            <Play className="h-5 w-5 text-accent" />
          )}
        </Button>

        <div className="flex-1">
          <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full rounded-full bg-accent transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <Volume2 className="h-4 w-4 shrink-0 text-muted-foreground" />
      </div>

      {hasError && (
        <p className="mb-2 text-xs text-muted-foreground/70">
          Audio file not yet added
        </p>
      )}

      {testimonial.transcript && (
        <p className="text-sm leading-relaxed text-muted-foreground line-clamp-2">
          {`"${testimonial.transcript}"`}
        </p>
      )}
    </div>
  )
}

export function AudioSection() {
  return (
    <section id="audio" className="border-t border-border/40 bg-secondary/30 py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
          <span className="mb-3 inline-block text-sm font-medium uppercase tracking-wider text-accent">
            Hear From the Team
          </span>
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
            In their own words
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Listen to how the operations team at Total Fire describes the transformation.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {audioTestimonials.map((testimonial) => (
            <AudioPlayer key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>

        <div className="mx-auto mt-10 max-w-xl text-center">
          <p className="text-sm text-muted-foreground">
            Add your own audio files to <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-xs">/public/audio/</code> and update the component to include them.
          </p>
        </div>
      </div>
    </section>
  )
}
