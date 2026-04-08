"use client"

import { Button } from "@/components/ui/button"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80 first:rounded-t-2xl md:first:rounded-t-3xl">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <a href="#" className="flex items-center gap-2">
          <img 
            src="/images/northops-logo-v2.png" 
            alt="NorthOps" 
            className="h-16 w-auto md:h-20"
          />
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          <a href="#problem" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            The Problem
          </a>
          <a href="#solution" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Solution
          </a>
          <a href="#product" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Product
          </a>
          <a href="#implementation" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Approach
          </a>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button variant="ghost" size="sm" asChild>
            <a href="https://calendly.com/advanicurran/30min" target="_blank" rel="noopener noreferrer">
              View Demo
            </a>
          </Button>
          <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90" asChild>
            <a href="https://calendly.com/advanicurran/30min" target="_blank" rel="noopener noreferrer">
              Book a Walkthrough
            </a>
          </Button>
        </div>

        <button
          className="flex h-10 w-10 items-center justify-center rounded-md md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-border bg-background p-4 md:hidden">
          <nav className="flex flex-col gap-4">
            <a href="#problem" className="text-sm text-muted-foreground" onClick={() => setMobileMenuOpen(false)}>
              The Problem
            </a>
            <a href="#solution" className="text-sm text-muted-foreground" onClick={() => setMobileMenuOpen(false)}>
              Solution
            </a>
            <a href="#product" className="text-sm text-muted-foreground" onClick={() => setMobileMenuOpen(false)}>
              Product
            </a>
            <a href="#implementation" className="text-sm text-muted-foreground" onClick={() => setMobileMenuOpen(false)}>
              Approach
            </a>
            <div className="flex flex-col gap-2 pt-4">
              <Button variant="outline" size="sm" className="w-full" asChild>
                <a href="https://calendly.com/advanicurran/30min" target="_blank" rel="noopener noreferrer">
                  View Demo
                </a>
              </Button>
              <Button size="sm" className="w-full bg-primary text-primary-foreground" asChild>
                <a href="https://calendly.com/advanicurran/30min" target="_blank" rel="noopener noreferrer">
                  Book a Walkthrough
                </a>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
