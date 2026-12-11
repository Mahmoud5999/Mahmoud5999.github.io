import { asset, profile, socialLinks, cvUrl } from '../data/portfolio';

export default function Hero() {
  return (
    <section id="home" className="pt-20 sm:pt-28 pb-16 sm:pb-24 scroll-mt-16">
      <div className="flex flex-col gap-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--card)] border border-[var(--border)] text-[11px] mono tracking-wide">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            متاح للعمل والمشاريع
          </span>
          <span className="mono text-[11px] text-[var(--text-faint)] tracking-wide" dir="ltr">FIRST PORTFOLIO • COHORT 2027</span>
        </div>

        <div>
          <h1 className="text-[clamp(36px,8vw,84px)] font-bold leading-[0.9] tracking-[-0.04em]">
            <span className="block text-[var(--text)]">محمود</span>
            <span className="block text-[var(--text)]">محمد غانم</span>
          </h1>
          <div className="mt-4 flex flex-wrap items-baseline gap-3">
            <p className="mono text-[13px] sm:text-[14px] text-[var(--text-dim)] tracking-wide" dir="ltr">{profile.nameEn}</p>
            <span className="text-[var(--border-strong)]">—</span>
            <p className="text-[15px] sm:text-[18px] text-[var(--text)] font-medium">طالب إدارة أعمال التكنولوجيا — مهتم بالـ AI والبرمجة والمونتاج</p>
          </div>
        </div>

        <div className="grid sm:grid-cols-[1.1fr_0.9fr] gap-6 sm:gap-8 items-start">
          <div className="space-y-6">
            <p className="text-[16px] sm:text-[19px] leading-[1.8] text-[var(--text-dim)] max-w-[52ch]">
              طالب في كلية تكنولوجيا الإدارة ونظم المعلومات — جامعة بورسعيد (دفعة 2027).
              دي أول تجربة ليا في بناء موقع شخصي، بستكشف فيها شغفي بين الذكاء الاصطناعي والمونتاج والبرمجة.
            </p>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={`mailto:${profile.email}`}
                className="h-11 px-6 rounded-full bg-[var(--inv-bg)] text-[var(--inv-text)] text-[14px] font-semibold inline-flex items-center justify-center transition-colors hover:opacity-90"
              >
                تواصل معايا
              </a>
              <a
                href={socialLinks.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 px-6 rounded-full bg-[var(--card)] border border-[var(--border)] text-[14px] inline-flex items-center justify-center hover:bg-[var(--card-hover)] transition-colors"
              >
                GitHub
              </a>
              <a
                href={cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 px-6 rounded-full bg-[var(--card)] border border-[var(--border)] text-[14px] inline-flex items-center justify-center gap-2 hover:bg-[var(--card-hover)] transition-colors"
              >
                عرض / حفظ الـ CV <span aria-hidden>↓</span>
              </a>
            </div>
            <div className="flex gap-6 pt-2 mono text-[11px] text-[var(--text-faint)]" dir="ltr">
              <span>HTML / CSS</span>
              <span>Montage</span>
              <span>AI Tools</span>
            </div>
          </div>

          <div className="rounded-[20px] bg-[var(--card)] border border-[var(--border)] p-5 sm:p-6">
            <div className="rounded-xl overflow-hidden border border-[var(--border)] mb-6">
              <img
                src={asset('mahmoud.jpg')}
                alt="Mahmoud Ghanem"
                className="w-full aspect-[3/4] object-cover object-[center_20%]"
              />
            </div>
            <div className="flex items-center justify-between mb-6">
              <span className="mono text-[11px] tracking-[0.15em] text-[var(--text-faint)]">PROFILE_CARD</span>
              <span className="w-2 h-2 rounded-full bg-[var(--text-faint)] opacity-30" />
            </div>
            <div className="space-y-4 text-[13px] leading-relaxed">
              <div className="flex justify-between border-b border-[var(--border)] pb-3">
                <span className="text-[var(--text-faint)]">الاسم</span>
                <span className="text-[var(--text)] font-medium">{profile.nameAr}</span>
              </div>
              <div className="flex justify-between border-b border-[var(--border)] pb-3">
                <span className="text-[var(--text-faint)]">التعليم</span>
                <span className="text-[var(--text)]">تكنولوجيا الإدارة ونظم المعلومات</span>
              </div>
              <div className="flex justify-between border-b border-[var(--border)] pb-3">
                <span className="text-[var(--text-faint)]">التخرج</span>
                <span className="text-[var(--text)] mono" dir="ltr">{profile.cohort}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--text-faint)]">الحالة</span>
                <span className="inline-flex items-center gap-1.5 text-[var(--text)]"><span className="w-1 h-1 rounded-full bg-emerald-400" /> دفعة {profile.cohort}</span>
              </div>
            </div>
            <div className="mt-6 pt-5 border-t border-[var(--border)] flex gap-2">
              <div className="flex-1 h-1 rounded-full bg-[var(--text)]" />
              <div className="flex-1 h-1 rounded-full bg-[var(--text)] opacity-20" />
              <div className="flex-1 h-1 rounded-full bg-[var(--text)] opacity-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
