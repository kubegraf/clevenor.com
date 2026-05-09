interface Step { name: string; sub: string; ms: number; status: "pass" | "score" | "clear" | "low"; offset: number }

const TRACE: Step[] = [
  { name: "ingest", sub: "request received", ms: 0, status: "pass", offset: 0 },
  { name: "auth", sub: "API key + scopes", ms: 4, status: "pass", offset: 0 },
  { name: "identity.match", sub: "subject lookup · 0.96", ms: 28, status: "pass", offset: 4 },
  { name: "document.ocr", sub: "DL · UK · pass", ms: 62, status: "pass", offset: 28 },
  { name: "sanctions.scan", sub: "12 lists · clear", ms: 14, status: "clear", offset: 62 },
  { name: "reputation.graph", sub: "score 87 · 24mo", ms: 18, status: "score", offset: 76 },
  { name: "fraud.signals", sub: "device · velocity · low", ms: 11, status: "low", offset: 94 },
  { name: "decision.combine", sub: "rules + ml · weighted", ms: 9, status: "pass", offset: 105 },
  { name: "audit.write", sub: "tamper-evident log", ms: 5, status: "pass", offset: 114 },
  { name: "respond", sub: "184ms · receipt issued", ms: 65, status: "pass", offset: 119 },
];

const STATUS_COLOR: Record<Step["status"], string> = {
  pass: "bg-emerald", score: "bg-amber", clear: "bg-cyan-2", low: "bg-azure-2",
};

const TOTAL = 184;

export default function DecisionTrace() {
  return (
    <section id="trace" className="relative">
      <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-azure-2">// 03 · decision trace</div>
      <h2 className="mt-3 text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[44px]">
        Every decision, on the record.
      </h2>
      <p className="mt-4 max-w-prose text-[15.5px] leading-relaxed text-ink-muted">
        184ms is fast. But fast doesn't matter if you can't show your work. Every Clevenor decision ships with a step-by-step waterfall — auditable, replayable, exportable to PDF.
      </p>

      <div className="mt-10 overflow-hidden rounded-xl border border-rule-strong bg-bg-2">
        <div className="flex items-center justify-between border-b border-rule px-5 py-3 font-mono text-[11.5px] text-ink-muted">
          <span>trace · trc_2a91f4</span>
          <span className="flex items-center gap-3">
            <span className="text-ink">total · {TOTAL}ms</span>
            <span className="rounded-sm bg-emerald/15 px-2 py-0.5 font-semibold text-emerald">verified</span>
          </span>
        </div>

        <div className="docgrid divide-y divide-rule">
          {TRACE.map((s, i) => {
            const left = (s.offset / TOTAL) * 100;
            const width = Math.max((s.ms / TOTAL) * 100, 2);
            return (
              <div key={s.name} className="grid grid-cols-[200px_1fr_80px] items-center gap-4 px-5 py-3.5">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[10.5px] tracking-[0.18em] text-ink-dim">{String(i + 1).padStart(2, "0")}</span>
                  <div className="min-w-0">
                    <div className="font-mono text-[13px] text-ink">{s.name}</div>
                    <div className="text-[12px] text-ink-muted">{s.sub}</div>
                  </div>
                </div>
                <div className="relative h-5">
                  <div className="absolute inset-y-0 w-full rounded-sm bg-bg-3" />
                  <div
                    className={`absolute inset-y-0 rounded-sm pip-fill ${STATUS_COLOR[s.status]}`}
                    style={{ left: `${left}%`, width: `${width}%`, animationDelay: `${i * 80}ms` }}
                  />
                </div>
                <div className="text-right font-mono text-[12px] text-ink">{s.ms}ms</div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-rule bg-bg-3 px-5 py-3 font-mono text-[11px] text-ink-muted">
          <div className="flex flex-wrap gap-4">
            <Legend dot="bg-emerald" label="pass" />
            <Legend dot="bg-amber" label="score" />
            <Legend dot="bg-cyan-2" label="clear" />
            <Legend dot="bg-azure-2" label="signal" />
          </div>
          <span className="text-ink-dim">export · pdf · json · webhook</span>
        </div>
      </div>
    </section>
  );
}

function Legend({ dot, label }: { dot: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 uppercase tracking-[0.16em]">
      <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
      {label}
    </span>
  );
}
