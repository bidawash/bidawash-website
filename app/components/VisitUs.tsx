import { BRANCH, HOURS } from "../lib/business";

export default function VisitUs() {
  return (
    <section id="visit" className="scroll-mt-28 sm:scroll-mt-20 border-t border-ink-line bg-ink-soft py-14 sm:py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 md:grid-cols-2 md:gap-10 lg:gap-16">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Visit us in Greenhills
          </h2>
          <p className="mt-4 text-lg leading-8 text-zinc-400">
            Shopping or eating around Greenhills? Drop by and your car will be
            ready before you are.
          </p>

          <a
            href={BRANCH.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex h-13 items-center justify-center rounded-full bg-brand-red px-8 text-base font-semibold text-white transition-colors hover:bg-brand-red-dark"
          >
            Open in Google Maps
          </a>
        </div>

        <dl className="divide-y divide-ink-line rounded-2xl border border-ink-line bg-ink">
          <div className="px-7 py-6">
            <dt className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Address
            </dt>
            <dd className="mt-2 text-lg font-medium leading-7 text-white">
              {BRANCH.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </dd>
          </div>
          <div className="px-7 py-6">
            <dt className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Hours
            </dt>
            <dd className="mt-2 text-lg font-medium text-white">
              {HOURS.label}, {HOURS.range}
            </dd>
          </div>
          <div className="px-7 py-6">
            <dt className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Wash time
            </dt>
            <dd className="mt-2 text-lg font-medium text-white">About 10 minutes</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
