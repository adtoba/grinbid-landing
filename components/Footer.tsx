import { Logo } from "@/components/Logo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-start">
          <div className="max-w-sm space-y-3">
            <a href="#" aria-label="Grinbid home">
              <Logo size="sm" />
            </a>
            <p className="text-sm leading-relaxed text-muted">
              52 Omorinre Johnson, Lekki Phase 1,
              <br />
              Lagos, Nigeria
            </p>
            <a
              href="mailto:contact@grinbid.com"
              className="inline-block text-sm text-muted transition-colors hover:text-primary"
            >
              contact@grinbid.com
            </a>
          </div>

          <div className="flex gap-6 text-sm text-muted">
            <a href="/privacy" className="transition-colors hover:text-primary">
              Privacy
            </a>
            <a href="/terms" className="transition-colors hover:text-primary">
              Terms
            </a>
            <a href="/delete-account" className="transition-colors hover:text-primary">
              Delete account
            </a>
            <a
              href="mailto:contact@grinbid.com"
              className="transition-colors hover:text-primary"
            >
              Contact
            </a>
          </div>
        </div>

        <p className="text-sm text-muted">
          &copy; {year} Grinbid. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
