const services = [
  {
    emoji: "🌐",
    title: "Web Applications",
    desc: "Lightning-fast web apps & SaaS platforms built on Next.js, React, and the modern cloud.",
    grad: "from-violet to-indigo",
  },
  {
    emoji: "📱",
    title: "Mobile Apps",
    desc: "Native-quality iOS & Android experiences your users will absolutely love.",
    grad: "from-pink to-rose-400",
  },
  {
    emoji: "🤖",
    title: "AI & Automation",
    desc: "Smart, LLM-powered features and workflows that just work — in production.",
    grad: "from-cyan to-sky-400",
  },
  {
    emoji: "🎨",
    title: "Product Design",
    desc: "Research-driven UX and pixel-perfect interfaces that convert visitors into fans.",
    grad: "from-amber-400 to-orange-400",
  },
  {
    emoji: "☁️",
    title: "Cloud & DevOps",
    desc: "Rock-solid infrastructure, CI/CD, and observability that scales effortlessly.",
    grad: "from-emerald-400 to-teal-400",
  },
  {
    emoji: "🧠",
    title: "Fractional CTO",
    desc: "Seasoned technical leadership to de-risk your roadmap and supercharge your team.",
    grad: "from-fuchsia-500 to-purple-500",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-16 text-center">
          <p className="mb-3 inline-block rounded-full bg-violet/10 px-4 py-1.5 text-sm font-bold uppercase tracking-wider text-violet">
            What we do
          </p>
          <h2 className="mx-auto max-w-2xl text-4xl font-black tracking-tight sm:text-5xl">
            Everything you need to{" "}
            <span className="text-gradient">launch & grow</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted">
            One accountable team, end to end. No hand-offs, no headaches — just
            beautiful software that ships. 🚀
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div
              key={s.title}
              className="group rounded-3xl border border-white bg-white/70 p-8 shadow-[0_15px_40px_-20px_rgba(124,58,237,0.3)] backdrop-blur transition hover:-translate-y-1.5 hover:shadow-[0_25px_55px_-20px_rgba(236,72,153,0.45)]"
            >
              <div
                className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${s.grad} text-2xl shadow-lg transition group-hover:scale-110`}
              >
                {s.emoji}
              </div>
              <h3 className="text-xl font-extrabold">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
