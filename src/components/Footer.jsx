import { PROFILE } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800/80 bg-[#09090B] py-6">
      <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-2 px-4 sm:px-6 font-mono-code text-xs text-zinc-500">
        <span>{PROFILE.brand} • Engineered in Mumbai, IN</span>
        <div className="flex items-center gap-4">
          <span>
            © {new Date().getFullYear()} {PROFILE.fullName}
          </span>
          <a
            href="#about"
            className="text-zinc-400 hover:text-amber-400 transition-colors"
          >
            ↑ TOP
          </a>
        </div>
      </div>
    </footer>
  );
}
