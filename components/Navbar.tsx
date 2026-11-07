"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/gallery", label: "Gallery" },
  { href: "/registry", label: "Registry" },
  { href: "/rsvp", label: "RSVP" },
  { href: "/schedule", label: "Schedule" },
  { href: "/dresscode", label: "Dress Code" },
  { href: "/venue", label: "Venue" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <header className="border-b border-sage-light bg-ivory/95">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:py-5">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="-my-2 py-2 font-serif text-2xl text-forest"
        >
          Tyler &amp; Amelia
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className={`text-sm uppercase tracking-[0.15em] transition-colors hover:text-sage-dark ${
                pathname === link.href ? "text-forest" : "text-charcoal"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          className="flex h-11 w-11 items-center justify-center text-forest transition-colors hover:text-sage-dark lg:hidden"
        >
          {open ? (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
              className="h-6 w-6"
            >
              <path strokeLinecap="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
              className="h-6 w-6"
            >
              <path
                strokeLinecap="round"
                d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5"
              />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile navigation */}
      {open ? (
        <div
          id="mobile-navigation"
          className="border-t border-sage-light bg-ivory lg:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="mx-auto max-w-7xl px-6 py-2"
          >
            <ul>
              {links.map((link) => (
                <li
                  key={link.href}
                  className="border-b border-sage-light/70 last:border-b-0"
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={pathname === link.href ? "page" : undefined}
                    className={`flex items-center justify-between py-4 text-sm uppercase tracking-[0.15em] transition-colors hover:text-sage-dark ${
                      pathname === link.href ? "text-forest" : "text-charcoal"
                    }`}
                  >
                    {link.label}

                    <span aria-hidden="true" className="text-sage">
                      &rarr;
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
