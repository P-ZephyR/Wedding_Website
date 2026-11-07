import Link from "next/link";

const schedule = [
  {
    time: "3:30 PM",
    phase: "Arrival",
    title: "Guest Arrival",
    location: "The 9th Lawn & Deck",
    detail:
      "Please aim to arrive from 3:30 PM so you have time to find your seat and settle in before the ceremony begins.",
  },
  {
    time: "4:00 PM",
    phase: "Ceremony",
    title: "The Ceremony",
    location: "The 9th Lawn & Deck",
    detail:
      "We'll say our vows surrounded by our favourite people. [Add any ceremony details here.]",
  },
  {
    time: "4:30 PM",
    phase: "Celebration",
    title: "Drinks & Canapés",
    location: "The Alfresco Terrace",
    detail:
      "Join us for drinks and canapés while we steal a few moments for photographs.",
  },
  {
    time: "6:00 PM",
    phase: "Reception",
    title: "Reception & Dinner",
    location: "Views 101",
    detail:
      "Food will be served in a cocktail fashion, followed by speeches, and our first dance.",
  },
  {
    time: "8:00 PM",
    phase: "Celebration",
    title: "Speeches & First Dance",
    location: "Views 101",
    detail:
      "A few words, a slice of cake, and our first dance — then the dance floor is yours.",
  },
  {
    time: "11:00 PM",
    phase: "Farewell",
    title: "Carriages",
    location: "Araluen Estate",
    detail:
      "All good things must come to an end. [Add transport and end-of-night details here.]",
  },
];

export default function Schedule() {
  return (
    <main className="min-h-screen bg-background">
      {/* Page Header */}
      <section className="px-6 pb-16 pt-20 md:pb-24 md:pt-28">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-sage-dark">
            Monday · 3 May 2027
          </p>

          <h1 className="mt-4 font-serif text-5xl text-forest md:text-7xl">
            Schedule
          </h1>

          <div className="mx-auto my-7 h-px w-20 bg-sage" />

          <p className="mx-auto max-w-2xl text-base leading-8 text-charcoal/75 md:text-lg">
            Here&apos;s how we&apos;ll be spending the day together. Timings are
            a guide — we&apos;ll keep you posted on the day.
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="px-6 pb-20 md:pb-28">
        <div className="mx-auto max-w-4xl">
          <ol>
            {schedule.map((event) => (
              <li
                key={event.title}
                className="relative border-l border-sage/40 pb-12 pl-8 last:pb-0 md:pb-16 md:pl-10"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-2 top-2 h-4 w-4 rounded-full border-2 border-sage bg-background"
                />

                <div className="md:grid md:grid-cols-[9rem_1fr] md:gap-10">
                  <p className="font-serif text-2xl leading-none text-forest md:text-3xl">
                    {event.time}
                  </p>

                  <div className="mt-2 md:mt-0">
                    <p className="text-xs uppercase tracking-[0.22em] text-sage-dark">
                      {event.phase}
                    </p>

                    <h2 className="mt-2 font-serif text-3xl text-forest">
                      {event.title}
                    </h2>

                    <p className="mt-1 text-sm uppercase tracking-[0.15em] text-charcoal/50">
                      {event.location}
                    </p>

                    <p className="mt-4 max-w-xl leading-8 text-charcoal/70">
                      {event.detail}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Good to Know */}
      <section className="bg-sand px-6 py-20 md:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-sage-dark">
            Good to know
          </p>

          <h2 className="mt-3 font-serif text-4xl text-forest md:text-5xl">
            Before You Arrive
          </h2>

          <div className="mx-auto my-6 h-px w-16 bg-sage" />

          <p className="mx-auto max-w-xl leading-8 text-charcoal/70">
            Please aim to arrive from 3:30 PM so you&apos;re seated before the
            ceremony begins at 4:00 PM. [Add any notes about parking, transport
            or accessibility here.]
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/venue"
              className="border border-forest px-7 py-3 text-sm uppercase tracking-[0.18em] text-forest transition-colors hover:bg-forest hover:text-background"
            >
              Venue &amp; Directions
            </Link>

            <Link
              href="/dresscode"
              className="border border-forest/30 px-7 py-3 text-sm uppercase tracking-[0.18em] text-forest/80 transition-colors hover:border-forest"
            >
              Dress Code
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
