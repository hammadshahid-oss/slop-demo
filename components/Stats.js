const stats = [
  { value: "2,000+", label: "Happy teams" },
  { value: "6 wks", label: "Avg. to launch" },
  { value: "$240M", label: "Raised by clients" },
  { value: "4.9★", label: "Average rating" },
];

export default function Stats() {
  return (
    <section className="py-12">
      <div className="mx-auto max-w-5xl px-6">
        <div className="glass grid grid-cols-2 gap-8 rounded-3xl px-8 py-12 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-gradient text-4xl font-black tracking-tight sm:text-5xl">
                {s.value}
              </div>
              <div className="mt-2 text-sm font-semibold text-muted">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
