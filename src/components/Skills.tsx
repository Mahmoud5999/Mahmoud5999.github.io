import { skills, futureSkills } from '../data/portfolio';

export default function Skills() {
  return (
    <section id="skills" className="py-16 sm:py-20 border-t border-[var(--border)] scroll-mt-16">
      <div className="grid md:grid-cols-[220px_1fr] gap-8 sm:gap-12">
        <div className="space-y-3">
          <span className="mono text-[11px] tracking-[0.2em] text-[var(--text-faint)]">03 — SKILLS</span>
          <h2 className="text-[28px] sm:text-[32px] font-bold leading-[1.1]">المهارات</h2>
          <p className="text-[13px] text-[var(--text-faint)] leading-relaxed max-w-[20ch]">اللي اتعلمته لحد دلوقتي، واللي ناوي اتعلمه قريب.</p>
        </div>
        <div className="space-y-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <h3 className="text-[14px] font-semibold">الحالية</h3>
              <div className="h-px flex-1 bg-[var(--border)]" />
              <span className="mono text-[11px] text-[var(--text-faint)]">{skills.length} SKILLS</span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {skills.map(s => (
                <div key={s.name} className="group inline-flex items-center gap-2.5 pl-3 pr-3.5 py-2.5 rounded-full bg-[var(--card)] border border-[var(--border)] hover:border-[var(--border-strong)] hover:bg-[var(--card-hover)] transition-colors">
                  <span className="w-6 h-6 rounded-full bg-[var(--inv-bg)] text-[var(--inv-text)] grid place-items-center mono text-[10px] font-bold">{s.name[0]}</span>
                  <span className="text-[13px] font-medium text-[var(--text)]" dir="ltr">{s.name}</span>
                  <span className="text-[11px] text-[var(--text-faint)]">• {s.level}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-4">
              <h3 className="text-[14px] font-semibold">قيد التعلم — المستقبل</h3>
              <div className="h-0 flex-1 border-t border-dashed border-[var(--border-strong)]" />
              <span className="mono text-[11px] text-[var(--text-faint)]">UPCOMING</span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {futureSkills.map(f => (
                <div key={f.name} className="inline-flex items-center gap-2 pl-3 pr-4 py-2.5 rounded-full border border-dashed border-[var(--border-strong)] bg-transparent transition-colors hover:bg-[var(--card)]">
                  <span className="w-5 h-5 rounded-full border border-dashed border-[var(--border-strong)] grid place-items-center">
                    <span className="w-1 h-1 rounded-full bg-[var(--text-faint)]" />
                  </span>
                  <span className="text-[13px] text-[var(--text-dim)]" dir="ltr">{f.name}</span>
                  <span className="text-[11px] text-[var(--text-faint)]">{f.ar}</span>
                </div>
              ))}
            </div>
          </div>

          <div
            className="rounded-2xl border border-[var(--border)] p-4 flex items-start gap-3"
            style={{ background: 'color-mix(in srgb, var(--card) 60%, transparent)' }}
          >
            <span
              className="mt-0.5 w-5 h-5 rounded-full grid place-items-center text-[11px]"
              style={{ background: 'color-mix(in srgb, var(--text) 10%, transparent)' }}
            >✦</span>
            <p className="text-[12px] leading-[1.7] text-[var(--text-dim)]">
              بتعلم باستمرار من YouTube والـ Docs. كل مهارة هنا اتعلمتها بمشروع صغير — سواء صفحة HTML أو فيديو مونتاج قصير.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
