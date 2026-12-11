import { useState, useEffect, useRef } from 'react';
import ThemeToggle from './ThemeToggle';
import { navItems, profile } from '../data/portfolio';

type Props = {
  active: string;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  progress: number;
};

export default function Header({ active, theme, onToggleTheme, progress }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // إغلاق القائمة بـ Escape أو بالنقر خارجها
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
    };
  }, [menuOpen]);

  return (
    <header
      data-safe-area-sticky-top
      className="sticky z-30 backdrop-blur-xl border-b border-[var(--border)]"
      style={{ top: 'var(--safe-area-inset-top, 0px)', background: 'color-mix(in srgb, var(--bg) 85%, transparent)' }}
    >
      <div ref={menuRef} className="mx-auto max-w-[1100px] px-6 sm:px-8 h-[64px] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[var(--inv-bg)] text-[var(--inv-text)] grid place-items-center font-bold mono text-[13px]">MG</div>
          <span className="mono text-[11px] tracking-[0.18em] text-[var(--text-dim)] uppercase" dir="ltr">Mahmoud Ghanem — {profile.cohort}</span>
        </div>

        <nav className="hidden md:flex items-center gap-1" aria-label="التنقل الرئيسي">
          {navItems.map(n => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={`px-3 py-1.5 rounded-full text-[13px] transition-all ${active === n.id ? 'bg-[var(--inv-bg)] text-[var(--inv-text)]' : 'text-[var(--text-dim)] hover:text-[var(--text)] hover:bg-[var(--card)]'}`}
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <a
            href={`mailto:${profile.email}`}
            className="hidden sm:inline-flex h-8 px-4 items-center justify-center rounded-full bg-[var(--card)] border border-[var(--border)] text-[13px] hover:bg-[var(--card-hover)] hover:border-[var(--border-strong)] transition-colors"
          >
            تواصل معايا
          </a>
          <button
            onClick={() => setMenuOpen(o => !o)}
            className="md:hidden w-8 h-8 inline-flex items-center justify-center rounded-full bg-[var(--card)] border border-[var(--border)]"
            aria-label="فتح/إغلاق قائمة التنقل"
            aria-expanded={menuOpen}
          >
            <div className="w-3.5 flex flex-col gap-1">
              <span className={`h-px bg-[var(--inv-text)] block transition-all ${menuOpen ? 'rotate-45 translate-y-[3px]' : ''}`} />
              <span className={`h-px bg-[var(--inv-text)] block transition-all ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`h-px bg-[var(--inv-text)] block transition-all ${menuOpen ? '-rotate-45 -translate-y-[3px]' : ''}`} />
            </div>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-[var(--border)] bg-[var(--bg)] px-6 py-4 flex flex-col gap-1">
          {navItems.map(n => (
            <a key={n.id} href={`#${n.id}`} onClick={() => setMenuOpen(false)} className="py-2.5 text-[14px] text-[var(--text-dim)] hover:text-[var(--text)]">
              {n.label}
            </a>
          ))}
        </div>
      )}

      {/* scroll progress */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-transparent">
        <div className="h-full bg-[var(--inv-text)] transition-[width] duration-150 ease-out" style={{ width: `${progress}%` }} />
      </div>
    </header>
  );
}
