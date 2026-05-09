const CASES = [
  { title: "Marketplaces", body: "Onboard buyers and sellers with the same trust bar. Block fraud, surface reputation, settle disputes faster.", items: ["Two-sided trust scoring", "Cross-platform reputation", "Dispute reduction"] },
  { title: "Fintech", body: "From challenger banks to crypto exchanges — KYC, AML and ongoing monitoring in one decision API.", items: ["KYC + AML built-in", "Sanctions adjudication", "Transaction monitoring hooks"] },
  { title: "Gig & sharing", body: "Drivers, deliverers, hosts. Verify in minutes, re-verify on schedule, keep both sides safe.", items: ["Worker onboarding flow", "Background check fan-out", "Reverification cadence"] },
  { title: "B2B SaaS", body: "Verify business identity, beneficial ownership, and signing authority — for regulated and self-serve plans alike.", items: ["Business KYB", "UBO discovery", "Multi-signer flows"] },
];

export default function UseCases() {
  return (
    <section id="use" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-[12px] font-medium uppercase tracking-[0.2em] text-accent">Where it fits</p>
          <h2 className="text-[34px] font-semibold leading-[1.12] tracking-tight sm:text-[44px]">Built for every place trust matters.</h2>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {CASES.map((c) => (
            <article key={c.title} className="group relative overflow-hidden rounded-2xl border border-border bg-bg-soft p-8 transition-all hover:border-accent/40">
              <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-brand/0 via-brand/60 to-accent/0 opacity-0 transition-opacity group-hover:opacity-100" />
              <h3 className="text-[22px] font-semibold tracking-tight">{c.title}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-ink-muted">{c.body}</p>
              <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                {c.items.map((it) => (
                  <li key={it} className="flex items-start gap-2 text-[13.5px] text-ink-muted">
                    <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-accent" />{it}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
