import { useState } from 'react';
import { profile, socialLinks } from '../data/portfolio';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard غير متاح — تجاهل */
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24 border-t border-[var(--border)] scroll-mt-16">
      <div className="grid md:grid-cols-[220px_1fr] gap-8 sm:gap-12">
        <div className="space-y-3">
          <span className="mono text-[11px] tracking-[0.2em] text-[var(--text-faint)]">06 — CONTACT</span>
          <h2 className="text-[28px] sm:text-[32px] font-bold leading-[1.1]">تواصل معايا</h2>
        </div>
        <div className="space-y-8">
          <div className="rounded-[24px] bg-[var(--inv2-bg)] text-[var(--inv2-text)] p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-2">
                <h3 className="text-[22px] sm:text-[26px] font-bold leading-tight">عندك فكرة؟ خلينا نتكلم</h3>
                <p className="text-[13px] leading-relaxed max-w-[40ch] opacity-70">مفتوح لأي فرصة تعلم، مشروع صغير، أو حتى دردشة عن الـ AI والمونتاج.</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={`mailto:${profile.email}`}
                  className="h-12 px-7 rounded-full bg-[var(--inv-bg)] text-[var(--inv-text)] text-[14px] font-medium inline-flex items-center justify-center transition-opacity hover:opacity-90 shrink-0"
                >
                  {profile.email}
                </a>
                <button
                  onClick={copyEmail}
                  className="h-12 px-5 rounded-full border border-[var(--border-strong)] text-[13px] inline-flex items-center justify-center gap-2 transition-colors hover:bg-[var(--card)] shrink-0"
                  aria-label="نسخ الإيميل"
                >
                  {copied ? 'تم النسخ ✓' : 'نسخ الإيميل'}
                </button>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-3">
            <a href={`mailto:${profile.email}`} className="group rounded-2xl bg-[var(--card)] border border-[var(--border)] p-5 hover:bg-[var(--card-hover)] hover:border-[var(--border-strong)] transition-colors">
              <p className="mono text-[11px] text-[var(--text-faint)] mb-3">EMAIL</p>
              <p className="text-[13px] text-[var(--text)] font-medium break-all [overflow-wrap:anywhere]">{profile.email}</p>
              <p className="text-[11px] text-[var(--text-faint)] mt-2 group-hover:text-[var(--text-dim)] transition-colors">ابعتلي إيميل مباشر ←</p>
            </a>
            <a
              href={socialLinks.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl bg-[var(--card)] border border-[var(--border)] p-5 hover:bg-[var(--card-hover)] hover:border-[var(--border-strong)] transition-colors"
            >
              <p className="mono text-[11px] text-[var(--text-faint)] mb-3">GITHUB</p>
              <p className="text-[13px] text-[var(--text)] font-medium" dir="ltr">{socialLinks.github.label}</p>
              <p className="text-[11px] text-[var(--text-faint)] mt-2 group-hover:text-[var(--text-dim)] transition-colors">شوف شغلي على GitHub ←</p>
            </a>
            <div className="rounded-2xl bg-[var(--card)] border border-[var(--border)] p-5">
              <p className="mono text-[11px] text-[var(--text-faint)] mb-3">SOCIAL</p>
              <div className="space-y-2">
                <a href={socialLinks.facebook.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between text-[13px] text-[var(--text)] hover:text-[var(--text-dim)]">
                  <span>Facebook</span>
                  <span className="text-[11px] text-[var(--text-faint)]">{socialLinks.facebook.label}</span>
                </a>
                <a href={socialLinks.instagram.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between text-[13px] text-[var(--text)] hover:text-[var(--text-dim)]">
                  <span>Instagram</span>
                  <span className="text-[11px] text-[var(--text-faint)]" dir="ltr">{socialLinks.instagram.label}</span>
                </a>
                <a href={socialLinks.linkedin.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between text-[13px] text-[var(--text)] hover:text-[var(--text-dim)]">
                  <span>LinkedIn</span>
                  <span className="text-[11px] text-[var(--text-faint)]" dir="ltr">{socialLinks.linkedin.label}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={`mailto:${profile.email}`}
              className="h-10 px-5 rounded-full bg-[var(--inv-bg)] text-[var(--inv-text)] text-[13px] font-semibold inline-flex items-center transition-opacity hover:opacity-90"
            >
              تواصل معايا
            </a>
            <button
              onClick={copyEmail}
              className="h-10 px-4 inline-flex items-center rounded-full bg-[var(--card)] border border-[var(--border)] mono text-[11px] text-[var(--text-dim)] transition-colors hover:bg-[var(--card-hover)]"
              aria-label="نسخ الإيميل"
            >
              {copied ? 'تم النسخ ✓' : 'نسخ الإيميل'}
            </button>
            <span className="h-10 px-4 inline-flex items-center rounded-full bg-[var(--card)] border border-[var(--border)] mono text-[11px] text-[var(--text-faint)]">
              {profile.location}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
