import { BookOpen, Briefcase, ExternalLink } from 'lucide-react';
import { BEYOND_CODE, TIMELINE } from '../data/portfolioData';

export default function ExperienceSection() {
  return (
    <section id="experience" className="border-b border-zinc-800/80 py-14 sm:py-18">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 font-mono-code text-xs text-amber-400">
            <span className="rounded bg-amber-500/15 px-1.5 py-0.5 border border-amber-500/30">
              [04]
            </span>
            <span>EXPERIENCE &amp; BEYOND CODE</span>
          </div>
          <h2 className="mt-2 font-pixel text-2xl sm:text-3xl text-zinc-100">
            Background
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Work & Education Timeline */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 font-mono-code text-xs text-zinc-400">
              <Briefcase className="h-3.5 w-3.5 text-amber-400" />
              <span>TIMELINE</span>
            </div>

            <div className="space-y-4 border-l border-zinc-800 pl-5">
              {TIMELINE.map((item) => (
                <div
                  key={item.role}
                  className="relative rounded-lg border border-zinc-800/90 bg-zinc-950/70 p-4 sm:p-5"
                >
                  <span className="absolute -left-[25px] top-6 h-2.5 w-2.5 rounded-full border-2 border-[#09090B] bg-amber-400" />
                  <div className="font-mono-code text-[11px] text-amber-400">
                    {item.period}
                  </div>
                  <h3 className="mt-1 text-base font-bold text-zinc-100">
                    {item.role}
                  </h3>
                  <p className="text-xs font-mono-code text-zinc-400">{item.org}</p>
                  <ul className="mt-3 space-y-1.5 text-xs sm:text-sm text-zinc-300">
                    {item.points.map((pt, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-amber-400/80" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Beyond Code */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2 font-mono-code text-xs text-zinc-400">
              <BookOpen className="h-3.5 w-3.5 text-amber-400" />
              <span>BEYOND CODE</span>
            </div>

            <div className="space-y-4">
              {BEYOND_CODE.map((item) => (
                <div
                  key={item.title}
                  className="rounded-lg border border-zinc-800/90 bg-zinc-950/70 p-4 sm:p-5 hover:border-amber-500/40 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-code text-[11px] text-zinc-500">
                      {item.platform}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded border px-2 py-0.5 font-mono-code text-[10px] font-semibold ${
                        item.isOngoing
                          ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400'
                          : 'border-amber-500/30 bg-amber-500/10 text-amber-300'
                      }`}
                    >
                      {item.isOngoing && (
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      )}
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="mt-2 text-base font-bold text-zinc-100">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-zinc-400">
                    {item.description}
                  </p>

                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 font-mono-code text-xs text-amber-400 hover:text-amber-300"
                    >
                      READ ARTICLES <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
