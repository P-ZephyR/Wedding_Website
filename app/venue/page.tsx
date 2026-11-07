import Image from "next/image";

export default function VenuePage() {
  return (
    <main className="min-h-screen bg-ivory">
      {/* Page Header */}
      <section className="px-6 pb-16 pt-20 md:pb-24 md:pt-28">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-sage-dark">
            Join us at 
          </p>

          <h1 className="mt-4 font-serif text-5xl text-forest md:text-7xl">
            Araluen Estate  
          </h1>

          <div className="mx-auto my-7 h-px w-20 bg-sage" />

          <p className="mx-auto max-w-2xl text-base leading-8 text-charcoal/75 md:text-lg">
            We can&apos;t wait to celebrate with you. Here&apos;s everything
            you need to know about where the day will take place.
          </p>
        </div>
      </section>

      {/* Venue Image */}
      <section className="px-6">
        <div className="mx-auto max-w-6xl">
          <div className="aspect-[1200/630] overflow-hidden bg-sage-light">
            <Image
              src="/images/AraluenEstatePic.jpg"
              alt="Araluen Estate venue surrounded by gardens"
              width={1200}
              height={630}
              sizes="(min-width: 1152px) 1152px, 100vw"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Venue Information */}
      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-5xl gap-16 md:grid-cols-2 md:items-center">
          {/* Details */}
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-sage-dark">
              Our celebration
            </p>

            <h2 className="mt-3 font-serif text-4xl text-forest md:text-5xl">
              Araluen Estate
            </h2>

            <div className="my-6 h-px w-16 bg-sage" />

            <p className="leading-8 text-charcoal/75">
              Both the ceremony and reception will be held at Araluen Estate.
            </p>

            <div className="mt-8 space-y-5">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-sage-dark">
                  Address
                </p>

                <p className="mt-1 leading-7 text-charcoal">
                  Country Club Ave
                  <br />
                  Roleystone WA 6111
                </p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-sage-dark">
                  Date
                </p>

                <p className="mt-1 text-charcoal">
                  Monday, 3 May 2027
                </p>
              </div>
            </div>

            <a
              href="#map"
              className="mt-8 inline-block border border-forest px-7 py-3 text-sm uppercase tracking-[0.18em] text-forest transition-colors hover:bg-forest hover:text-ivory"
            >
              View on Map
            </a>
          </div>

          {/* Ceremony & Reception */}
          <div className="border border-sage-light bg-white/40 p-8 md:p-10">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-sage-dark">
                Ceremony
              </p>

              <h3 className="mt-2 font-serif text-3xl text-forest">
                The 9th Lawn & Deck
              </h3>

              <p className="mt-3 leading-7 text-charcoal/70">
                [Ceremony details and arrival information.]
              </p>

              <p className="mt-4 text-sm text-charcoal">
                <span className="text-sage-dark">Time:</span>{" "}
                4:00 PM
              </p>
            </div>

            <div className="my-8 h-px bg-sage-light" />

            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-sage-dark">
                Reception
              </p>

              <h3 className="mt-2 font-serif text-3xl text-forest">
                Views 101 & The Alfresco Terrace 
              </h3>

              <p className="mt-3 leading-7 text-charcoal/70">
                [Reception details and information.]
              </p>

              <p className="mt-4 text-sm text-charcoal">
                <span className="text-sage-dark">Time:</span>{" "}
                6:00 PM
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Getting There */}
      <section className="bg-sand px-6 py-20 md:py-28">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <p className="text-sm uppercase tracking-[0.25em] text-sage-dark">
              Getting there
            </p>

            <h2 className="mt-3 font-serif text-4xl text-forest md:text-5xl">
              Plan Your Journey
            </h2>

            <div className="mx-auto my-6 h-px w-16 bg-sage" />
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <div className="text-center">
              <h3 className="font-serif text-2xl text-forest">
                Parking
              </h3>

              <p className="mt-3 leading-7 text-charcoal/70">
                [Araluen Estate]
              </p>
            </div>

            <div className="text-center">
              <h3 className="font-serif text-2xl text-forest">
                Accommodation
              </h3>

              <p className="mt-3 leading-7 text-charcoal/70">
                [Avocados]
              </p>
            </div>

            <div className="text-center">
              <h3 className="font-serif text-2xl text-forest">
                Transport
              </h3>

              <p className="mt-3 leading-7 text-charcoal/70">
                [Potential shuttle to Avacados?]
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section id="map" className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="text-sm uppercase tracking-[0.25em] text-sage-dark">
              Find us
            </p>

            <h2 className="mt-3 font-serif text-4xl text-forest md:text-5xl">
              Location
            </h2>

            <div className="mx-auto my-6 h-px w-16 bg-sage" />
          </div>

          {/* Google Maps embed */}
          <div className="mt-12 overflow-hidden border border-sage-light">
            <iframe
              title="Map showing Araluen Estate, Country Club Ave, Roleystone WA 6111"
              src="https://www.google.com/maps?q=Araluen+Estate%2C+Country+Club+Ave%2C+Roleystone+WA+6111&output=embed"
              className="block aspect-[4/3] w-full border-0 md:aspect-[16/9]"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="mt-6 text-center">
            <p className="text-sm text-charcoal/60">
              Country Club Ave, Roleystone, WA, 6111
            </p>

            <div className="mt-3 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
              <a
                href="https://www.google.com/maps/search/?api=1&query=Araluen+Estate%2C+Country+Club+Ave%2C+Roleystone+WA+6111"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-sm uppercase tracking-[0.15em] text-sage-dark underline decoration-sage underline-offset-4 transition-colors hover:text-forest"
              >
                Open in Google Maps
              </a>

              <a
                href="https://www.google.com/maps/dir/?api=1&destination=Araluen+Estate%2C+Country+Club+Ave%2C+Roleystone+WA+6111"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-sm uppercase tracking-[0.15em] text-sage-dark underline decoration-sage underline-offset-4 transition-colors hover:text-forest"
              >
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}