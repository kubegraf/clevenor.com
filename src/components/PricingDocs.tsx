interface Tier { name: string; price: string; sub: string; lines: { k: string; v: string }[]; cta: string; star?: boolean }

const TIERS: Tier[] = [
  { name: "Starter", price: "$0", sub: "1k decisions/mo · sandbox + prod", lines: [
    { k: "decisions/mo", v: "1,000" },
    { k: "decision types", v: "identity · sanctions" },
    { k: "data residency", v: "us-east" },
    { k: "support", v: "community" },
  ], cta: "Start free" },
  { name: "Growth", price: "$499", sub: "/ month · 25k decisions · all checks", lines: [
    { k: "decisions/mo", v: "25,000" },
    { k: "decision types", v: "all" },
    { k: "data residency", v: "eu · us · sg" },
    { k: "support", v: "email · 1 business day" },
  ], cta: "Start trial", star: true },
  { name: "Enterprise", price: "Custom", sub: "unlimited · custom region · audit-ready", lines: [
    { k: "decisions/mo", v: "unlimited" },
    { k: "decision types", v: "all + custom" },
    { k: "data residency", v: "any region · on-prem" },
    { k: "support", v: "24/7 · solution architect" },
  ], cta: "Talk to sales" },
];

export default function PricingDocs() {
  return (
    <section id="pricing" className="relative">
      <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-azure-2">// 06 · pricing</div>
      <h2 className="mt-3 text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[44px]">
        Pay for decisions, not vendors.
      </h2>
      <p className="mt-4 max-w-prose text-[15.5px] leading-relaxed text-ink-muted">
        No per-feature pricing. No per-region tax. Volume discounts kick in automatically. Annual contracts get a 20% discount.
      </p>

      <div className="mt-10 grid gap-3 lg:grid-cols-3">
        {TIERS.map((t) => (
          <article key={t.name} className={`relative overflow-hidden rounded-xl border p-7 ${t.star ? "border-azure bg-bg-2 shadow-[0_0_60px_-20px_rgba(37,99,235,0.45)]" : "border-rule-strong bg-bg-2"}`}>
            {t.star && (<span className="absolute right-5 top-5 rounded-sm bg-azure/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-azure-2">Most picked</span>)}
            <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-dim">{t.name}</div>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="text-[40px] font-semibold tracking-[-0.02em]">{t.price}</span>
              {t.name === "Growth" && <span className="text-[13px] text-ink-muted">/ month</span>}
            </div>
            <p className="mt-2 text-[13px] text-ink-muted">{t.sub}</p>

            <dl className="mt-5 divide-y divide-rule">
              {t.lines.map((l) => (
                <div key={l.k} className="grid grid-cols-2 py-2.5 font-mono text-[12px]">
                  <dt className="text-ink-dim">{l.k}</dt>
                  <dd className="text-right text-ink">{l.v}</dd>
                </div>
              ))}
            </dl>

            <a href="#cta" className={`mt-6 inline-flex w-full items-center justify-center gap-1.5 rounded-md py-2.5 text-[13px] font-semibold ${t.star ? "bg-azure text-white hover:bg-azure-2" : "border border-rule-stronger bg-bg-3 hover:bg-bg-4"}`}>
              {t.cta} →
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
