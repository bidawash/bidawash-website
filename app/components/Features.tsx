const FEATURES = [
  {
    title: "Touchless wash, hand-dried finish",
    body: "The wash itself never touches your paint. High-pressure water and foam do the cleaning, so there is nothing to swirl or scratch your finish. Our crew then dries the car by hand to clear any water spots.",
    icon: (
      <path d="M12 2.6s6.4 6 6.4 10.6a6.4 6.4 0 1 1-12.8 0C5.6 8.6 12 2.6 12 2.6Zm0 15.9a4.6 4.6 0 0 0 4.6-4.6c0-2.6-2.9-6.2-4.6-8.1-1.7 1.9-4.6 5.5-4.6 8.1A4.6 4.6 0 0 0 12 18.5Z" />
    ),
  },
  {
    title: "Done in about 10 minutes",
    body: "Pull in and you are back on the road before your coffee goes cold. Perfect for a quick stop while you shop or eat around Greenhills.",
    icon: (
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16Zm1-13h-2v6l5 3 1-1.7-4-2.3V7Z" />
    ),
  },
  {
    title: "Open every single day",
    body: "Eight in the morning to nine at night, seven days a week. No appointment, no queue sheet. Just drive up whenever it suits you.",
    icon: (
      <path d="M7 2v2h10V2h2v2h2a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h2V2h2Zm13 8H4v10h16V10Zm-9 2v2h2v-2h-2Zm4 0v2h2v-2h-2Zm-8 0v2h2v-2H7Z" />
    ),
  },
];

export default function Features() {
  return (
    <section className="bg-ink py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 className="max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Gentle on your paint. Easy on your day.
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-zinc-400">
          Traditional car washes drag dirt across your finish. Our wash cleans
          without ever touching it.
        </p>

        <div className="mt-10 grid sm:mt-14 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-ink-line bg-ink-soft p-7 transition-colors hover:border-brand-red/50"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-red/15 text-brand-red">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="h-6 w-6">
                  {feature.icon}
                </svg>
              </span>
              <h3 className="mt-5 text-lg font-semibold text-white">{feature.title}</h3>
              <p className="mt-2 text-base leading-7 text-zinc-400">{feature.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
