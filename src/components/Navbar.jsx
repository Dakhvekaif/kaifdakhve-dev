import { useState } from 'react';
import { FileText, Mail, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { num: '01', label: 'ABOUT', href: '#about' },
  { num: '02', label: 'SKILLS', href: '#skills' },
  { num: '03', label: 'SYSTEMS', href: '#systems' },
  { num: '04', label: 'EXPERIENCE', href: '#experience' },
  { num: '05', label: 'CONTACT', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-[#09090B]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Brand */}
        <a
          href="#about"
          className="flex items-center gap-2.5 font-pixel text-base sm:text-lg text-amber-400 tracking-wide hover:text-amber-300 transition-colors"
        >
          <span>{PROFILE.brand}</span>
          <span className="hidden sm:inline-flex items-center gap-1.5 rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono-code text-[10px] text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            SYS: ACTIVE
          </span>
        </a>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group font-mono-code text-xs text-zinc-400 hover:text-amber-400 transition-colors"
            >
              <span className="text-zinc-600 group-hover:text-amber-500/70 mr-1">
                [{link.num}]
              </span>
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded border border-zinc-700 bg-zinc-900/80 px-3 py-1.5 font-mono-code text-xs text-zinc-200 hover:border-amber-500/60 hover:text-amber-300 transition-colors"
          >
            <FileText className="h-3.5 w-3.5 text-amber-400" />
            RESUME
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded border border-amber-500/70 bg-amber-500/15 px-3 py-1.5 font-mono-code text-xs font-semibold text-amber-300 hover:bg-amber-500/25 transition-colors"
          >
            <Mail className="h-3.5 w-3.5" />
            ENQUIRY
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="inline-flex md:hidden items-center justify-center rounded border border-zinc-800 bg-zinc-900 p-1.5 text-zinc-300 hover:border-amber-500/50 hover:text-amber-400"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Terminal Drawer */}
      {open && (
        <div className="md:hidden border-t border-zinc-800 bg-[#0C0C0F] px-4 py-3">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded border border-transparent px-3 py-2 font-mono-code text-xs text-zinc-300 hover:border-amber-500/30 hover:bg-amber-500/10 hover:text-amber-300"
              >
                <span className="text-amber-500/70 mr-2">[{link.num}]</span>
                {link.label}
              </a>
            ))}
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded border border-zinc-700 bg-zinc-900 px-3 py-2 font-mono-code text-xs text-zinc-200"
            >
              <FileText className="h-3.5 w-3.5 text-amber-400" />
              DOWNLOAD RESUME.PDF
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
