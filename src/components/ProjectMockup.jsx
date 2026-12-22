export default function ProjectMockup({ project }) {
  if (project.previewImage) {
    return (
      <img
        src={project.previewImage}
        alt={project.title}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
    );
  }

  switch (project.mockupType) {
    case 'ecommerce':
      return (
        <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#16130E] via-[#0F0F12] to-[#09090B] p-4 font-mono-code">
          <div className="flex items-center justify-between text-[10px] text-zinc-500">
            <span className="text-amber-400">POST /api/orders/checkout/</span>
            <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-emerald-400">
              200 OK • 420ms
            </span>
          </div>
          <div className="my-2 rounded border border-zinc-800 bg-zinc-950/90 p-2.5 text-[10px] leading-relaxed text-zinc-300">
            <div>&#123;</div>
            <div className="pl-3 text-amber-300">&quot;origin&quot;: &quot;india | swiss&quot;,</div>
            <div className="pl-3 text-zinc-300">&quot;gst_18&quot;: 539.82,</div>
            <div className="pl-3 text-emerald-400">&quot;razorpay&quot;: &quot;verified&quot;</div>
            <div>&#125;</div>
          </div>
          <div className="flex items-center gap-2 text-[10px] text-zinc-500">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            <span>30+ Endpoints • Locust &lt;1s • Postman QA</span>
          </div>
        </div>
      );

    case 'erp':
      return (
        <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#131218] via-[#0E0E12] to-[#09090B] p-4 font-mono-code">
          <div className="flex items-center justify-between text-[10px]">
            <span className="text-amber-400">LEDGER // DOUBLE-ENTRY</span>
            <span className="text-zinc-500">MULTI-TENANT</span>
          </div>
          <div className="space-y-1.5 my-2">
            {[
              ['Maintenance A/C', 'DR ₹48,500', 'text-amber-300'],
              ['Bank / Contra', 'CR ₹48,500', 'text-emerald-400'],
              ['Arrears Carry-Fwd', 'SYNCED', 'text-zinc-400'],
            ].map(([acc, val, cls]) => (
              <div
                key={acc}
                className="flex items-center justify-between rounded border border-zinc-800/90 bg-zinc-950/90 px-2.5 py-1.5 text-[10px]"
              >
                <span className="text-zinc-300">{acc}</span>
                <span className={cls}>{val}</span>
              </div>
            ))}
          </div>
          <div className="text-[10px] text-zinc-500">RBAC • KYC • CSV/Excel Import</div>
        </div>
      );

    case 'hospital':
      return (
        <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#0F1518] via-[#0E1013] to-[#09090B] p-4 font-mono-code">
          <div className="flex items-center justify-between text-[10px]">
            <span className="text-amber-400">mallikahospital.co.in</span>
            <span className="text-emerald-400">● LIVE TRAFFIC</span>
          </div>
          <div className="grid grid-cols-2 gap-2 my-2">
            <div className="rounded border border-zinc-800 bg-zinc-950/90 p-2">
              <div className="text-[9px] text-zinc-500">DIRECTORY</div>
              <div className="mt-1 text-xs font-semibold text-zinc-200">Doctors &amp; Depts</div>
              <div className="mt-1 text-[9px] text-amber-400">SEO Slugs + XML</div>
            </div>
            <div className="rounded border border-zinc-800 bg-zinc-950/90 p-2">
              <div className="text-[9px] text-zinc-500">BOOKINGS</div>
              <div className="mt-1 text-xs font-semibold text-zinc-200">Appointments</div>
              <div className="mt-1 text-[9px] text-emerald-400">AI Chatbot Active</div>
            </div>
          </div>
          <div className="text-[10px] text-zinc-500">Django + React/Vite + MySQL</div>
        </div>
      );

    case 'edtech':
      return (
        <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#16140F] via-[#0F0F12] to-[#09090B] p-4 font-mono-code">
          <div className="flex items-center justify-between text-[10px]">
            <span className="text-amber-400">aflaakedu.co.in</span>
            <span className="text-zinc-500">VERCEL EDGE</span>
          </div>
          <div className="rounded border border-zinc-800 bg-zinc-950/90 p-3 my-2 space-y-1.5">
            <div className="text-xs font-semibold text-zinc-100">Student Enquiry &amp; Faculty Hub</div>
            <div className="flex gap-2 pt-1">
              <span className="rounded bg-amber-500/15 px-2 py-0.5 text-[9px] text-amber-300 border border-amber-500/30">
                Enquiry Flow
              </span>
              <span className="rounded bg-zinc-900 px-2 py-0.5 text-[9px] text-zinc-400 border border-zinc-800">
                Teacher Onboarding
              </span>
            </div>
          </div>
          <div className="text-[10px] text-zinc-500">React • Vite • Custom DNS • SEO</div>
        </div>
      );

    default:
      return (
        <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#141416] via-[#0E0E10] to-[#09090B] p-4 font-mono-code">
          <div className="flex items-center justify-between text-[10px]">
            <span className="text-amber-400">husnoorinfotech.in</span>
            <span className="text-emerald-400">SSL VERIFIED</span>
          </div>
          <div className="rounded border border-zinc-800 bg-zinc-950/90 p-3 my-2">
            <div className="text-xs font-semibold text-zinc-100">Digital Engineering &amp; Web Systems</div>
            <div className="mt-1.5 text-[10px] text-zinc-400">
              Client Delivery • Cloud Hosting • Full-Stack Products
            </div>
          </div>
          <div className="text-[10px] text-zinc-500">Production Corporate Web Platform</div>
        </div>
      );
  }
}
