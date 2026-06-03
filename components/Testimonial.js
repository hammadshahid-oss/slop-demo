export default function Testimonial() {
  return (
    <section className="relative py-28">
      <div className="mx-auto max-w-4xl px-6">
        <div className="glass relative overflow-hidden rounded-[2.5rem] px-8 py-16 text-center sm:px-16">
          <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-violet/20 blur-3xl" />
          <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-pink/20 blur-3xl" />

          <div className="relative">
            <div className="mb-6 text-6xl">💜</div>
            <div className="mb-6 text-amber-400">★★★★★</div>
            <blockquote className="text-2xl font-bold leading-relaxed tracking-tight sm:text-3xl">
              “Nova Labs felt like our own senior team, not a vendor. They
              shipped our platform in half the time we budgeted — and the code
              was the cleanest our CTO had ever seen.”
            </blockquote>
            <div className="mt-8 flex items-center justify-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-violet to-pink text-lg font-black text-white shadow-lg">
                SR
              </div>
              <div className="text-left">
                <div className="font-extrabold">Sofia Reyes</div>
                <div className="text-sm text-muted">VP Engineering, Ledgerly</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
