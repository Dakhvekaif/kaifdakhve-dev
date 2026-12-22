import { useState } from 'react';
import { SKILL_GROUPS } from '../data/portfolioData';
import ArchitecturePanel from './ArchitecturePanel';

export default function SkillsSection() {
  const [activeGroup, setActiveGroup] = useState('backend');

  return (
    <section id="skills" className="border-b border-zinc-800/80 py-14 sm:py-18">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 font-mono-code text-xs text-amber-400">
            <span className="rounded bg-amber-500/15 px-1.5 py-0.5 border border-amber-500/30">
              [02]
            </span>
            <span>SKILLS &amp; ARCHITECTURE</span>
          </div>
          <h2 className="mt-2 font-pixel text-2xl sm:text-3xl text-zinc-100">
            What I work with
          </h2>
          <p className="mt-1.5 max-w-xl text-sm text-zinc-400">
            Tools chosen for production reliability, clean API contracts, and maintainable full-stack delivery.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 items-start">
          {/* Left: 4 Skill Categories */}
          <div className="lg:col-span-6 space-y-3">
            {SKILL_GROUPS.map((group) => {
              const isSelected = activeGroup === group.id;
              return (
                <div
                  key={group.id}
                  onMouseEnter={() => setActiveGroup(group.id)}
                  onClick={() => setActiveGroup(group.id)}
                  className={`cursor-pointer rounded-lg border p-4 transition-all ${
                    isSelected
                      ? 'border-amber-500/60 bg-amber-500/[0.06]'
                      : 'border-zinc-800/90 bg-zinc-950/60 hover:border-zinc-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono-code text-xs text-amber-400/80">
                        {group.num}
                      </span>
                      <h3 className="text-sm sm:text-base font-semibold text-zinc-100">
                        {group.title}
                      </h3>
                    </div>
                    <span className="font-mono-code text-[10px] text-zinc-500">
                      {group.skills.length} TOOLS
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`rounded border px-2.5 py-1 font-mono-code text-[11px] transition-colors ${
                          isSelected
                            ? 'border-amber-500/35 bg-zinc-950 text-amber-200'
                            : 'border-zinc-800 bg-zinc-900/80 text-zinc-300'
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Interactive Architecture Blueprint + Live Terminal */}
          <div className="lg:col-span-6 lg:sticky lg:top-20">
            <ArchitecturePanel
              activeGroup={activeGroup}
              onSelectGroup={setActiveGroup}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
