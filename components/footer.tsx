export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-secondary/50 py-12 last:rounded-b-2xl md:last:rounded-b-3xl">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-2">
            <img 
              src="/images/northops-logo-v2.png" 
              alt="NorthOps" 
              className="h-16 w-auto md:h-20"
            />
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-6">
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

          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} NorthOps. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
