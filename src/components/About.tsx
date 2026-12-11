import { profile } from '../data/portfolio';

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-20 border-t border-[var(--border)] scroll-mt-16">
      <div className="grid md:grid-cols-[220px_1fr] gap-8 sm:gap-12">
        <div className="space-y-3">
          <span className="mono text-[11px] tracking-[0.2em] text-[var(--text-faint)]">02 — ABOUT</span>
          <h2 className="text-[28px] sm:text-[32px] font-bold leading-[1.1]">عني</h2>
        </div>
        <div className="space-y-8">
          <p className="text-[18px] sm:text-[20px] leading-[1.9] text-[var(--text)] max-w-[60ch]">
            أنا محمود، طالب في كلية تكنولوجيا الإدارة ونظم المعلومات — جامعة بورسعيد (دفعة {profile.cohort}).
            بحب أتعلم حاجات جديدة طول الوقت — من كتابة كود نظيف بـ HTML و CSS لحد ما أمنتج فيديو يشد الانتباه.
            الذكاء الاصطناعي هو أكتر حاجة شداني حالياً.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-[var(--card)] border border-[var(--border)] p-5">
              <p className="mono text-[11px] text-[var(--text-faint)] mb-3">الحالي</p>
              <p className="text-[14px] leading-[1.7] text-[var(--text-dim)]">
                بركز على إنهاء مشروع التخرج، وبجرب أطبق اللي اتعلمته في الـ AI Tools على مشاريع صغيرة. أول موقع ليا — ده بداية الرحلة.
              </p>
            </div>
            <div className="rounded-2xl bg-[var(--card)] border border-[var(--border)] p-5">
              <p className="mono text-[11px] text-[var(--text-faint)] mb-3">القادم</p>
              <p className="text-[14px] leading-[1.7] text-[var(--text-dim)]">
                نفسي أتعمق أكتر في <span className="text-[var(--text)]">Cybersecurity</span> وأطور مستوايا في المونتاج الاحترافي. الهدف أبقى ما بين التقنية والإبداع.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
