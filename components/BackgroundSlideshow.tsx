"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const photos = [
  "/images/IMG_2118.JPG",
  "/images/IMG_2134.JPG",
  "/images/IMG_2170.JPG",
  "/images/IMG_2290.JPG",
  "/images/IMG_2352.JPG",
];

const SLIDE_DURATION_MS = 5000;

export default function BackgroundSlideshow() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const interval = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % photos.length);
    }, SLIDE_DURATION_MS);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden bg-forest">
      {photos.map((src, index) => (
        <Image
          key={src}
          src={src}
          alt=""
          fill
          sizes="100vw"
          loading="eager"
          className={`object-cover transition-opacity duration-1000 ease-in-out motion-reduce:transition-none ${
            index === activeIndex ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {/* Keeps the heading readable over every photo. */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/60 via-charcoal/30 to-charcoal/70" />
    </div>
  );
}
