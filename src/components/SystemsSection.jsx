import { ExternalLink, Lock } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import ProjectMockup from './ProjectMockup';

export default function SystemsSection() {
  return (
    <section id="systems" className="border-b border-zinc-800/80 py-14 sm:py-18 bg-[#0A0A0D]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 font-mono-code text-xs text-amber-400">
              <span className="rounded bg-amber-500/15 px-1.5 py-0.5 border border-amber-500/30">
                [03]
              </span>
              <span>PRODUCTION SYSTEMS</span>
            </div>
            <h2 className="mt-2 font-pixel text-2xl sm:text-3xl text-zinc-100">
              Systems I&apos;ve built
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-zinc-400">
              Real-world client and business systems shipped to production. Proprietary repositories are summarized with architecture and measurable impact.
            </p>
          </div>
          <span className="font-mono-code text-xs text-zinc-500">
            TOTAL SHIPPED: {PROJECTS.length} SYSTEMS
          </span>
        </div>

        {/* 3-Column Visual Project Cards */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-lg border border-zinc-800 bg-[#0F0F13] hover:border-amber-500/50 transition-all"
            >
              {/* 16:10 Visual Preview Banner */}
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-zinc-800 bg-zinc-950">
                <ProjectMockup project={project} />
                <span className="absolute bottom-2.5 right-2.5 rounded border border-amber-500/50 bg-zinc-950/90 px-2 py-0.5 font-mono-code text-[10px] font-semibold text-amber-300 backdrop-blur-sm">
                  {project.badge}
                </span>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-zinc-100 group-hover:text-amber-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 font-mono-code text-[11px] text-amber-400/80">
                      {project.subtitle}
                    </p>
                  </div>
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      title={project.statusLabel}
                      className="shrink-0 rounded border border-zinc-700 bg-zinc-900 p-1.5 text-zinc-300 hover:border-amber-500/60 hover:text-amber-300 transition-colors"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span
                      title="Proprietary / Confidential Client System"
                      className="shrink-0 rounded border border-zinc-800 bg-zinc-900/70 p-1.5 text-zinc-500"
                    >
                      <Lock className="h-3.5 w-3.5" />
                    </span>
                  )}
                </div>

                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-zinc-400">
                  {project.summary}
                </p>

                <ul className="mt-3.5 space-y-1.5 text-xs text-zinc-300">
                  {project.highlights.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2 leading-snug">
                      <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-amber-400" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                {/* Stack Tags */}
                <div className="mt-auto pt-4 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-zinc-800 bg-zinc-950 px-2 py-0.5 font-mono-code text-[10px] text-zinc-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
