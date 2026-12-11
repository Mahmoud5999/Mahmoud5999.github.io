import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';

function readStoredTheme(): 'dark' | 'light' {
  try {
    const t = localStorage.getItem('theme');
    return t === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

function storeTheme(t: 'dark' | 'light') {
  try {
    localStorage.setItem('theme', t);
  } catch {
    /* localStorage غير متاح — يتجاهل */
  }
}

export default function App() {
  const [active, setActive] = useState('home');
  const [progress, setProgress] = useState(0);
  const [theme, setTheme] = useState<'dark' | 'light'>(readStoredTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    storeTheme(theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? (h.scrollTop / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { threshold: 0, rootMargin: '-40% 0px -50% 0px' }
    );
    ['home', 'about', 'skills', 'projects', 'certs', 'contact'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div
      data-safe-area-inset-root
      dir="rtl"
      className="min-h-screen text-[var(--text)] overflow-x-clip selection:bg-[var(--inv-bg)] selection:text-[var(--inv-text)]"
      style={{ boxSizing: 'border-box', paddingTop: 'var(--safe-area-inset-top, 0px)', background: 'var(--bg)' }}
    >
      {/* subtle grid */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)`,
          backgroundSize: '32px 32px',
        }}
      />

      <Header active={active} theme={theme} onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')} progress={progress} />

      <main className="relative mx-auto max-w-[1100px] px-6 sm:px-8">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
