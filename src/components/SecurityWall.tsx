interface Tile { code: string; title: string; sub: string; tone: "ok" | "info" }

const TILES: Tile[] = [
  { code: "SOC 2", title: "Type II", sub: "annually audited · report on request", tone: "ok" },
  { code: "ISO", title: "27001 + 27701", sub: "info-sec + privacy management", tone: "ok" },
  { code: "GDPR", title: "EU + UK", sub: "DPA + subprocessors public", tone: "ok" },
  { code: "PCI", title: "DSS L1", sub: "for payment-context decisions", tone: "ok" },
  { code: "HIPAA", title: "BAAs", sub: "available on Business + Enterprise", tone: "info" },
  { code: "FedRAMP", title: "Moderate", sub: "in process · sponsor on file", tone: "info" },
  { code: "BYOK", title: "KMS", sub: "AWS KMS, GCP KMS, Azure Key Vault", tone: "ok" },
  { code: "RES", title: "Region lock", sub: "EU · US · SG · JP · custom", tone: "ok" },
];

export default function SecurityWall() {
  return (
    <section id="security" className="relative">
      <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-azure-2">// 04 · security wall</div>
      <h2 className="mt-3 text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[44px]">
        The procurement-friendly stack.
      </h2>
      <p className="mt-4 max-w-prose text-[15.5px] leading-relaxed text-ink-muted">
        Clevenor was built compliance-first. Bring your KMS, lock your region, sign a DPA in an afternoon. The trust center has the receipts.
      </p>

      <div className="mt-10 grid grid-cols-2 gap-2 lg:grid-cols-4">
        {TILES.map((t) => (
          <div key={t.code} className="group rounded-md border border-rule bg-bg-2 p-4 transition-colors hover:border-rule-stronger">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-azure-2">{t.code}</span>
              <span className={`h-1.5 w-1.5 rounded-full ${t.tone === "ok" ? "bg-emerald blip" : "bg-amber"}`} />
            </div>
            <div className="mt-3 text-[15px] font-semibold tracking-tight">{t.title}</div>
            <div className="mt-0.5 text-[12px] leading-snug text-ink-muted">{t.sub}</div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3 rounded-md border border-rule bg-bg-2 p-4 font-mono text-[12px] text-ink-muted">
        <span className="rounded-sm bg-azure/15 px-2 py-0.5 font-semibold text-azure-2">trust.clevenor.io</span>
        <span>· SOC 2 report · ISO certs · subprocessor list · DPIA template · pen-test summaries</span>
      </div>
    </section>
  );
}
