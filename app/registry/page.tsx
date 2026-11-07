import Link from "next/link";

const registries = [
  {
    name: "Honeymoon Fund",
    description:
      "If you'd like to help us make memories on our first adventure together, a contribution to our honeymoon fund would mean the world to us. [Add details about how guests can contribute.]",
    href: "#",
    cta: "Contribute",
  },
  {
    name: "[Registry Name]",
    description:
      "[Add the store name and a short note about the gifts you've registered for.]",
    href: "#",
    cta: "View Registry",
  },
];

export default function Registry() {
  return (
    <main className="min-h-screen bg-background">
      {/* Page Header */}
      <section className="px-6 pb-16 pt-20 md:pb-24 md:pt-28">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-sage-dark">
            With love
          </p>

          <h1 className="mt-4 font-serif text-5xl text-forest md:text-7xl">
            Registry
          </h1>

          <div className="mx-auto my-7 h-px w-20 bg-sage" />

          <p className="mx-auto max-w-2xl text-base leading-8 text-charcoal/75 md:text-lg">
            Your company is what we&apos;re most looking forward to. For those
            who have asked, here&apos;s where you can find our registry.
          </p>
        </div>
      </section>

      {/* Gift Message */}
      <section className="px-6 pb-16 md:pb-20">
        <div className="mx-auto max-w-3xl border-y border-sage-light py-10 text-center">
          <p className="font-serif text-2xl leading-relaxed text-forest md:text-3xl">
            Your presence is the greatest gift.
          </p>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-charcoal/70">
            For those who have asked, we&apos;ve put together a few options
            below.
          </p>
        </div>
      </section>

      {/* Registries */}
      <section className="px-6 pb-20 md:pb-28">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <p className="text-sm uppercase tracking-[0.25em] text-sage-dark">
              If you&apos;d like to give
            </p>

            <h2 className="mt-3 font-serif text-4xl text-forest md:text-5xl">
              Gift Registries
            </h2>

            <div className="mx-auto my-6 h-px w-16 bg-sage" />
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {registries.map((registry, index) => (
              <div
                key={registry.name}
                className="flex flex-col border border-sage-light bg-white/40 p-8 md:p-10"
              >
                <div className="flex items-start justify-between gap-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-sage-dark">
                    Gift registry
                  </p>

                  <span
                    aria-hidden="true"
                    className="font-serif text-2xl leading-none text-sage/70"
                  >
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-6 font-serif text-3xl text-forest">
                  {registry.name}
                </h3>

                <p className="mt-4 flex-1 leading-7 text-charcoal/70">
                  {registry.description}
                </p>

                <a
                  href={registry.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-block self-start border border-forest px-7 py-3 text-sm uppercase tracking-[0.18em] text-forest transition-colors hover:bg-forest hover:text-background"
                >
                  {registry.cta}
                </a>
              </div>
            ))}
          </div>

          <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-7 text-charcoal/60">
            Prefer to give something else? We&apos;ll also have a wishing well
            at the reception. [Add any gift or wishing well details here.]
          </p>
        </div>
      </section>

      {/* Thank You */}
      <section className="bg-sand px-6 py-20 md:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-sage-dark">
            Thank you
          </p>

          <h2 className="mt-3 font-serif text-4xl text-forest md:text-5xl">
            We Can&apos;t Wait to Celebrate
          </h2>

          <div className="mx-auto my-6 h-px w-16 bg-sage" />

          <p className="mx-auto max-w-xl leading-8 text-charcoal/70">
            Your love and support mean the world to us. If you haven&apos;t
            already, we&apos;d love to know if you&apos;ll be joining us.
          </p>

          <Link
            href="/rsvp"
            className="mt-10 inline-block border border-forest px-8 py-3 text-sm uppercase tracking-[0.2em] text-forest transition-colors hover:bg-forest hover:text-background"
          >
            RSVP
          </Link>
        </div>
      </section>
    </main>
  );
}
