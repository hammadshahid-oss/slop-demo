// The obligatory floating gradient mesh blobs of every 2020 SaaS hero.
export default function Blobs() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="animate-blob absolute -left-20 top-0 h-96 w-96 rounded-full bg-violet/40 blur-[110px]" />
      <div className="animate-blob absolute right-0 top-20 h-[28rem] w-[28rem] rounded-full bg-pink/30 blur-[120px] [animation-delay:-4s]" />
      <div className="animate-blob absolute left-1/3 top-60 h-80 w-80 rounded-full bg-cyan/30 blur-[110px] [animation-delay:-8s]" />
    </div>
  );
}
