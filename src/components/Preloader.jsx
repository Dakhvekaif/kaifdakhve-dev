import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

export default function Preloader({ onDone }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onDone, 180);
          return 100;
        }
        return Math.min(100, prev + Math.floor(Math.random() * 18) + 12);
      });
    }, 65);

    return () => clearInterval(interval);
  }, [onDone]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#09090B] px-6">
      <div className="w-full max-w-xs space-y-4">
        <div className="flex items-center justify-between font-mono-code text-xs text-zinc-400">
          <span className="text-amber-400 font-semibold">{PROFILE.firstName}</span>
          <span>/ portfolio.v1</span>
        </div>

        <div className="font-pixel text-5xl text-amber-400 tracking-wider pixel-glow">
          {String(progress).padStart(2, '0')}
          <span className="text-2xl text-amber-500/80">%</span>
        </div>

        <div className="h-1.5 w-full overflow-hidden border border-amber-500/30 bg-zinc-900">
          <div
            className="h-full bg-amber-400 transition-all duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="font-mono-code text-[11px] text-zinc-500">
          booting: api_layer -&gt; production_systems
        </p>
      </div>
    </div>
  );
}
