import { WASH_PACKAGES } from "../lib/business";

const BADGE_CLASS =
  "inline-flex w-fit rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider";

/**
 * Renders only once real packages exist in WASH_PACKAGES. Publishing invented
 * prices would mislead customers, so an empty list hides the section entirely
 * rather than shipping placeholders.
 */
export default function Pricing() {
  if (WASH_PACKAGES.length === 0) return null;

  const manyPackages = WASH_PACKAGES.length > 2;

  return (
    <section id="pricing" className="scroll-mt-28 sm:scroll-mt-20 bg-ink py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Wash packages
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-zinc-400">
          Straightforward pricing. No memberships, no upsells at the bay.
        </p>

        {/* Four shared row tracks (badge, name + price, blurb, features) that
            every card subscribes to with subgrid, so the cards line up row for
            row no matter how long any one package's copy runs. */}
        <div
          className={`mt-10 grid sm:mt-14 gap-x-6 gap-y-6 sm:grid-cols-2 sm:grid-rows-[auto_auto_auto_1fr] ${
            manyPackages ? "lg:grid-cols-3" : "max-w-3xl"
          }`}
        >
          {WASH_PACKAGES.map((pkg) => (
            <div
              key={pkg.name}
              className={`grid gap-y-5 rounded-2xl border p-7 sm:row-span-4 sm:grid-rows-subgrid ${
                pkg.featured
                  ? "border-brand-red bg-brand-red/10"
                  : "border-ink-line bg-ink-soft"
              }`}
            >
              {/* Always occupies the badge row so unbadged cards stay aligned. */}
              <div>
                {pkg.badge ? (
                  <span className={`${BADGE_CLASS} bg-brand-red text-white`}>
                    {pkg.badge}
                  </span>
                ) : (
                  <span className={`${BADGE_CLASS} invisible`} aria-hidden>
                    &nbsp;
                  </span>
                )}
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white">{pkg.name}</h3>
                <p className="mt-3 text-4xl font-extrabold tracking-tight text-white">
                  {pkg.price}
                </p>
              </div>

              <p className="text-base leading-7 text-zinc-400">{pkg.blurb}</p>

              <ul className="space-y-3 text-sm text-zinc-300">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex gap-3">
                    <svg
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden
                      className="mt-0.5 h-5 w-5 shrink-0 text-brand-red"
                    >
                      <path d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 1 1 1.4-1.4l3.8 3.8 6.8-6.8a1 1 0 0 1 1.4 0Z" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
