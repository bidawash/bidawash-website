import Image from "next/image";
import InterestForm from "./InterestForm";
import { BRANCH, HOURS } from "../lib/business";

const FACTS = [
  { label: HOURS.label, value: HOURS.range },
  { label: "Where", value: `${BRANCH.name}, ${BRANCH.area}` },
  { label: "How long", value: "About 10 minutes" },
];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <Image
        src="/hero.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover"
      />
      {/* Scrim: dark enough for white text at the top and a clean handoff to
          the section below. */}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/85 via-ink/70 to-ink"
        aria-hidden
      />

      <div className="mx-auto max-w-6xl px-5 pb-14 pt-10 sm:px-8 sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-brand-red/40 bg-brand-red/15 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur-sm">
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-red opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-red" />
            </span>
            Now open in {BRANCH.area}
          </p>

          <h1 className="mt-5 text-[clamp(1.35rem,5.9vw,3rem)] font-extrabold leading-[1.12] tracking-tight text-white">
            <span className="block">They say you can&apos;t buy time,</span>
            <span className="block text-brand-red">but with us you can.</span>
          </h1>

          <p className="mt-4 text-2xl font-semibold text-white sm:text-3xl">
            Clean your car in just 10 minutes.
          </p>

          <p className="mt-5 max-w-xl text-base leading-7 text-zinc-200 sm:text-lg sm:leading-8">
            BidaWash is a touchless automated car wash. No brushes ever touch
            your paint, and our crew hand-dries every car so you leave without
            water spots.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:items-center">
            <a
              href={BRANCH.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-13 items-center justify-center rounded-full bg-brand-red px-8 text-base font-semibold text-white transition-colors hover:bg-brand-red-dark"
            >
              Get directions
            </a>
            <InterestForm
              triggerLabel="Notify me about new branches"
              triggerClassName="inline-flex h-13 items-center justify-center rounded-full border border-white/25 bg-white/10 px-8 text-base font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20 cursor-pointer"
            />
          </div>

          <dl className="mt-9 grid grid-cols-1 gap-x-8 gap-y-4 border-t border-white/15 pt-7 sm:mt-12 sm:gap-y-5 sm:pt-8 sm:grid-cols-3">
            {FACTS.map((fact) => (
              <div key={fact.label}>
                <dt className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  {fact.label}
                </dt>
                <dd className="mt-1 text-base font-medium text-white">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
