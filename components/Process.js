const steps = [
  {
    emoji: "🔍",
    n: "01",
    title: "Discover",
    desc: "We dig into your goals, users, and vision to define a sharp, shippable scope.",
  },
  {
    emoji: "✏️",
    n: "02",
    title: "Design",
    desc: "Rapid prototypes and a clickable design system you can test in week two.",
  },
  {
    emoji: "⚡",
    n: "03",
    title: "Build",
    desc: "Two-week sprints with demos every Friday. You see working software the whole way.",
  },
  {
    emoji: "🚀",
    n: "04",
    title: "Launch",
    desc: "We ship, measure, and iterate — then hand off clean, documented code.",
  },
];

export default function Process() {
  return (
    <section id="process" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-16 text-center">
          <p className="mb-3 inline-block rounded-full bg-pink/10 px-4 py-1.5 text-sm font-bold uppercase tracking-wider text-pink">
            How it works
          </p>
          <h2 className="mx-auto max-w-2xl text-4xl font-black tracking-tight sm:text-5xl">
            From idea to launch in{" "}
            <span className="text-gradient">4 simple steps</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div
              key={s.n}
              className="group relative rounded-3xl border border-white bg-white/70 p-8 text-center shadow-[0_15px_40px_-20px_rgba(124,58,237,0.3)] backdrop-blur transition hover:-translate-y-1.5"
            >
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-blush to-white text-3xl shadow-inner ring-1 ring-violet/10 transition group-hover:scale-110">
                {s.emoji}
              </div>
              <div className="text-gradient mb-1 text-sm font-black">
                STEP {s.n}
              </div>
              <h3 className="text-xl font-extrabold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
