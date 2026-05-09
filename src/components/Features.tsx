type Icon = "id" | "graph" | "shield" | "doc" | "fraud" | "code";

const FEATURES: { icon: Icon; title: string; body: string }[] = [
  { icon: "id", title: "Identity verification", body: "Document, selfie, and liveness in one flow. 180+ document types across 200+ countries. 200ms p99." },
  { icon: "graph", title: "Reputation graph", body: "Cross-platform reputation scoring with privacy-preserving links. See past behavior without seeing past data." },
  { icon: "shield", title: "Sanctions & PEP", body: "OFAC, UN, EU, UKHM and 12 other lists, refreshed continuously. Match adjudication, no false-positive triage." },
  { icon: "doc", title: "Document checks", body: "Bank statements, utility bills, business filings — extracted, validated, and signed. Real or not, in seconds." },
  { icon: "fraud", title: "Fraud signals", body: "Device fingerprint, velocity, IP reputation, behavioral biometrics. One score, full trace, programmable rules." },
  { icon: "code", title: "SDK & API", body: "Drop-in JS, iOS, Android, Flutter SDKs. REST + webhook APIs. Wire trust into your platform in a day." },
];

export default function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-1/3 h-72 w-72 rounded-full bg-brand/10 blur-3xl" />
      </div>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-[12px] font-medium uppercase tracking-[0.2em] text-brand-bright">Capabilities</p>
          <h2 className="text-[34px] font-semibold leading-[1.12] tracking-tight sm:text-[44px]">Everything you need to trust your users.</h2>
          <p className="mx-auto mt-5 max-w-xl text-[16px] leading-relaxed text-ink-muted">One platform, six surfaces — built for compliance, scaled for growth.</p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <article key={f.title} className="group relative overflow-hidden rounded-2xl border border-border bg-bg-soft p-7 transition-all hover:border-brand/40 hover:bg-bg-elev">
              <div className="absolute inset-0 -z-10 opacity-0 transition-opacity group-hover:opacity-100">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-soft via-transparent to-transparent" />
              </div>
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-brand-bright ring-1 ring-inset ring-brand/30">
                <FeatureIcon name={f.icon} />
              </div>
              <h3 className="mt-5 text-[18px] font-semibold tracking-tight">{f.title}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-ink-muted">{f.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureIcon({ name }: { name: Icon }) {
  const props = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (name) {
    case "id":
      return (<svg {...props}><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="9" cy="11" r="2.5" /><path d="M14 10h4M14 14h4M5 16c1-2 4-2 5 0" /></svg>);
    case "graph":
      return (<svg {...props}><circle cx="6" cy="6" r="2.5" /><circle cx="18" cy="6" r="2.5" /><circle cx="12" cy="14" r="2.5" /><circle cx="6" cy="20" r="2" /><circle cx="18" cy="20" r="2" /><path d="M7.5 7.5L11 12.5M16.5 7.5L13 12.5M7.5 18.5L11 16M16.5 18.5L13 16" /></svg>);
    case "shield":
      return (<svg {...props}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M9 12l2 2 4-4" /></svg>);
    case "doc":
      return (<svg {...props}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M9 13h6M9 17h6M9 9h2" /></svg>);
    case "fraud":
      return (<svg {...props}><path d="M12 2L4 5v7c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V5z" /><path d="M9 11l2 2 4-4" /></svg>);
    case "code":
      return (<svg {...props}><path d="M16 18l6-6-6-6M8 6l-6 6 6 6M14.5 4l-5 16" /></svg>);
  }
}
