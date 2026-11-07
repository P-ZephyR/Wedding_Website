import Link from "next/link";

const whatToWear = [
  "Suits, or dress shirts with trousers",
  "Long or midi dresses, or dressy separates",
  "Block heels, wedges, or smart flats for the lawn",
  "A light layer for the evening",
];

const avoidWhites = [
  { name: "White", hex: "#ffffff" },
  { name: "Ivory", hex: "#f7f5ef" },
  { name: "Cream", hex: "#efe6d6" },
];

const avoidGreens = [
  { name: "Sage", hex: "#879a7b" },
  { name: "Olive", hex: "#6b7a4f" },
  { name: "Forest", hex: "#3f5143" },
];

const alternatives = [
  { name: "Terracotta", hex: "#a97963" },
  { name: "Rust", hex: "#9c5b3f" },
  { name: "Blush", hex: "#d8b4a6" },
  { name: "Burgundy", hex: "#6e2b3a" },
  { name: "Navy", hex: "#2f3a4a" },
  { name: "Gold", hex: "#c3a46b" },
];

function SwatchGrid({
  items,
  className = "grid-cols-3",
}: {
  items: { name: string; hex: string }[];
  className?: string;
}) {
  return (
    <ul className={`mt-5 grid gap-4 ${className}`}>
      {items.map((item) => (
        <li key={item.name}>
          <div
            className="aspect-square w-full border border-sage-light"
            style={{ backgroundColor: item.hex }}
          />

          <p className="mt-2 text-xs uppercase tracking-[0.15em] text-charcoal/60">
            {item.name}
          </p>
        </li>
      ))}
    </ul>
  );
}

export default function DressCode() {
  return (
    <main className="min-h-screen bg-background">
      {/* Page Header */}
      <section className="px-6 pb-16 pt-20 md:pb-24 md:pt-28">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-sage-dark">
            What to wear
          </p>

          <h1 className="mt-4 font-serif text-5xl text-forest md:text-7xl">
            Dress Code
          </h1>

          <div className="mx-auto my-7 h-px w-20 bg-sage" />

          <p className="mx-auto max-w-2xl text-base leading-8 text-charcoal/75 md:text-lg">
            We&apos;d love for you to dress up with us. Have fun with it — and
            before you choose your outfit, take a look at our colour guidance
            below.
          </p>
        </div>
      </section>

      {/* Dress Code Panel */}
      <section className="px-6">
        <div className="mx-auto max-w-5xl border border-sage-light bg-white/40">
          <div className="grid md:grid-cols-2">
            <div className="p-8 md:p-12">
              <p className="text-xs uppercase tracking-[0.2em] text-sage-dark">
                The dress code
              </p>

              <h2 className="mt-3 font-serif text-4xl text-forest md:text-5xl">
                Garden Formal
              </h2>

              <div className="my-6 h-px w-16 bg-sage" />

              <p className="leading-8 text-charcoal/70">
                Think elegant but relaxed: suits, dressy separates, and long or
                midi dresses. Our ceremony is outdoors on the lawn and the
                reception is both indoors and outdoors, so choose something that moves easily
                from one to the other.
              </p>
            </div>

            <div className="border-t border-sage-light p-8 md:border-l md:border-t-0 md:p-12">
              <p className="text-xs uppercase tracking-[0.2em] text-sage-dark">
                What to wear
              </p>

              <ul className="mt-6 space-y-4">
                {whatToWear.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sage"
                    />

                    <span className="leading-7 text-charcoal/70">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Colour Guidance */}
      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <p className="text-sm uppercase tracking-[0.25em] text-sage-dark">
              A note on colour
            </p>

            <h2 className="mt-3 font-serif text-4xl text-forest md:text-5xl">
              Please Avoid
            </h2>

            <div className="mx-auto my-6 h-px w-16 bg-sage" />

            <p className="mx-auto max-w-2xl leading-8 text-charcoal/70">
              The bridal party will be wearing green, and the bride will be in
              white. To help everyone stand out in the photos, we kindly ask
              that guests avoid shades of white and green.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <div className="border border-sage-light bg-white/40 p-6 md:p-8">
              <p className="text-xs uppercase tracking-[0.2em] text-sage-dark">
                Whites &amp; creams
              </p>

              <SwatchGrid items={avoidWhites} />
            </div>

            <div className="border border-sage-light bg-white/40 p-6 md:p-8">
              <p className="text-xs uppercase tracking-[0.2em] text-sage-dark">
                Greens
              </p>

              <SwatchGrid items={avoidGreens} />
            </div>
          </div>

          <div className="mt-6 border border-sage-light bg-white/40 p-6 md:p-8">
            <div className="text-center">
              <p className="text-xs uppercase tracking-[0.2em] text-sage-dark">
                If you&apos;re looking for inspiration
              </p>

              <h3 className="mt-2 font-serif text-2xl text-forest">
                Instead, Try
              </h3>
            </div>

            <SwatchGrid
              items={alternatives}
              className="grid-cols-3 sm:grid-cols-6"
            />

            <p className="mx-auto mt-6 max-w-xl text-center text-sm leading-7 text-charcoal/60">
              These are just ideas — any colour outside white, ivory, cream and
              green is welcome.
            </p>
          </div>
        </div>
      </section>

      {/* Good to Know */}
      <section className="bg-sand px-6 py-20 md:py-28">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <p className="text-sm uppercase tracking-[0.25em] text-sage-dark">
              Before the day
            </p>

            <h2 className="mt-3 font-serif text-4xl text-forest md:text-5xl">
              A Few Things to Know
            </h2>

            <div className="mx-auto my-6 h-px w-16 bg-sage" />
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <div className="text-center">
              <h3 className="font-serif text-2xl text-forest">
                The Grounds
              </h3>

              <p className="mt-3 leading-7 text-charcoal/70">
                The ceremony takes place on the lawn at The 9th Lawn &amp; Deck,
                so block heels or flats will be much easier on the grass.
              </p>
            </div>

            <div className="text-center">
              <h3 className="font-serif text-2xl text-forest">
                The Weather
              </h3>

              <p className="mt-3 leading-7 text-charcoal/70">
                May in Roleystone can be cool once the sun goes down. A wrap,
                jacket or extra layer is a good idea for the evening.
              </p>
            </div>

            <div className="text-center">
              <h3 className="font-serif text-2xl text-forest">
                Comfort
              </h3>

              <p className="mt-3 leading-7 text-charcoal/70">
                The dance floor will be open late — wear something you can move
                in and celebrate all night.
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/venue"
              className="border border-forest px-7 py-3 text-sm uppercase tracking-[0.18em] text-forest transition-colors hover:bg-forest hover:text-background"
            >
              Venue &amp; Directions
            </Link>

            <Link
              href="/schedule"
              className="border border-forest/30 px-7 py-3 text-sm uppercase tracking-[0.18em] text-forest/80 transition-colors hover:border-forest"
            >
              View the Schedule
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
