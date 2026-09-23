import Link from "next/link";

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
  return (
    <header className="border-b border-sage-light bg-ivory/95">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link
          href="/"
          className="font-serif text-2xl text-forest"
        >
          Tyler & Amelia
        </Link>

        <div className="flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm uppercase tracking-[0.15em] text-charcoal transition-colors hover:text-sage-dark"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}