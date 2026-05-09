const COLS = [
  { t: "Reference", l: ["/decide", "/identity", "/sanctions", "/reputation", "Webhooks", "Errors"] },
  { t: "Guides", l: ["Onboarding", "Disputes", "KYB", "Reverification", "Rules"] },
  { t: "SDKs", l: ["Node", "Python", "Go", "Ruby", "Swift", "Kotlin"] },
  { t: "Compliance", l: ["Trust center", "DPA", "Subprocessors", "Pen tests", "Bug bounty"] },
];

export default function StatusFooter() {
  return (
    <section id="cta" className="relative">
      <div className="rounded-xl border border-rule-strong bg-bg-2">
        <div className="grid gap-10 px-7 py-9 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div>
            <h3 className="text-[24px] font-semibold tracking-tight">Ready to wire trust in?</h3>
            <p className="mt-2 text-[14px] text-ink-muted">
              Get sandbox keys + a 30-day production trial. No credit card. No sales call required.
            </p>
            <form className="mt-5 flex flex-col gap-2 sm:flex-row">
              <input type="email" required placeholder="you@company.com" className="flex-1 rounded-md border border-rule-stronger bg-bg-3 px-4 py-2.5 text-[13.5px] text-ink placeholder:text-ink-dim outline-none focus:border-azure" />
              <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-md bg-azure px-4 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_0_22px_rgba(37,99,235,0.35)] hover:bg-azure-2">
                Get keys →
              </button>
            </form>
          </div>
          {COLS.map((c) => (
            <div key={c.t}>
              <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-dim">{c.t}</div>
              <ul className="mt-3 space-y-2">
                {c.l.map((x) => <li key={x}><a href="#" className="font-mono text-[12.5px] text-ink-muted hover:text-ink">{x}</a></li>)}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-rule px-7 py-4 font-mono text-[11px] text-ink-dim">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald blip" />
            <span className="text-emerald">All systems operational</span>
            <span>· 184ms p99 · uptime 99.997% · SOC 2 Type II</span>
          </div>
          <span>© {new Date().getFullYear()} Clevenor — London · NYC · Singapore</span>
        </div>
      </div>
    </section>
  );
}
