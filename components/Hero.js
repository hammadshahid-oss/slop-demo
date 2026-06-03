import Blobs from "./Blobs";

const avatars = [
  "from-violet to-indigo",
  "from-pink to-rose-400",
  "from-cyan to-sky-400",
  "from-amber-400 to-orange-400",
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-44 pb-28">
      <Blobs />
      <div className="bg-dots absolute inset-0 -z-10 opacity-70" />

      <div className="mx-auto max-w-5xl px-6 text-center">
        <div className="mx-auto mb-7 inline-flex items-center gap-2 rounded-full border border-violet/20 bg-white/70 px-4 py-1.5 text-sm font-semibold text-violet shadow-sm backdrop-blur">
          <span>🚀</span>
          Now powered by AI — ship 10x faster
        </div>

        <h1 className="mx-auto max-w-4xl text-5xl font-black leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
          Build better software,{" "}
          <span className="text-gradient">effortlessly</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
          Nova Labs is the all-in-one product studio that helps ambitious teams
          design, build, and scale beautiful web, mobile & AI products — without
          the headache. ✨
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#contact"
            className="btn-gradient w-full rounded-full px-8 py-4 text-base font-bold text-white sm:w-auto"
          >
            Start for free →
          </a>
          <a
            href="#work"
            className="flex w-full items-center justify-center gap-2 rounded-full border border-violet/20 bg-white/70 px-8 py-4 text-base font-bold text-ink shadow-sm backdrop-blur transition hover:bg-white sm:w-auto"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-violet to-pink text-xs text-white">
              ▶
            </span>
            Watch demo
          </a>
        </div>

        {/* Social proof */}
        <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <div className="flex -space-x-3">
            {avatars.map((g, i) => (
              <div
                key={i}
                className={`h-10 w-10 rounded-full border-2 border-white bg-gradient-to-br ${g} shadow`}
              />
            ))}
          </div>
          <div className="text-sm text-muted">
            <span className="text-amber-400">★★★★★</span> Loved by{" "}
            <span className="font-bold text-ink">2,000+</span> teams worldwide
          </div>
        </div>

        {/* Floating glass dashboard mockup */}
        <div className="animate-float-slow relative mx-auto mt-20 max-w-4xl">
          <div className="glass rounded-3xl p-3">
            <div className="rounded-2xl bg-gradient-to-br from-blush to-white p-1">
              <div className="flex items-center gap-1.5 px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-pink/70" />
                <span className="h-3 w-3 rounded-full bg-amber-400/70" />
                <span className="h-3 w-3 rounded-full bg-cyan/70" />
              </div>
              <div className="grid grid-cols-3 gap-4 p-6">
                <div className="col-span-2 space-y-4">
                  <div className="h-28 rounded-2xl bg-gradient-to-br from-violet/15 to-pink/15" />
                  <div className="grid grid-cols-2 gap-4">
                    <div className="h-20 rounded-2xl bg-violet/10" />
                    <div className="h-20 rounded-2xl bg-cyan/10" />
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="h-12 rounded-2xl bg-gradient-to-r from-violet to-pink" />
                  <div className="h-12 rounded-2xl bg-indigo/15" />
                  <div className="h-12 rounded-2xl bg-pink/15" />
                  <div className="h-12 rounded-2xl bg-cyan/15" />
                </div>
              </div>
            </div>
          </div>
          {/* Floating accent chips */}
          <div className="animate-float absolute -left-6 top-16 hidden rounded-2xl border border-white bg-white/80 px-4 py-3 text-sm font-bold shadow-xl backdrop-blur sm:block">
            📈 +248% growth
          </div>
          <div className="animate-float absolute -right-6 bottom-16 hidden rounded-2xl border border-white bg-white/80 px-4 py-3 text-sm font-bold shadow-xl backdrop-blur [animation-delay:-3s] sm:block">
            ⚡ Shipped in 6 weeks
          </div>
        </div>
      </div>
    </section>
  );
}
