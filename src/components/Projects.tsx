import { projects } from '../data/portfolio';

export default function Projects() {
  return (
    <section id="projects" className="py-16 sm:py-20 border-t border-[var(--border)] scroll-mt-16">
      <div className="grid md:grid-cols-[220px_1fr] gap-8 sm:gap-12">
        <div className="space-y-3">
          <span className="mono text-[11px] tracking-[0.2em] text-[var(--text-faint)]">04 — WORK</span>
          <h2 className="text-[28px] sm:text-[32px] font-bold leading-[1.1]">المشاريع</h2>
        </div>
        <div className="space-y-6">
          {projects.map((p, idx) => (
            <div
              key={p.id}
              className={`relative overflow-hidden p-6 sm:p-8 ${
                idx === 0
                  ? 'rounded-[24px] bg-[var(--card)] border border-[var(--border)]'
                  : 'rounded-[20px] border border-[var(--border)]'
              }`}
              style={idx === 0 ? undefined : { background: 'color-mix(in srgb, var(--card) 40%, transparent)' }}
            >
              {idx === 0 && (
                <div
                  className="absolute top-0 left-0 right-0 h-px"
                  style={{ background: 'linear-gradient(to right, transparent, color-mix(in srgb, var(--text) 30%, transparent), transparent)' }}
                />
              )}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex px-2.5 py-1 rounded-full bg-[var(--inv-bg)] text-[var(--inv-text)] mono text-[10px] font-bold tracking-wide">{p.id}</span>
                    <span className="mono text-[11px] text-[var(--text-faint)]">
                      {p.live ? 'LIVE NOW — THIS SITE' : p.year ? `PROJECT • ${p.year}` : 'PROJECT'}
                    </span>
                  </div>
                  <h3 className="text-[20px] sm:text-[22px] font-semibold leading-tight text-[var(--text)]">{p.title}</h3>
                  <p className="text-[14px] leading-[1.8] text-[var(--text-dim)] max-w-[48ch]">{p.desc}</p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {p.tech.map(t => (
                      <span key={t} className="px-2.5 py-1 rounded-full bg-[var(--bg)] border border-[var(--border)] mono text-[10px] text-[var(--text-faint)]">{t}</span>
                    ))}
                  </div>
                </div>
                <div className="shrink-0 w-full sm:w-[160px] aspect-[4/3] rounded-xl bg-[var(--bg)] border border-[var(--border)] grid place-items-center">
                  {p.live ? (
                    <div className="text-center">
                      <div className="w-10 h-10 mx-auto rounded-full bg-[var(--inv-bg)] text-[var(--inv-text)] grid place-items-center mono text-[12px] font-bold mb-2">MG</div>
                      <span className="mono text-[10px] text-[var(--text-faint)]" dir="ltr">mahmoud.dev</span>
                    </div>
                  ) : (
                    <div className="text-center">
                      <div className="w-10 h-10 mx-auto rounded-full bg-[var(--card)] border border-[var(--border-strong)] grid place-items-center mono text-[12px] font-bold mb-2" dir="ltr">{p.id}</div>
                      <span className="mono text-[10px] text-[var(--text-faint)]" dir="ltr">{p.tech[0]}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
