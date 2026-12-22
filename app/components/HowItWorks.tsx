const STEPS = [
  {
    title: "Drive in",
    body: "Pull up to the bay at O Square 1 Parking. No booking and no queue sheet, and our crew guides you onto the track.",
  },
  {
    title: "Stay in your car",
    body: "Sit back while the automated system does a full pass around your vehicle. Only water, foam, and air reach your paint.",
  },
  {
    title: "Hand-dried, then off you go",
    body: "Our crew finishes the job by hand so no water spots are left behind. About ten minutes after you pulled in, you are back on the road. Gawing bida ang kotse mo.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-28 sm:scroll-mt-20 border-y border-ink-line bg-ink-soft py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          How it works
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-zinc-400">
          Three steps, about ten minutes.
        </p>

        <ol className="mt-10 grid sm:mt-14 gap-10 sm:grid-cols-3 sm:gap-8">
          {STEPS.map((step, i) => (
            <li key={step.title} className="relative">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-brand-red/40 bg-brand-red/10 text-lg font-bold text-brand-red">
                {i + 1}
              </span>
              <h3 className="mt-5 text-xl font-semibold text-white">{step.title}</h3>
              <p className="mt-2 text-base leading-7 text-zinc-400">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
