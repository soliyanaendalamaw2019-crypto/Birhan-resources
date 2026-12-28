import { useState } from 'react';
import { Menu, Send, X } from 'lucide-react';
import { BIRHAN_TELEGRAM_URL } from '../data/resources';
import { Translations } from '../data/translations';
import { PageRoute } from '../types';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  t: Translations;
}

export function Header({ currentPage, onNavigate, t }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { route: PageRoute; label: string }[] = [
    { route: 'home', label: t.nav.home },
    { route: 'hub', label: t.nav.explore },
    { route: 'schools', label: t.nav.schools },
    { route: 'textbooks', label: t.nav.textbooks },
    { route: 'resources', label: t.nav.resources },
    { route: 'directory', label: t.nav.directory },
    { route: 'about', label: t.nav.about },
    { route: 'contact', label: t.nav.contact },
  ];

  const handleNavClick = (route: PageRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand mark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2.5 text-lg font-display font-bold tracking-tight text-navy-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded-md cursor-pointer"
        >
          <BrandMark className="w-8 h-8 shrink-0" />
          <span>ብርሀን Resources</span>
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-5" aria-label="Main navigation">
          {navItems.map((item) => {
            const isActive = currentPage === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNavClick(item.route)}
                className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded-sm cursor-pointer ${
                  isActive
                    ? 'text-navy-900 border-gold-500'
                    : 'text-slate-600 border-transparent hover:text-navy-900 hover:border-slate-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary action */}
        <div className="hidden lg:flex items-center shrink-0">
          <a
            href={BIRHAN_TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-navy-950 bg-gold-400 hover:bg-gold-300 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-900 focus-visible:ring-offset-2"
          >
            <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.nav.joinTelegram}</span>
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-navy-900 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white">
          <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1" aria-label="Mobile navigation">
            {navItems.map((item) => {
              const isActive = currentPage === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNavClick(item.route)}
                  className={`w-full text-left px-3 py-3 rounded-lg text-base font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-navy-900 text-white'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-navy-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <a
              href={BIRHAN_TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex items-center justify-center gap-2 px-4 py-3 text-base font-semibold text-navy-950 bg-gold-400 hover:bg-gold-300 rounded-lg transition-colors"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>{t.nav.joinTelegram}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
