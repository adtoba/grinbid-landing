import localFont from "next/font/local";
import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/Logo";

// Inter, the app's font (same files as /subscribe).
const inter = localFont({
  variable: "--font-gb",
  display: "swap",
  src: [
    { path: "../../app/subscribe/fonts/Inter-Regular.woff2", weight: "400", style: "normal" },
    { path: "../../app/subscribe/fonts/Inter-Medium.woff2", weight: "500", style: "normal" },
    { path: "../../app/subscribe/fonts/Inter-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "../../app/subscribe/fonts/Inter-Bold.woff2", weight: "700", style: "normal" },
  ],
});

export type LegalSection = { id: string; title: string; body: ReactNode };

/**
 * Shared layout for /privacy and /terms: a slim top bar, the title and date,
 * an "On this page" index (a sticky side column on desktop), then the sections.
 * Opened from the app too, so it reads well on a phone first.
 */
export function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: ReactNode;
  sections: LegalSection[];
}) {
  return (
    <div className={`${inter.variable} gb flex min-h-[100dvh] flex-1 flex-col antialiased`}>
      <header className="sticky top-0 z-10 border-b border-gb-border bg-gb-bg/90 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-5">
          <Link href="/" aria-label="Grinbid home" className="inline-flex items-center gap-2.5">
            <Logo size="sm" showWordmark={false} />
            {/* Own wordmark: the shared Logo's navy "Grin" disappears on dark backgrounds. */}
            <span className="text-lg font-bold tracking-tight text-gb-text">
              Grin<span className="text-gb-gold">bid</span>
            </span>
          </Link>
          <nav className="flex gap-5 text-sm text-gb-dim">
            <Link href="/privacy" className="transition-colors hover:text-gb-text">
              Privacy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-gb-text">
              Terms
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-5 pb-20 pt-10 lg:grid lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-14 lg:pt-14">
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gb-faint">On this page</p>
            <ol className="space-y-2 text-sm">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-gb-dim transition-colors hover:text-gb-gold">
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </aside>

        <article className="min-w-0 max-w-[68ch]">
          <h1 className="text-3xl font-bold tracking-tight text-gb-text sm:text-4xl">{title}</h1>
          <p className="mt-2 text-sm text-gb-faint">Last updated {updated}</p>
          <div className="legal-prose mt-6 text-gb-dim">{intro}</div>

          {/* Compact index on phones and tablets. */}
          <details className="mt-8 rounded-2xl bg-gb-surface2 px-4 py-3 lg:hidden">
            <summary className="cursor-pointer text-sm font-semibold text-gb-text">On this page</summary>
            <ol className="mt-3 space-y-2 pb-1 text-sm">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-gb-dim hover:text-gb-gold">
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </details>

          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="scroll-mt-20 border-t border-gb-border pt-8 mt-10">
              <h2 className="text-lg font-semibold text-gb-text">
                <span className="mr-2 tabular-nums text-gb-faint">{i + 1}.</span>
                {s.title}
              </h2>
              <div className="legal-prose mt-3 text-gb-dim">{s.body}</div>
            </section>
          ))}

          <p className="mt-14 text-sm text-gb-faint">
            Questions? Email{" "}
            <a href="mailto:contact@grinbid.com" className="font-medium text-gb-gold">
              contact@grinbid.com
            </a>
            .
          </p>
        </article>
      </main>

      <footer className="border-t border-gb-border py-8">
        <div className="mx-auto flex max-w-5xl flex-col gap-2 px-5 text-sm text-gb-faint sm:flex-row sm:justify-between">
          <span>&copy; {new Date().getFullYear()} Grinbid. 52 Omorinre Johnson, Lekki Phase 1, Lagos, Nigeria.</span>
          <a href="mailto:contact@grinbid.com" className="hover:text-gb-text">
            contact@grinbid.com
          </a>
        </div>
      </footer>
    </div>
  );
}
