import { METRICS } from '../data/portfolioData';

export default function MetricsStrip() {
  return (
    <section className="border-b border-zinc-800/80 bg-[#0B0B0E]">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {METRICS.map((item) => (
            <div
              key={item.label}
              className="rounded-md border border-zinc-800/90 bg-zinc-950/80 p-4 hover:border-amber-500/40 transition-colors"
            >
              <div className="font-pixel text-xl sm:text-2xl text-amber-400">
                {item.value}
              </div>
              <div className="mt-1 font-mono-code text-[11px] font-semibold tracking-wider text-zinc-200">
                {item.label}
              </div>
              <p className="mt-1 text-xs text-zinc-500 leading-snug">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
