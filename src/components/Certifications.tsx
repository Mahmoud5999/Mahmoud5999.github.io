import { certifications } from '../data/portfolio';

export default function Certifications() {
  return (
    <section id="certs" className="py-16 sm:py-20 border-t border-[var(--border)] scroll-mt-16">
      <div className="grid md:grid-cols-[220px_1fr] gap-8 sm:gap-12">
        <div className="space-y-3">
          <span className="mono text-[11px] tracking-[0.2em] text-[var(--text-faint)]">05 — CERTS</span>
          <h2 className="text-[28px] sm:text-[32px] font-bold leading-[1.1]">شهادات ودورات</h2>
          <p className="text-[13px] text-[var(--text-faint)] leading-relaxed max-w-[20ch]">شهادات أكاديمية وكورسات عملت على فهمي للتقنية.</p>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {certifications.map(c => (
            <div key={c.name} className="rounded-2xl bg-[var(--card)] border border-[var(--border)] p-5 hover:border-[var(--border-strong)] transition-colors">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-9 h-9 rounded-full bg-[var(--inv-bg)] text-[var(--inv-text)] grid place-items-center mono text-[13px] font-bold">
                  {c.name[0]}
                </span>
                <div>
                  <p className="text-[15px] font-semibold text-[var(--text)]" dir="ltr">{c.name}</p>
                  <p className="text-[11px] text-[var(--text-faint)]">{c.org}</p>
                </div>
              </div>
              <p className="text-[13px] leading-[1.7] text-[var(--text-dim)]">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
