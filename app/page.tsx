import Image from "next/image";

export default function Home() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center px-6">
      <div className="text-center">

        <h1 className="font-serif text-6xl text-forest md:text-8xl">
          Tyler & Amelia
        </h1>

        <div className="mx-auto my-8 h-px w-20 bg-sage" />

        <p className="text-sm uppercase tracking-[0.25em] text-charcoal/70">
          3 · May · 2027
        </p>
      </div>
    </section>
  );
}
