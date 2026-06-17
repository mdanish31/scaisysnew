import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useApp } from '../lib/context';

interface NavbarProps {
  onNavigate: (section: string) => void;
}

const NAV_LINKS = [
  { label: 'About Us',   labelAr: 'من نحن',          section: 'about' },
  { label: 'Services',   labelAr: 'الخدمات',          section: 'services' },
  { label: 'Industries', labelAr: 'الصناعات',          section: 'industries' },
  { label: 'AI Advisor', labelAr: 'المستشار الذكي',    section: 'ai-advisor' },
  { label: 'Careers',    labelAr: 'الوظائف',           section: 'careers' },
  { label: 'Contact',    labelAr: 'اتصل بنا',          section: 'contact' },
];

export default function Navbar({ onNavigate }: NavbarProps) {
  const { lang, setLang, theme, toggleTheme } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (section: string) => {
    onNavigate(section);
    setIsOpen(false);
  };

  const isDark = theme === 'dark';

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled
          ? 'var(--bg-nav)'
          : 'var(--bg-nav)',
        borderBottom: `1px solid var(--nav-border)`,
        boxShadow: scrolled ? 'var(--nav-shadow)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <button onClick={() => handleNav('hero')} className="flex items-center gap-3 group shrink-0">
            <img
              src="/WhatsApp_Image_2026-05-22_at_6.49.22_PM-removebg-preview.png"
              alt="SCAISYS"
              className="h-14 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
              style={{
                maxWidth: '200px',
                filter: isDark ? 'brightness(0) invert(1)' : 'none',
              }}
            />
          </button>

          {/* Desktop navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map(link => (
              <button
                key={link.section}
                onClick={() => handleNav(link.section)}
                className="px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 relative group"
                style={{ color: 'var(--text-secondary)' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--corp-blue)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-secondary)')}
              >
                {lang === 'en' ? link.label : link.labelAr}
                <span
                  className="absolute bottom-1 left-4 right-4 h-0.5 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left"
                  style={{ background: 'var(--corp-blue)' }}
                />
              </button>
            ))}
          </nav>

          {/* Right actions */}
          <div className="hidden lg:flex items-center gap-2">

            {/* Dark mode toggle */}
            <button
              onClick={toggleTheme}
              className="w-9 h-9 rounded-lg border flex items-center justify-center transition-all duration-200"
              style={{
                background: 'var(--bg-subtle)',
                borderColor: 'var(--card-border)',
                color: 'var(--text-muted)',
              }}
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            {/* Language switcher */}
            <div
              className="flex items-center rounded-lg overflow-hidden text-xs font-semibold border"
              style={{ borderColor: 'var(--card-border)' }}
            >
              <button
                onClick={() => setLang('en')}
                className="px-3 py-1.5 transition-colors"
                style={{
                  background: lang === 'en' ? 'var(--corp-blue)' : 'var(--bg-subtle)',
                  color: lang === 'en' ? '#ffffff' : 'var(--text-muted)',
                }}
              >
                EN
              </button>
              <button
                onClick={() => setLang('ar')}
                className="px-3 py-1.5 transition-colors"
                style={{
                  background: lang === 'ar' ? 'var(--corp-blue)' : 'var(--bg-subtle)',
                  color: lang === 'ar' ? '#ffffff' : 'var(--text-muted)',
                }}
              >
                عر
              </button>
            </div>

            <button
              onClick={() => handleNav('contact')}
              className="btn-primary text-sm py-2.5 px-5"
            >
              {lang === 'en' ? 'Get in Touch' : 'تواصل معنا'}
            </button>
          </div>

          {/* Mobile toggle */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="w-8 h-8 rounded-lg border flex items-center justify-center"
              style={{ background: 'var(--bg-subtle)', borderColor: 'var(--card-border)', color: 'var(--text-muted)' }}
            >
              {isDark ? <Sun size={14} /> : <Moon size={14} />}
            </button>
            <div
              className="flex items-center rounded-lg overflow-hidden text-xs font-semibold border"
              style={{ borderColor: 'var(--card-border)' }}
            >
              <button
                onClick={() => setLang('en')}
                className="px-2.5 py-1.5 transition-colors"
                style={{ background: lang === 'en' ? 'var(--corp-blue)' : 'var(--bg-subtle)', color: lang === 'en' ? '#fff' : 'var(--text-muted)' }}
              >
                EN
              </button>
              <button
                onClick={() => setLang('ar')}
                className="px-2.5 py-1.5 transition-colors"
                style={{ background: lang === 'ar' ? 'var(--corp-blue)' : 'var(--bg-subtle)', color: lang === 'ar' ? '#fff' : 'var(--text-muted)' }}
              >
                عر
              </button>
            </div>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg transition-colors"
              style={{ color: 'var(--text-secondary)' }}
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-screen' : 'max-h-0'}`}
        style={{ background: 'var(--bg-nav)', borderTop: `1px solid var(--nav-border)` }}
      >
        <div className="px-4 py-4 space-y-1">
          {NAV_LINKS.map(link => (
            <button
              key={link.section}
              onClick={() => handleNav(link.section)}
              className="block w-full text-left px-4 py-3 text-sm font-medium rounded-lg transition-colors"
              style={{ color: 'var(--text-secondary)' }}
            >
              {lang === 'en' ? link.label : link.labelAr}
            </button>
          ))}
          <div className="pt-3" style={{ borderTop: `1px solid var(--card-border)` }}>
            <button onClick={() => handleNav('contact')} className="w-full btn-primary justify-center py-3">
              {lang === 'en' ? 'Get in Touch' : 'تواصل معنا'}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
