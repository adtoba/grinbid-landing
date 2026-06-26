export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 sm:flex-row">
        <a href="#" className="text-lg font-bold tracking-tight text-primary">
          Grin<span className="text-secondary">bid</span>
        </a>
        <p className="text-sm text-muted">
          &copy; {year} Grinbid. All rights reserved.
        </p>
        <div className="flex gap-6 text-sm text-muted">
          <a href="#" className="transition-colors hover:text-primary">
            Privacy
          </a>
          <a href="#" className="transition-colors hover:text-primary">
            Terms
          </a>
          <a href="mailto:support@grinbid.com" className="transition-colors hover:text-primary">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
