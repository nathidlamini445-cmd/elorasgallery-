import Link from "next/link";

export function SiteNav() {
  return (
    <header className="absolute left-0 right-0 top-0 z-30 flex items-center justify-between safe-px safe-pt-nav pb-4 sm:px-10 lg:px-16">
      <Link
        href="/"
        className="font-display text-lg tracking-[0.12em] text-museum-bone drop-shadow-[0_1px_10px_rgba(0,0,0,0.55)] transition hover:text-museum-gold"
      >
        The Gallery
      </Link>
      <nav className="flex items-center gap-5 sm:gap-6">
        <Link
          href="/gallery"
          className="inline-flex min-h-11 items-center font-sans text-[11px] tracking-[0.22em] uppercase text-museum-bone/85 transition hover:text-museum-gold"
        >
          Gallery
        </Link>
        <a
          href="#exhibit"
          className="hidden min-h-11 items-center font-sans text-[11px] tracking-[0.22em] uppercase text-museum-bone/85 transition hover:text-museum-gold sm:inline-flex"
        >
          Exhibit
        </a>
        <a
          href="#about"
          className="inline-flex min-h-11 items-center font-sans text-[11px] tracking-[0.22em] uppercase text-museum-bone/85 transition hover:text-museum-gold"
        >
          Artist
        </a>
      </nav>
    </header>
  );
}
