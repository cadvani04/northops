export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-secondary/50 py-12 last:rounded-b-2xl md:last:rounded-b-3xl">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary">
              <span className="text-sm font-bold text-primary-foreground">TF</span>
            </div>
            <span className="font-semibold text-foreground">Total Fire</span>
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
            &copy; {new Date().getFullYear()} Total Fire. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
