export default function EndpointHero() {
  return (
    <section id="endpoint" className="relative">
      <div className="mb-6 inline-flex items-center gap-2 rounded-md border border-rule bg-bg-2 px-3 py-1 font-mono text-[11px] text-ink-muted">
        <span className="rounded-sm bg-emerald/15 px-1.5 py-0.5 font-semibold text-emerald">v1.6 stable</span>
        <span>· last touched 2026-05-08</span>
      </div>

      <h1 className="text-[44px] font-semibold leading-[1.04] tracking-[-0.025em] sm:text-[64px] lg:text-[76px]">
        Trust as an API.
        <span className="block text-ink-muted">One call. Audit-grade in 200ms.</span>
      </h1>
      <p className="mt-6 max-w-2xl text-[16px] leading-relaxed text-ink-muted">
        Clevenor is the identity, reputation, and verification layer for marketplaces, fintech, and SaaS. Six SDKs. One decision endpoint. The receipt is the answer.
      </p>

      {/* endpoint card */}
      <div className="mt-10 overflow-hidden rounded-xl border border-rule-strong bg-bg-2">
        <div className="flex items-center gap-3 border-b border-rule px-5 py-3">
          <span className="rounded-sm bg-emerald/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald">POST</span>
          <span className="font-mono text-[14px] text-ink">https://api.clevenor.io/v1/<span className="text-azure-2">decide</span></span>
          <span className="ml-auto rounded-sm bg-bg-3 px-2 py-0.5 font-mono text-[10.5px] text-ink-muted">cURL</span>
        </div>
        <pre className="overflow-x-auto px-5 py-5 font-mono text-[13px] leading-relaxed">
          <span className="text-ink-dim">$</span> <span className="text-ink">curl https://api.clevenor.io/v1/decide \</span>{"\n"}
          {"  "}<span className="text-ink">-H </span><span className="text-amber">"Authorization: Bearer $CLEVENOR_KEY"</span>{" "}<span className="text-ink">\</span>{"\n"}
          {"  "}<span className="text-ink">-d </span><span className="text-amber">{`'{ "subject": "user_8412", "purpose": "onboarding" }'`}</span>
        </pre>

        <div className="flex items-center gap-2 border-t border-rule bg-bg-3 px-5 py-2.5">
          <span className="rounded-sm bg-azure/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-azure-2">200 OK</span>
          <span className="font-mono text-[11.5px] text-ink-dim">· 184ms · region: eu-west · cached: false</span>
          <span className="ml-auto inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald" />verified
          </span>
        </div>

        <pre className="overflow-x-auto px-5 py-5 font-mono text-[13px] leading-relaxed">
          <span className="text-ink-dim">{`{`}</span>{"\n"}
          {"  "}<span className="text-azure-2">"verdict"</span>: <span className="text-emerald">"verified"</span>,{"\n"}
          {"  "}<span className="text-azure-2">"score"</span>: <span className="text-amber">0.96</span>,{"\n"}
          {"  "}<span className="text-azure-2">"checks"</span>: <span className="text-ink-dim">{`{`}</span>{"\n"}
          {"    "}<span className="text-azure-2">"identity"</span>: <span className="text-emerald">"pass"</span>,{"\n"}
          {"    "}<span className="text-azure-2">"document"</span>: <span className="text-emerald">"pass"</span>,{"\n"}
          {"    "}<span className="text-azure-2">"sanctions"</span>: <span className="text-emerald">"clear"</span>,{"\n"}
          {"    "}<span className="text-azure-2">"reputation"</span>: <span className="text-amber">"score: 87"</span>,{"\n"}
          {"    "}<span className="text-azure-2">"fraud_signals"</span>: <span className="text-emerald">"low"</span>{"\n"}
          {"  "}<span className="text-ink-dim">{`}`}</span>,{"\n"}
          {"  "}<span className="text-azure-2">"trace_id"</span>: <span className="text-amber">"trc_2a91f4"</span>{"\n"}
          <span className="text-ink-dim">{`}`}</span>
        </pre>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <a href="#cta" className="inline-flex items-center gap-2 rounded-md bg-azure px-5 py-2.5 text-[14px] font-semibold text-white shadow-[0_0_30px_rgba(37,99,235,0.40)] hover:bg-azure-2">
          Get sandbox keys →
        </a>
        <a href="#trace" className="inline-flex items-center gap-2 rounded-md border border-rule-stronger bg-bg-3 px-5 py-2.5 text-[14px] font-medium hover:bg-bg-4">
          See the trace
        </a>
      </div>
    </section>
  );
}
