const steps = [
  {
    step: "01",
    title: "Create your account",
    description: "Sign up in seconds with email, Google, or Apple.",
  },
  {
    step: "02",
    title: "Browse or list items",
    description: "Discover deals across categories or post your own listings for free.",
  },
  {
    step: "03",
    title: "Buy & sell with confidence",
    description: "Chat, pay securely, and complete transactions with escrow protection.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-primary md:text-4xl">
            How it works
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted">
            Getting started on Grinbid is simple — whether you&apos;re buying your
            next find or selling what you no longer need.
          </p>
        </div>
        <div className="mt-16 grid gap-12 md:grid-cols-3">
          {steps.map((item) => (
            <div key={item.step} className="text-center">
              <span className="text-5xl font-bold text-secondary/30">{item.step}</span>
              <h3 className="mt-4 text-lg font-semibold text-primary">{item.title}</h3>
              <p className="mt-2 text-muted">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
