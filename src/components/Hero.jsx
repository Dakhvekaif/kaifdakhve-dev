import { useState } from "react";
import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Terminal,
} from "lucide-react";
import { PROFILE } from "../data/portfolioData";

export default function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-zinc-800/80 bg-terminal-grid"
    >
      <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-amber-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Column */}
          <div className="lg:col-span-8 space-y-5">
            <div className="inline-flex items-center gap-2 rounded border border-amber-500/30 bg-amber-500/10 px-3 py-1 font-mono-code text-[11px] text-amber-300">
              <Terminal className="h-3.5 w-3.5" />
              <span>SYSTEM_CORE // {PROFILE.status}</span>
            </div>

            <div className="space-y-2">
              <h1 className="font-pixel text-5xl sm:text-6xl lg:text-7xl tracking-tight text-amber-400 pixel-glow leading-none">
                {PROFILE.firstName}
                <span className="sr-only">
                  {" "}
                  Dakhve — Backend &amp; Full-Stack Software Engineer
                </span>
              </h1>
              <div className="inline-block border-l-2 border-amber-400 bg-zinc-900/90 px-3 py-1 font-mono-code text-xs sm:text-sm font-semibold tracking-wider text-zinc-100">
                {PROFILE.fullName} —{" "}
                <span className="text-amber-400">{PROFILE.role}</span>
              </div>
            </div>

            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-zinc-300">
              {PROFILE.tagline}
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#systems"
                className="inline-flex items-center gap-2 rounded border border-amber-400 bg-amber-400 px-4 py-2.5 font-mono-code text-xs font-bold text-zinc-950 hover:bg-amber-300 transition-colors"
              >
                SEE PRODUCTION SYSTEMS
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded border border-zinc-700 bg-zinc-900/90 px-4 py-2.5 font-mono-code text-xs font-semibold text-zinc-100 hover:border-amber-500/60 hover:text-amber-300 transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-amber-400" />
                LET&apos;S TALK
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded border border-zinc-800 bg-zinc-900/60 px-3.5 py-2.5 font-mono-code text-xs text-zinc-300 hover:border-amber-500/50 hover:text-amber-300 transition-colors"
              >
                <Github className="h-3.5 w-3.5" />
                GITHUB
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded border border-zinc-800 bg-zinc-900/60 px-3.5 py-2.5 font-mono-code text-xs text-zinc-300 hover:border-amber-500/50 hover:text-amber-300 transition-colors"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LINKEDIN
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-2 font-mono-code text-xs text-zinc-500">
              <span className="inline-flex items-center gap-1.5 text-zinc-400">
                <MapPin className="h-3.5 w-3.5 text-amber-400" />
                {PROFILE.location}
              </span>
              <span>•</span>
              <span>Python • Django • DRF • React • MySQL • Docker</span>
            </div>
          </div>

          {/* Right Column — Compact Production Portrait Window */}
          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[260px] rounded-lg border border-amber-500/35 bg-[#101014] shadow-[0_0_40px_rgba(245,158,11,0.08)] overflow-hidden">
              {/* Window Title Bar */}
              <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-950/90 px-3 py-2">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-red-500/80" />
                  <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                  <span className="h-2 w-2 rounded-full bg-emerald-500/80" />
                </div>
                <span className="font-mono-code text-[10px] text-amber-400/90">
                  KAIF.PNG
                </span>
                <span className="font-mono-code text-[10px] text-zinc-500">
                  P#01
                </span>
              </div>

              {/* 4:5 Portrait Frame */}
              <div className="relative aspect-[4/5] w-full bg-gradient-to-b from-zinc-900 to-zinc-950 flex items-center justify-center overflow-hidden">
                {!imgError ? (
                  <img
                    src={PROFILE.photoUrl}
                    alt={PROFILE.fullName}
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center gap-2 text-center px-4">
                    <div className="flex h-20 w-20 items-center justify-center rounded-lg border border-amber-500/40 bg-amber-500/10 font-pixel text-3xl text-amber-400">
                      KD
                    </div>
                    <span className="font-mono-code text-[10px] text-zinc-500">
                      PUBLIC/KAIF.PNG
                    </span>
                  </div>
                )}

                {/* Subtle Corner Brackets */}
                <span className="pointer-events-none absolute top-2 left-2 h-3 w-3 border-t border-l border-amber-400/60" />
                <span className="pointer-events-none absolute top-2 right-2 h-3 w-3 border-t border-r border-amber-400/60" />
                <span className="pointer-events-none absolute bottom-2 left-2 h-3 w-3 border-b border-l border-amber-400/60" />
                <span className="pointer-events-none absolute bottom-2 right-2 h-3 w-3 border-b border-r border-amber-400/60" />

                {/* Floating Status Badge */}
                <div className="absolute bottom-2.5 right-2.5 rounded border border-amber-400/60 bg-zinc-950/90 px-2 py-1 font-mono-code text-[9px] font-semibold tracking-wider text-amber-300 backdrop-blur-sm">
                  DEVELOP • DEPLOY • SCALE
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
