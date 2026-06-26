export function Header() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-border/60 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#" className="text-xl font-bold tracking-tight text-primary">
          Grin<span className="text-secondary">bid</span>
        </a>
        <nav className="hidden items-center gap-8 text-sm font-medium text-muted sm:flex">
          <a href="#features" className="transition-colors hover:text-primary">
            Features
          </a>
          <a href="#how-it-works" className="transition-colors hover:text-primary">
            How it works
          </a>
          <a
            href="#download"
            className="rounded-full bg-secondary px-5 py-2 text-white transition-colors hover:bg-secondary-hover"
          >
            Get the app
          </a>
        </nav>
      </div>
    </header>
  );
}
