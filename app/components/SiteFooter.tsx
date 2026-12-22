import Image from "next/image";
import Link from "next/link";
import { BRANCH, CONTACT, HOURS, SOCIALS } from "../lib/business";

const LEGAL_LINKS = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
  { href: "/account-deletion", label: "Delete your account" },
];

const SOCIAL_LINKS = [
  {
    href: SOCIALS.instagram,
    label: "BidaWash on Instagram",
    name: "Instagram",
    icon: (
      <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.81 3.81 0 0 1-1.38-.9 3.81 3.81 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16ZM12 0C8.74 0 8.33.01 7.05.07c-1.28.06-2.15.26-2.91.56-.79.3-1.46.72-2.13 1.38A5.9 5.9 0 0 0 .63 4.14c-.3.76-.5 1.63-.56 2.91C.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.28.26 2.15.56 2.91.3.79.72 1.46 1.38 2.13a5.9 5.9 0 0 0 2.13 1.38c.76.3 1.63.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.28-.06 2.15-.26 2.91-.56a5.9 5.9 0 0 0 2.13-1.38 5.9 5.9 0 0 0 1.38-2.13c.3-.76.5-1.63.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.28-.26-2.15-.56-2.91a5.9 5.9 0 0 0-1.38-2.13A5.9 5.9 0 0 0 19.86.63c-.76-.3-1.63-.5-2.91-.56C15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm7.85-10.41a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0Z" />
    ),
  },
  {
    href: SOCIALS.facebook,
    label: "BidaWash on Facebook",
    name: "Facebook",
    icon: (
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.91 3.77-3.91 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.45 2.91h-2.33V22c4.78-.76 8.44-4.92 8.44-9.94Z" />
    ),
  },
  {
    href: SOCIALS.tiktok,
    label: "BidaWash on TikTok",
    name: "TikTok",
    icon: (
      <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.59 2.59 0 1 1 .74-5.07v-3.1a5.62 5.62 0 0 0-.74-.05A5.68 5.68 0 1 0 15.54 15.4V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3a4.29 4.29 0 0 1-3.24-1.48Z" />
    ),
  },
];

/** `dark` matches the landing page; `light` is for the legal pages. */
export default function SiteFooter({
  variant = "light",
}: {
  variant?: "light" | "dark";
}) {
  const dark = variant === "dark";

  const shell = dark
    ? "border-t border-ink-line bg-ink text-zinc-400"
    : "border-t border-zinc-200 bg-white text-zinc-500";
  const strong = dark ? "text-white" : "text-zinc-900";
  const linkHover = dark ? "hover:text-white" : "hover:text-zinc-900";
  const iconIdle = dark ? "text-zinc-500" : "text-zinc-400";

  return (
    <footer className={shell}>
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="flex flex-col gap-8 sm:flex-row sm:justify-between sm:gap-10">
          <div>
            <Link href="/" aria-label="BidaWash home" className="flex min-h-11 w-fit items-center">
              <Image
                src={dark ? "/logo_words_transparent.png" : "/logo_words_transparent.png"}
                alt="BidaWash"
                width={400}
                height={100}
                className="h-8 w-auto"
              />
            </Link>
            <p className="mt-5 text-sm leading-6">
              {BRANCH.name}
              <br />
              {BRANCH.area}
              <br />
              <span className={strong}>
                {HOURS.label}, {HOURS.range}
              </span>
            </p>
            <a
              href={`mailto:${CONTACT.email}`}
              className={`mt-2 inline-flex min-h-11 items-center text-sm transition-colors sm:mt-3 ${linkHover}`}
            >
              {CONTACT.email}
            </a>
          </div>

          <div className="flex flex-col gap-6 sm:gap-8 sm:items-end">
            <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm sm:justify-end">
              {LEGAL_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex min-h-11 items-center transition-colors ${linkHover}`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="-mx-2.5 flex items-center gap-2">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.name}
                  className={`inline-flex h-11 w-11 items-center justify-center transition-colors ${iconIdle} ${linkHover}`}
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="h-6 w-6">
                    {social.icon}
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>

        <p
          className={`mt-10 border-t pt-6 text-xs sm:mt-12 ${
            dark ? "border-ink-line" : "border-zinc-200"
          }`}
        >
          &copy; {new Date().getFullYear()} BidaWash Inc. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
