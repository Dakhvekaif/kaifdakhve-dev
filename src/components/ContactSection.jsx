import { useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [feedback, setFeedback] = useState('');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

    if (!accessKey || accessKey === 'your_web3forms_access_key_here') {
      setStatus('error');
      setFeedback(
        'Missing VITE_WEB3FORMS_ACCESS_KEY in .env — grab a free key at web3forms.com and restart Vite.'
      );
      return;
    }

    setStatus('sending');
    setFeedback('');

    const formData = new FormData(e.target);
    formData.append('access_key', accessKey);
    formData.append('subject', `Portfolio Enquiry from ${formData.get('name')}`);
    formData.append('from_name', 'Kaif Portfolio Terminal');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();

      if (data.success) {
        setStatus('success');
        setFeedback('Transmission received. I will get back to you shortly.');
        e.target.reset();
      } else {
        setStatus('error');
        setFeedback(data.message || 'Submission failed. Please email me directly.');
      }
    } catch {
      setStatus('error');
      setFeedback('Network error. Please try again or use direct email.');
    }
  };

  return (
    <section id="contact" className="py-14 sm:py-18 bg-[#0A0A0D]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 font-mono-code text-xs text-amber-400">
            <span className="rounded bg-amber-500/15 px-1.5 py-0.5 border border-amber-500/30">
              [05]
            </span>
            <span>CONTACT</span>
          </div>
          <h2 className="mt-2 font-pixel text-2xl sm:text-3xl text-zinc-100">
            Let&apos;s build something solid
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 items-start">
          {/* Left: Direct Channels */}
          <div className="lg:col-span-5 space-y-4">
            <p className="text-sm leading-relaxed text-zinc-400">
              Looking for a Backend or Full-Stack Engineer who can own Django/DRF APIs, database design, and React frontends? Send a message or reach out directly.
            </p>

            {/* Copy Email Box */}
            <div className="flex items-center justify-between gap-2 rounded-lg border border-zinc-800 bg-zinc-950 p-3.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <Mail className="h-4 w-4 shrink-0 text-amber-400" />
                <span className="truncate font-mono-code text-xs text-zinc-200">
                  {PROFILE.email}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex shrink-0 items-center gap-1 rounded border border-zinc-700 bg-zinc-900 px-2.5 py-1 font-mono-code text-[11px] text-zinc-300 hover:border-amber-500/50 hover:text-amber-300 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-400" />
                    COPIED
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    COPY
                  </>
                )}
              </button>
            </div>

            {/* Social / Resume Links */}
            <div className="grid grid-cols-3 gap-2.5">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="flex flex-col items-center justify-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-950 p-3 font-mono-code text-[11px] text-zinc-300 hover:border-amber-500/50 hover:text-amber-300 transition-colors"
              >
                <Github className="h-4 w-4" />
                GITHUB
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex flex-col items-center justify-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-950 p-3 font-mono-code text-[11px] text-zinc-300 hover:border-amber-500/50 hover:text-amber-300 transition-colors"
              >
                <Linkedin className="h-4 w-4" />
                LINKEDIN
              </a>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="flex flex-col items-center justify-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-950 p-3 font-mono-code text-[11px] text-zinc-300 hover:border-amber-500/50 hover:text-amber-300 transition-colors"
              >
                <FileText className="h-4 w-4 text-amber-400" />
                RESUME
              </a>
            </div>
          </div>

          {/* Right: Serverless Web3Forms Terminal Form */}
          <div className="lg:col-span-7 rounded-lg border border-zinc-800 bg-[#0F0F13] overflow-hidden">
            <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-950 px-4 py-2.5 font-mono-code text-[11px]">
              <span className="text-amber-400">ENQUIRY_DISPATCH.SH</span>
              <span className="text-zinc-500">SERVERLESS • WEB3FORMS</span>
            </div>

            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              {/* Honeypot spam check (hidden from humans) */}
              <input
                type="checkbox"
                name="botcheck"
                className="hidden"
                style={{ display: 'none' }}
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-mono-code text-[11px] text-zinc-400 mb-1.5">
                    NAME *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your name"
                    className="w-full rounded border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-amber-500/70 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-mono-code text-[11px] text-zinc-400 mb-1.5">
                    EMAIL *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="you@company.com"
                    className="w-full rounded border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-amber-500/70 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono-code text-[11px] text-zinc-400 mb-1.5">
                  MESSAGE *
                </label>
                <textarea
                  name="message"
                  rows={4}
                  required
                  placeholder="Tell me about the role, system, or project..."
                  className="w-full rounded border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-amber-500/70 focus:outline-none resize-none"
                />
              </div>

              {status === 'success' && (
                <div className="flex items-center gap-2 rounded border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 font-mono-code text-xs text-emerald-300">
                  <Check className="h-4 w-4 shrink-0" />
                  <span>{feedback}</span>
                </div>
              )}

              {status === 'error' && (
                <div className="flex items-start gap-2 rounded border border-red-500/40 bg-red-500/10 px-3 py-2 font-mono-code text-xs text-red-300">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>{feedback}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="inline-flex items-center gap-2 rounded border border-amber-400 bg-amber-400 px-5 py-2.5 font-mono-code text-xs font-bold text-zinc-950 hover:bg-amber-300 disabled:opacity-60 transition-colors cursor-pointer"
              >
                {status === 'sending' ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    DISPATCHING...
                  </>
                ) : (
                  <>
                    <Send className="h-3.5 w-3.5" />
                    SEND MESSAGE
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
