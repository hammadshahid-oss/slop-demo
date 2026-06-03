export default function CTA() {
  return (
    <section id="contact" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-violet via-fuchsia-500 to-pink px-8 py-16 text-center shadow-[0_30px_80px_-30px_rgba(124,58,237,0.7)] sm:px-16 sm:py-24">
          {/* sparkly overlay blobs */}
          <div className="absolute -left-16 top-0 h-64 w-64 rounded-full bg-white/20 blur-3xl" />
          <div className="absolute -right-10 bottom-0 h-72 w-72 rounded-full bg-cyan/30 blur-3xl" />

          <div className="relative">
            <div className="mb-4 text-5xl">🚀</div>
            <h2 className="mx-auto max-w-2xl text-4xl font-black tracking-tight text-white sm:text-5xl">
              Ready to build something amazing?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/90">
              Join 2,000+ teams shipping faster with Nova Labs. Tell us about
              your project — we'll reply within one business day. ✨
            </p>

            <form className="mx-auto mt-10 flex max-w-md flex-col gap-3 sm:flex-row">
              <input
                type="email"
                required
                placeholder="you@company.com"
                className="w-full rounded-full border border-white/40 bg-white/95 px-5 py-3.5 text-ink placeholder-muted outline-none transition focus:ring-4 focus:ring-white/40"
              />
              <button
                type="submit"
                className="rounded-full bg-ink px-7 py-3.5 font-bold text-white transition hover:scale-105"
              >
                Get started →
              </button>
            </form>

            <p className="mt-4 text-sm text-white/80">
              No credit card required · Free 30-min strategy call
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
