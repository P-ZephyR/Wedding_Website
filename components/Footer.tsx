"use client";

import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();

  if (pathname === "/") return null;

  return (
    <footer className="border-t border-sage-light bg-background/95">
      <div className="mx-auto max-w-7xl px-6 py-6 text-center">
        <p className="font-serif text-3xl text-forest">
          Tyler & Amelia
        </p>

        <p className="mt-3 text-sm tracking-[0.15em] text-charcoal/70">
          3 · MAY · 2027
        </p>

        <div className="mx-auto mt-4 h-px w-16 bg-sage" />
      </div>
    </footer>
  );
}