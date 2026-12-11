import { profile } from '../data/portfolio';

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] mt-8">
      <div className="mx-auto max-w-[1100px] px-6 sm:px-8 h-[64px] flex items-center justify-between">
        <span className="mono text-[11px] text-[var(--text-faint)]" dir="ltr">© {new Date().getFullYear()} {profile.nameEn}</span>
      </div>
    </footer>
  );
}
