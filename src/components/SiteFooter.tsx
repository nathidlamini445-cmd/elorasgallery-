import Link from "next/link";
import { GreekKeyBorder } from "@/components/GreekKeyBorder";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const artist = process.env.NEXT_PUBLIC_ARTIST_NAME || "Elora";

  return (
    <footer className="relative overflow-hidden">
      <GreekKeyBorder patternId="greek-key-footer" />
      <div className="marble-bg safe-px py-12 sm:px-10 lg:px-16">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <p className="font-display text-xl tracking-[0.1em] text-museum-bone/90">
            The Gallery
          </p>
          <p className="font-sans text-xs tracking-wide text-museum-mist/80">
            © {year} {artist}. All rights reserved.
          </p>
          <Link
            href="/admin"
            className="inline-flex min-h-11 items-center font-sans text-[10px] tracking-[0.2em] uppercase text-museum-mist/45 transition hover:text-museum-gold"
          >
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
