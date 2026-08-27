import { Logo } from "@/components/Logo";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-16">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-surface via-white to-orange-50" />
      <div className="absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-secondary/10 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 -z-10 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />

      <div className="mx-auto flex max-w-6xl flex-col items-center px-6 py-24 text-center md:py-32">
        <Logo size="lg" showWordmark={false} className="mb-8" />
        <span className="mb-6 inline-block rounded-full border border-secondary/30 bg-secondary/10 px-4 py-1.5 text-sm font-medium text-secondary">
          Your social marketplace
        </span>
        <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-primary md:text-6xl">
          Buy for Less,{" "}
          <span className="text-secondary">Sell for Free</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted md:text-xl">
          Discover endless deals on electronics, fashion, and more. Secure
          payments, buyer protection, and trusted escrow — all in one app.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            href="#download"
            className="inline-flex h-12 items-center justify-center rounded-full bg-secondary px-8 text-base font-medium text-white transition-colors hover:bg-secondary-hover"
          >
            Download the app
          </a>
          <a
            href="#features"
            className="inline-flex h-12 items-center justify-center rounded-full border border-border px-8 text-base font-medium text-primary transition-colors hover:bg-surface"
          >
            Learn more
          </a>
        </div>
      </div>
    </section>
  );
}
