const projects = [
  {
    emoji: "💸",
    tag: "Fintech",
    title: "Ledgerly",
    desc: "A real-time treasury platform processing $40M/mo, with ML cash-flow forecasting baked in.",
    grad: "from-violet to-indigo",
  },
  {
    emoji: "🩺",
    tag: "Health",
    title: "Caremap",
    desc: "A HIPAA-compliant patient portal & provider dashboard that cut no-shows by 34%.",
    grad: "from-cyan to-teal-400",
  },
  {
    emoji: "✍️",
    tag: "AI SaaS",
    title: "Draftwise",
    desc: "An AI writing copilot with a custom RAG pipeline — MVP to 10k users in just 9 weeks.",
    grad: "from-pink to-fuchsia-500",
  },
];

export default function Work() {
  return (
    <section id="work" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-16 text-center">
          <p className="mb-3 inline-block rounded-full bg-cyan/10 px-4 py-1.5 text-sm font-bold uppercase tracking-wider text-cyan">
            Our work
          </p>
          <h2 className="mx-auto max-w-2xl text-4xl font-black tracking-tight sm:text-5xl">
            Real results for{" "}
            <span className="text-gradient">real teams</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {projects.map((p) => (
            <article
              key={p.title}
              className="group overflow-hidden rounded-3xl border border-white bg-white/70 shadow-[0_15px_40px_-20px_rgba(124,58,237,0.3)] backdrop-blur transition hover:-translate-y-1.5 hover:shadow-[0_25px_55px_-20px_rgba(236,72,153,0.45)]"
            >
              <div
                className={`relative flex h-44 items-center justify-center bg-gradient-to-br ${p.grad}`}
              >
                <span className="text-6xl drop-shadow-lg transition group-hover:scale-110">
                  {p.emoji}
                </span>
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-ink">
                  {p.tag}
                </span>
              </div>
              <div className="p-7">
                <h3 className="text-2xl font-extrabold">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{p.desc}</p>
                <a
                  href="#contact"
                  className="mt-4 inline-block text-sm font-bold text-violet hover:text-pink"
                >
                  Read case study →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
