import { useEffect, useState } from "react";
import type { ReactNode } from "react";

const SECTIONS: { id: string; n: string; label: string }[] = [
  { id: "endpoint", n: "01", label: "The endpoint" },
  { id: "languages", n: "02", label: "Six SDKs" },
  { id: "trace", n: "03", label: "Decision trace" },
  { id: "security", n: "04", label: "Security wall" },
  { id: "fixtures", n: "05", label: "Sample fixtures" },
  { id: "pricing", n: "06", label: "Pricing" },
];

export default function DocShell({ children }: { children: ReactNode }) {
  const [active, setActive] = useState("endpoint");

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + 220;
      let cur = SECTIONS[0].id;
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id);
        if (el && el.offsetTop <= y) cur = s.id;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-rule bg-bg/80 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href="#endpoint" className="flex items-center gap-2.5">
            <span aria-hidden="true" className="grid h-7 w-7 place-items-center rounded-md bg-azure/15 ring-1 ring-azure/40">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M14 6a8 8 0 1 0 0 12l-3-2a4 4 0 1 1 0-8z" fill="#60a5fa" />
              </svg>
            </span>
            <span className="text-[15px] font-semibold tracking-tight">Clevenor</span>
            <span className="hidden font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-dim sm:inline">/api · v1.6</span>
          </a>
          <nav className="hidden items-center gap-1 lg:flex">
            {["Reference", "Guides", "SDKs", "Compliance", "Changelog", "Status"].map((l) => (
              <a key={l} href="#" className="rounded-md px-3 py-1.5 text-[13px] text-ink-muted hover:bg-bg-3 hover:text-ink">
                {l}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a href="#" className="hidden text-[13px] text-ink-muted hover:text-ink md:inline">Sign in</a>
            <a href="#cta" className="inline-flex items-center gap-1.5 rounded-md bg-azure px-3.5 py-1.5 text-[13px] font-semibold text-white shadow-[0_0_22px_rgba(37,99,235,0.45)] hover:bg-azure-2">
              Sandbox keys →
            </a>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 pt-24 pb-32 sm:px-8 lg:grid-cols-[200px_minmax(0,1fr)] lg:pt-28">
        <aside className="hidden lg:sticky lg:top-24 lg:block lg:self-start">
          <div className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-ink-dim">/contents</div>
          <nav className="mt-3 flex flex-col gap-0.5">
            {SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className={`group flex items-baseline gap-3 rounded-md px-2 py-1.5 transition-colors ${
                  active === s.id ? "bg-bg-3 text-ink" : "text-ink-muted hover:bg-bg-3 hover:text-ink"
                }`}
              >
                <span className={`font-mono text-[11px] tracking-[0.18em] ${active === s.id ? "text-azure-2" : "text-ink-dim"}`}>
                  {s.n}
                </span>
                <span className="text-[13px]">{s.label}</span>
              </a>
            ))}
          </nav>
          <div className="mt-8 rounded-md border border-rule bg-bg-2 p-3 font-mono text-[11px] text-ink-muted">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald blip" />
              <span className="text-emerald">All systems operational</span>
            </div>
            <div className="mt-2 text-ink-dim">latency · 184ms</div>
            <div className="text-ink-dim">decisions/24h · 4.8M</div>
          </div>
        </aside>

        <div className="min-w-0 space-y-24">{children}</div>
      </div>
    </>
  );
}
