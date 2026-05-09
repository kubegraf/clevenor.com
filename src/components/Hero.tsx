export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden pt-32 pb-24 sm:pt-40 sm:pb-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -top-32 left-1/2 h-[640px] w-[640px] -translate-x-1/2 rounded-full bg-brand/20 blur-[140px] animate-drift" />
        <div className="absolute right-[-12%] top-1/3 h-[420px] w-[420px] rounded-full bg-accent/20 blur-[120px] animate-float-slow" />
        <div className="absolute inset-0 grain opacity-[0.04]" />
      </div>

      <div className="mx-auto max-w-7xl px-5 text-center sm:px-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-[12px] font-medium text-ink-muted backdrop-blur-md">
          <span className="relative grid h-2 w-2 place-items-center">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-bright opacity-60" />
            <span className="relative h-2 w-2 rounded-full bg-brand-bright" />
          </span>
          SOC 2 · ISO 27001 · early access
        </div>

        <h1 className="mx-auto mt-7 max-w-5xl text-balance text-[44px] font-semibold leading-[1.05] tracking-tight sm:text-[64px] md:text-[76px]">
          Trust, signed and verified —
          <br className="hidden sm:block" />
          for every platform you{" "}
          <span className="bg-gradient-to-r from-brand-bright via-brand to-accent bg-clip-text text-transparent">
            build.
          </span>
        </h1>

        <p className="mx-auto mt-7 max-w-2xl text-pretty text-[17px] leading-relaxed text-ink-muted sm:text-[19px]">
          Clevenor is the identity, reputation and verification layer for
          marketplaces, fintech, and SaaS. One API. Audit-grade decisions in
          200&nbsp;ms.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#cta"
            className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[15px] font-medium text-bg shadow-xl shadow-brand/20 transition-transform hover:scale-[1.02]"
          >
            Talk to us
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:translate-x-0.5">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a href="#how" className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-6 py-3.5 text-[15px] font-medium text-ink backdrop-blur-md transition-colors hover:border-brand/60 hover:bg-brand-soft">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M21 14l-5-5m0 0l-5 5m5-5v12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            View the API
          </a>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-[12.5px] text-ink-dim">
          <Trust label="SOC 2 Type II" />
          <Trust label="200ms global p99" />
          <Trust label="180+ document types" />
          <Trust label="Sanctions + PEP" />
        </div>
      </div>

      <div className="mx-auto mt-20 max-w-5xl px-5 sm:px-8">
        <div className="relative rounded-2xl border border-border-strong bg-bg-elev/70 p-2 backdrop-blur-xl shadow-2xl shadow-brand/10">
          <div className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-br from-brand/10 via-transparent to-accent/10 blur-xl" />
          <div className="rounded-xl border border-border bg-bg-soft p-6 sm:p-8">
            <div className="flex items-center gap-2 pb-5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
              <span className="ml-3 font-mono text-[11px] text-ink-dim">clevenor · console</span>
              <span className="ml-auto rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">● VERIFIED</span>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <Tile label="Identity" title="Sarah J. Kelly · UK" hint="Doc + selfie + liveness · 184ms" badge="✓" tone="brand" />
              <Tile label="Reputation" title="Score 87 / 100" hint="318 prior, 0 disputes · 24mo" badge="A+" tone="accent" />
              <Tile label="Sanctions" title="Clear · 12 lists" hint="OFAC · UN · EU · UKHM" badge="✓" tone="emerald" />
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <Wide title="Decision trace" rows={[
                "200ms · matched profile · 0.96",
                "180ms · doc OCR · DL UK · pass",
                "120ms · sanctions · 12 lists · pass",
                "60ms  · device fingerprint · trust",
              ]} />
              <Wide title="Risk signals" rows={[
                "Velocity · 3 attempts · low",
                "IP reputation · clean · CN: GB",
                "Email · 18mo old · trust",
                "Phone · carrier match · trust",
              ]} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Trust({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
        <path d="M5 12l5 5L20 7" stroke="rgb(8,145,178)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {label}
    </span>
  );
}

function Tile({ label, title, hint, badge, tone }: { label: string; title: string; hint: string; badge: string; tone: "brand" | "accent" | "emerald" }) {
  const toneClass =
    tone === "brand"
      ? "from-brand/20 to-brand/0 ring-brand/30"
      : tone === "accent"
        ? "from-accent/20 to-accent/0 ring-accent/30"
        : "from-emerald-500/15 to-emerald-500/0 ring-emerald-500/30";
  return (
    <div className={`relative rounded-xl bg-gradient-to-br ${toneClass} ring-1 ring-inset p-4`}>
      <span className="absolute right-3 top-3 grid h-6 w-6 place-items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 font-mono text-[11px] font-semibold text-emerald-300">{badge}</span>
      <div className="text-[10.5px] font-medium uppercase tracking-[0.18em] text-ink-dim">{label}</div>
      <div className="mt-2 text-[16px] font-semibold leading-snug text-ink">{title}</div>
      <div className="mt-1 text-[12.5px] text-ink-muted">{hint}</div>
    </div>
  );
}

function Wide({ title, rows }: { title: string; rows: string[] }) {
  return (
    <div className="rounded-xl border border-border bg-surface p-4">
      <div className="text-[12px] font-semibold uppercase tracking-[0.16em] text-ink-dim">{title}</div>
      <ul className="mt-3 space-y-2">
        {rows.map((r) => (
          <li key={r} className="flex items-center gap-2.5 font-mono text-[12.5px] text-ink-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-bright" />
            {r}
          </li>
        ))}
      </ul>
    </div>
  );
}
