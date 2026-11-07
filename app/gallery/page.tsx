import GalleryLive from "../../components/GalleryLive";

export default function Gallery() {
  return (
    <main className="min-h-screen bg-background">
      {/* Page Header */}
      <section className="px-6 pb-16 pt-20 md:pb-20 md:pt-28">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-sage-dark">
            Captured by you
          </p>

          <h1 className="mt-4 font-serif text-5xl text-forest md:text-7xl">
            Gallery
          </h1>

          <div className="mx-auto my-7 h-px w-20 bg-sage" />

          <p className="mx-auto max-w-2xl text-base leading-8 text-charcoal/75 md:text-lg">
            Share the moments we might have missed. Photos added by guests
            appear here for everyone to enjoy — live from the celebration.
          </p>
        </div>
      </section>

      {/* Upload + Live Gallery */}
      <section className="px-6 pb-20 md:pb-28">
        <div className="mx-auto max-w-6xl">
          <GalleryLive />
        </div>
      </section>

      {/* Thank You */}
      <section className="bg-sand px-6 py-16 md:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-serif text-2xl leading-relaxed text-forest md:text-3xl">
            Thank you for helping us remember the night.
          </p>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-charcoal/60">
            Please only upload photos you&apos;re happy for everyone to see.
          </p>
        </div>
      </section>
    </main>
  );
}
