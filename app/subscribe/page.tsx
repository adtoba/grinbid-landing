import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { SubscribeClient } from "./SubscribeClient";

export const metadata: Metadata = {
  title: "Seller plans — Grinbid",
  description:
    "Sell more on Grinbid. Seller plans give you more active listings, ID verification and a Verified badge, priority payouts and seller tools.",
  robots: { index: true, follow: true },
};

export default function SubscribePage() {
  return (
    <div className="min-h-screen bg-surface">
      <header className="border-b border-border bg-white">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-4 sm:px-6">
          <Link href="/" aria-label="Grinbid home">
            <Logo size="sm" />
          </Link>
          <span className="text-sm font-medium text-muted">Seller plans</span>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
        <SubscribeClient />
      </main>
      <footer className="mx-auto max-w-3xl px-4 pb-10 text-xs leading-relaxed text-muted sm:px-6">
        Questions? Email{" "}
        <a className="underline" href="mailto:contact@grinbid.com">
          contact@grinbid.com
        </a>
        . Grinbid · Lagos, Nigeria
      </footer>
    </div>
  );
}
