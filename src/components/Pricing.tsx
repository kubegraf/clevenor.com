const PLANS = [
  { tier: "Starter", price: "$0", period: "1k checks/mo", blurb: "Sandbox + production from day one. No card.", features: ["1,000 checks / month", "Identity + sanctions", "Sandbox environment", "Community support"], cta: "Start free", highlighted: false },
  { tier: "Growth", price: "$499", period: "per month", blurb: "For teams shipping trust to production.", features: ["25,000 checks / month", "All capabilities", "Reviewer console", "Webhooks & SDKs", "SSO + audit logs", "Email support"], cta: "Start trial", highlighted: true },
  { tier: "Enterprise", price: "Custom", period: "let's talk", blurb: "Air-gapped deployments, custom SLAs.", features: ["Unlimited volume", "Dedicated infra", "On-prem & VPC", "Custom contracts & DPAs", "Solution architect", "24/7 support"], cta: "Talk to sales", highlighted: false },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-[12px] font-medium uppercase tracking-[0.2em] text-brand-bright">Pricing</p>
          <h2 className="text-[34px] font-semibold leading-[1.12] tracking-tight sm:text-[44px]">Pay for decisions, not for vendors.</h2>
          <p className="mx-auto mt-5 max-w-xl text-[16px] leading-relaxed text-ink-muted">Volume discounts kick in automatically. No per-feature pricing, no per-region tax.</p>
        </div>
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {PLANS.map((p) => (
            <article key={p.tier} className={`relative overflow-hidden rounded-2xl border p-7 ${p.highlighted ? "border-brand bg-gradient-to-br from-brand-soft via-bg-soft to-bg-soft shadow-2xl shadow-brand/15" : "border-border bg-bg-soft"}`}>
              {p.highlighted && (<span className="absolute right-5 top-5 rounded-full border border-brand/40 bg-brand-soft px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-brand-bright">Most chosen</span>)}
              <div className="text-[14px] font-semibold uppercase tracking-[0.16em] text-ink-dim">{p.tier}</div>
              <div className="mt-3 flex items-baseline gap-1.5">
                <span className="text-[42px] font-semibold tracking-tight">{p.price}</span>
                <span className="text-[13px] text-ink-muted">{p.period}</span>
              </div>
              <p className="mt-2.5 text-[14.5px] text-ink-muted">{p.blurb}</p>
              <ul className="mt-6 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-[14px] text-ink">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="mt-0.5 flex-none text-brand-bright"><path d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#cta" className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-[14.5px] font-medium transition-transform hover:scale-[1.01] ${p.highlighted ? "bg-ink text-bg" : "border border-border-strong bg-surface text-ink"}`}>
                {p.cta}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </a>
            </article>
          ))}
        </div>
        <p className="mt-8 text-center text-[12.5px] text-ink-dim">Annual contracts get a 20% discount. Pricing in USD; EUR and GBP available.</p>
      </div>
    </section>
  );
}
