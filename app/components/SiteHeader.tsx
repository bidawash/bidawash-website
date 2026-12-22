import Image from "next/image";
import Link from "next/link";
import { BRANCH } from "../lib/business";

const NAV = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#pricing", label: "Pricing" },
  { href: "#visit", label: "Visit us" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <Link href="/" aria-label="BidaWash home" className="shrink-0">
          <Image
            src="/logo_words_transparent.png"
            alt="BidaWash"
            width={400}
            height={100}
            className="h-8 w-auto sm:h-9"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-zinc-300 sm:flex">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="transition-colors hover:text-white">
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={BRANCH.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 shrink-0 items-center justify-center rounded-full bg-brand-red px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-red-dark"
        >
          Get directions
        </a>
      </div>
    </header>
  );
}
