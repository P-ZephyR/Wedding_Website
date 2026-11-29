import BackgroundSlideshow from "../components/BackgroundSlideshow";

export default function Home() {
  return (
    <section className="relative flex min-h-[calc(110dvh-5rem)] items-center justify-center overflow-hidden px-6">
      <BackgroundSlideshow />

      <div className="relative z-10 text-center">
        <h1 className="text-balance font-serif text-5xl text-background drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)] sm:text-6xl md:text-8xl">
          Tyler &amp; Amelia
        </h1>

        <div className="mx-auto my-8 h-px w-20 bg-sage" />

        <p className="text-sm uppercase tracking-[0.25em] text-background/90 drop-shadow-[0_1px_8px_rgba(0,0,0,0.55)]">
          3 · May · 2027
        </p>
      </div>
    </section>
  );
}
