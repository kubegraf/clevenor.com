interface Fixture {
  id: string;
  subject: string;
  region: string;
  verdict: "verified" | "review" | "denied";
  score: string;
  ms: number;
  signals: string;
}

const FIXTURES: Fixture[] = [
  { id: "trc_2a91f4", subject: "user_8412 · DL · UK", region: "eu-west", verdict: "verified", score: "0.96", ms: 184, signals: "id ✓ · doc ✓ · sanc ✓ · rep 87" },
  { id: "trc_b07c19", subject: "buyer_2120 · PASS · IN", region: "ap-south", verdict: "review", score: "0.78", ms: 212, signals: "id ✓ · doc score · sanc ✓ · vel ↑" },
  { id: "trc_88fa0e", subject: "biz_kyb_4011 · DE", region: "eu-west", verdict: "verified", score: "0.94", ms: 240, signals: "kyb ✓ · ubo 4 found · pep clear" },
  { id: "trc_44d9aa", subject: "rider_9001 · DL · MX", region: "us-east", verdict: "denied", score: "0.21", ms: 196, signals: "id mismatch · doc fake · velocity ↑↑" },
  { id: "trc_e5712f", subject: "host_7212 · DL · US", region: "us-west", verdict: "verified", score: "0.91", ms: 178, signals: "id ✓ · doc ✓ · sanc ✓ · rep 81" },
];

const VERDICT: Record<Fixture["verdict"], string> = {
  verified: "bg-emerald/15 text-emerald border-emerald/30",
  review: "bg-amber/15 text-amber border-amber/40",
  denied: "bg-rose/15 text-rose border-rose/40",
};

export default function FixturesTable() {
  return (
    <section id="fixtures" className="relative">
      <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-azure-2">// 05 · sample fixtures</div>
      <h2 className="mt-3 text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[44px]">
        Five real decisions, frozen.
      </h2>
      <p className="mt-4 max-w-prose text-[15.5px] leading-relaxed text-ink-muted">
        Sandbox keys come pre-loaded with these fixtures. Hit the endpoint with <code className="rounded bg-bg-3 px-1.5 py-0.5 font-mono text-[12px]">trace_id</code> set to any of these and replay them locally.
      </p>

      <div className="mt-8 overflow-x-auto rounded-xl border border-rule-strong bg-bg-2">
        <table className="w-full min-w-[720px] border-collapse text-left">
          <thead>
            <tr className="border-b border-rule font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-dim">
              <th className="px-4 py-3 font-semibold">trace_id</th>
              <th className="px-4 py-3 font-semibold">subject</th>
              <th className="px-4 py-3 font-semibold">region</th>
              <th className="px-4 py-3 font-semibold">verdict</th>
              <th className="px-4 py-3 font-semibold">score</th>
              <th className="px-4 py-3 text-right font-semibold">ms</th>
              <th className="px-4 py-3 font-semibold">signals</th>
            </tr>
          </thead>
          <tbody className="font-mono text-[12.5px]">
            {FIXTURES.map((f, i) => (
              <tr key={f.id} className={`border-t border-rule ${i % 2 === 0 ? "bg-transparent" : "bg-bg-3/40"} hover:bg-bg-3`}>
                <td className="px-4 py-3 text-azure-2">{f.id}</td>
                <td className="px-4 py-3 text-ink">{f.subject}</td>
                <td className="px-4 py-3 text-ink-muted">{f.region}</td>
                <td className="px-4 py-3">
                  <span className={`inline-flex items-center gap-1 rounded-sm border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.16em] ${VERDICT[f.verdict]}`}>
                    {f.verdict}
                  </span>
                </td>
                <td className="px-4 py-3 text-ink">{f.score}</td>
                <td className="px-4 py-3 text-right text-ink">{f.ms}</td>
                <td className="px-4 py-3 text-ink-muted">{f.signals}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
