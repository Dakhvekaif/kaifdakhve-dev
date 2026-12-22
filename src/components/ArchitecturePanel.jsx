import { useState } from 'react';
import { Cpu, Layers, Terminal as TerminalIcon } from 'lucide-react';
import { PROFILE, SKILL_GROUPS } from '../data/portfolioData';

const LAYERS = [
  {
    id: 'frontend',
    code: 'L1 // CLIENT LAYER',
    nodes: ['React', 'Vite', 'Redux', 'Tailwind', 'Bootstrap', 'HTML5/CSS'],
  },
  {
    id: 'backend',
    code: 'L2 // API & LOGIC LAYER',
    nodes: ['Python 3.11', 'Django', 'DRF', 'JWT/OAuth', 'RBAC', 'Node.js'],
  },
  {
    id: 'database',
    code: 'L3 // DATA LAYER',
    nodes: ['MySQL', 'PostgreSQL', 'Double-Entry Ledger', 'Cloudinary'],
  },
  {
    id: 'devops',
    code: 'L4 // INFRA & QA LAYER',
    nodes: ['Docker', 'GitHub Actions', 'Locust', 'Postman', 'cPanel / Vercel'],
  },
];

const COMMANDS = {
  help: [
    'Available commands:',
    '  whoami         -> Engineer profile & location',
    '  stack --core   -> Primary production tech stack',
    '  perf           -> Load testing & QA benchmarks',
    '  projects       -> Shipped production systems',
    '  clear          -> Clear terminal output',
  ],
  whoami: [
    `${PROFILE.fullName} — ${PROFILE.role}`,
    `Location: ${PROFILE.location}`,
    'Focus: Scalable Django/DRF APIs, ERP accounting systems & React SPAs.',
  ],
  'stack --core': [
    '[BACKEND]  Python 3.11, Django, DRF, Node.js, JWT, RBAC',
    '[DATA]     MySQL, PostgreSQL, Cloudinary',
    '[FRONTEND] React, Vite, Redux, Tailwind CSS, Bootstrap, HTML5/CSS',
    '[QA/OPS]   Postman, Locust, Docker, GitHub Actions, cPanel, Vercel',
  ],
  perf: [
    'Target: Swiss Aromas /api/products',
    'Before: ~6000ms under concurrent load',
    'After:  <1000ms (83%+ latency reduction via ORM & query tuning)',
    'Tools:  Locust load tests + Postman API verification suites',
  ],
  projects: [
    '1. Swiss Aromas E-Commerce API   [30+ DRF endpoints, Razorpay, CI/CD]',
    '2. Housing Society ERP Engine    [Double-entry accounting, RBAC]',
    '3. Mallika Hospital Platform     [High-traffic Django + React + SEO]',
    '4. AflaakEdu Web App             [React/Vite + Vercel + Enquiries]',
    '5. Husnoor Infotech              [Company web platform & DNS/SSL]',
  ],
};

export default function ArchitecturePanel({ activeGroup, onSelectGroup }) {
  const [tab, setTab] = useState('blueprint');
  const [history, setHistory] = useState([
    { type: 'system', text: 'KAIF.SYS v1.0 — type "help" or click a quick command below.' },
  ]);
  const [input, setInput] = useState('');

  const runCommand = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === 'clear') {
      setHistory([{ type: 'system', text: 'Terminal cleared. Type "help" for commands.' }]);
      setInput('');
      return;
    }

    const response = COMMANDS[cmd] || [
      `Command not found: "${cmd}". Try: whoami, stack --core, perf, projects, help`,
    ];

    setHistory((prev) => [
      ...prev,
      { type: 'cmd', text: `kaif@prod:~$ ${cmd}` },
      ...response.map((line) => ({ type: 'out', text: line })),
    ]);
    setInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCommand(input);
  };

  return (
    <div className="rounded-lg border border-zinc-800 bg-[#0D0D11] overflow-hidden shadow-lg">
      {/* Window Header + Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 bg-zinc-950 px-3.5 py-2.5">
        <div className="flex items-center gap-2 font-mono-code text-[11px] text-amber-400">
          <Cpu className="h-3.5 w-3.5" />
          <span>SYSTEM_STACK.SYS</span>
        </div>

        <div className="flex items-center gap-1 rounded border border-zinc-800 bg-zinc-900 p-0.5 font-mono-code text-[11px]">
          <button
            type="button"
            onClick={() => setTab('blueprint')}
            className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 transition-colors ${
              tab === 'blueprint'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Layers className="h-3 w-3" />
            BLUEPRINT
          </button>
          <button
            type="button"
            onClick={() => setTab('terminal')}
            className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 transition-colors ${
              tab === 'terminal'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <TerminalIcon className="h-3 w-3" />
            TERMINAL
          </button>
        </div>
      </div>

      {/* Tab 1: Architecture Blueprint */}
      {tab === 'blueprint' ? (
        <div className="p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between font-mono-code text-[11px] text-zinc-500">
            <span>CLICK ANY LAYER TO INSPECT</span>
            <span className="text-emerald-400">● REQUEST FLOW ACTIVE</span>
          </div>

          <div className="space-y-2.5">
            {LAYERS.map((layer, idx) => {
              const isActive = activeGroup === layer.id;
              return (
                <div key={layer.id}>
                  <button
                    type="button"
                    onClick={() => onSelectGroup(layer.id)}
                    className={`w-full text-left rounded-md border p-3.5 transition-all ${
                      isActive
                        ? 'border-amber-400/70 bg-amber-500/10 shadow-[0_0_20px_rgba(245,158,11,0.1)]'
                        : 'border-zinc-800 bg-zinc-950/70 hover:border-zinc-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-mono-code text-[11px] font-semibold ${
                          isActive ? 'text-amber-300' : 'text-zinc-400'
                        }`}
                      >
                        {layer.code}
                      </span>
                      <span
                        className={`h-2 w-2 rounded-full ${
                          isActive ? 'bg-amber-400 animate-pulse' : 'bg-zinc-700'
                        }`}
                      />
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {layer.nodes.map((node) => (
                        <span
                          key={node}
                          className={`rounded px-2 py-0.5 font-mono-code text-[11px] border ${
                            isActive
                              ? 'border-amber-500/40 bg-zinc-950 text-amber-200'
                              : 'border-zinc-800 bg-zinc-900/80 text-zinc-400'
                          }`}
                        >
                          {node}
                        </span>
                      ))}
                    </div>
                  </button>

                  {idx < LAYERS.length - 1 && (
                    <div className="flex justify-center py-0.5">
                      <div className="h-3 w-px bg-gradient-to-b from-amber-500/70 to-amber-500/10 animate-signal" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="rounded border border-zinc-800/80 bg-zinc-950/70 px-3 py-2 font-mono-code text-[11px] text-zinc-400">
            <span className="text-amber-400">ACTIVE MODULE:</span>{' '}
            {SKILL_GROUPS.find((g) => g.id === activeGroup)?.title} —{' '}
            {SKILL_GROUPS.find((g) => g.id === activeGroup)?.subtitle}
          </div>
        </div>
      ) : (
        /* Tab 2: Live Interactive Terminal */
        <div className="p-4 flex flex-col h-[390px]">
          <div className="flex flex-wrap gap-1.5 pb-3 border-b border-zinc-800/80">
            {['whoami', 'stack --core', 'perf', 'projects', 'clear'].map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => runCommand(cmd)}
                className="rounded border border-zinc-800 bg-zinc-900 px-2 py-1 font-mono-code text-[11px] text-amber-300 hover:border-amber-500/50 hover:bg-amber-500/10 transition-colors"
              >
                $ {cmd}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto py-3 space-y-1.5 font-mono-code text-xs">
            {history.map((entry, i) => (
              <div
                key={i}
                className={
                  entry.type === 'cmd'
                    ? 'text-amber-400 font-semibold pt-1'
                    : entry.type === 'system'
                    ? 'text-zinc-500'
                    : 'text-zinc-300 pl-2'
                }
              >
                {entry.text}
              </div>
            ))}
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-zinc-800 pt-2.5 font-mono-code text-xs"
          >
            <span className="text-amber-400">kaif@prod:~$</span>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="type 'help'..."
              className="flex-1 bg-transparent text-zinc-100 placeholder:text-zinc-600 focus:outline-none"
            />
          </form>
        </div>
      )}
    </div>
  );
}
