import { useState } from "react";

const LANGS = [
  {
    name: "node",
    label: "Node.js",
    code: `import { Clevenor } from "clevenor";\n\nconst c = new Clevenor(process.env.CLEVENOR_KEY);\n\nconst result = await c.decide({\n  subject: "user_8412",\n  purpose: "onboarding",\n});\n\nif (result.verdict === "verified") {\n  // ship the funnel\n}`,
  },
  {
    name: "python",
    label: "Python",
    code: `from clevenor import Clevenor\n\nc = Clevenor(api_key=os.environ["CLEVENOR_KEY"])\n\nresult = c.decide(\n    subject="user_8412",\n    purpose="onboarding",\n)\n\nif result.verdict == "verified":\n    # ship the funnel`,
  },
  {
    name: "go",
    label: "Go",
    code: `client := clevenor.New(os.Getenv("CLEVENOR_KEY"))\n\nresult, err := client.Decide(ctx, clevenor.DecideRequest{\n    Subject: "user_8412",\n    Purpose: "onboarding",\n})\nif err != nil { return err }\n\nif result.Verdict == clevenor.Verified {\n    // ship the funnel\n}`,
  },
  {
    name: "ruby",
    label: "Ruby",
    code: `client = Clevenor::Client.new(ENV["CLEVENOR_KEY"])\n\nresult = client.decide(\n  subject: "user_8412",\n  purpose: "onboarding",\n)\n\nif result.verdict == "verified"\n  # ship the funnel\nend`,
  },
  {
    name: "swift",
    label: "Swift",
    code: `let client = ClevenorClient(apiKey: env.CLEVENOR_KEY)\n\nlet result = try await client.decide(\n    subject: "user_8412",\n    purpose: "onboarding"\n)\n\nif result.verdict == .verified {\n    // ship the funnel\n}`,
  },
  {
    name: "kotlin",
    label: "Kotlin",
    code: `val client = Clevenor(apiKey = System.getenv("CLEVENOR_KEY"))\n\nval result = client.decide(\n    subject = "user_8412",\n    purpose = "onboarding"\n)\n\nif (result.verdict == Verdict.VERIFIED) {\n    // ship the funnel\n}`,
  },
];

export default function LanguageSwitcher() {
  const [active, setActive] = useState(0);
  const lang = LANGS[active];

  return (
    <section id="languages" className="relative">
      <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-azure-2">// 02 · six sdks</div>
      <h2 className="mt-3 text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[44px]">
        Six SDKs. One contract.
      </h2>
      <p className="mt-4 max-w-prose text-[15.5px] leading-relaxed text-ink-muted">
        Whatever the stack — backends, mobile, edge — every SDK speaks the same Decide protocol. One contract, fully typed, generated from the same OpenAPI spec.
      </p>

      <div className="mt-8 overflow-hidden rounded-xl border border-rule-strong bg-bg-2">
        <div className="flex flex-wrap items-center border-b border-rule">
          {LANGS.map((l, i) => (
            <button
              key={l.name}
              onClick={() => setActive(i)}
              className={`relative px-4 py-2.5 font-mono text-[12px] transition-colors ${
                i === active ? "text-ink" : "text-ink-muted hover:text-ink"
              }`}
            >
              {l.label}
              {i === active && <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 bg-azure" />}
            </button>
          ))}
          <span className="ml-auto px-4 font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-dim">npm i clevenor · pip install clevenor</span>
        </div>
        <pre className="overflow-x-auto px-5 py-6 font-mono text-[13px] leading-relaxed text-ink">
          {lang.code.split("\n").map((line, i) => (
            <div key={i} className="grid grid-cols-[24px_1fr] items-baseline">
              <span className="text-right pr-2 font-mono text-[10.5px] text-ink-dim">{i + 1}</span>
              <span>{line}</span>
            </div>
          ))}
        </pre>
        <div className="flex items-center justify-between border-t border-rule bg-bg-3 px-5 py-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-dim">
          <span>{lang.name}.sample.{lang.name === "node" || lang.name === "swift" ? "ts" : lang.name === "python" ? "py" : lang.name === "go" ? "go" : lang.name === "ruby" ? "rb" : "kt"}</span>
          <span>copy →</span>
        </div>
      </div>
    </section>
  );
}
