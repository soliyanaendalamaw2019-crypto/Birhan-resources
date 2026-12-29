import { FormEvent, useState } from 'react';
import { ArrowRight, BookOpen, Languages, Search, Send } from 'lucide-react';
import { BIRHAN_TELEGRAM_URL, HERO_BANNER_IMAGE_URL } from '../data/resources';
import { Translations } from '../data/translations';
import { EduSectionKey, Language } from '../types';

interface HeroProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit: () => void;
  onBrowseHub: (section?: 'all' | EduSectionKey) => void;
  onOpenTextbooks: () => void;
  onOpenSchools: () => void;
  totalLinksCount: number;
  totalSchoolsCount: number;
  t: Translations;
}

export function Hero({
  language,
  onLanguageChange,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onBrowseHub,
  onOpenTextbooks,
  onOpenSchools,
  totalLinksCount,
  totalSchoolsCount,
  t,
}: HeroProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const isAm = language === 'am';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
  };

  return (
    <section className="relative bg-navy-950 text-white border-b border-navy-800 overflow-hidden">
      {/* Main cinematic hero stage with large full-bleed photo */}
      <div className="relative lg:min-h-[620px] xl:min-h-[680px] flex flex-col lg:justify-center">
        {/* Single responsive hero photo: big top showcase on mobile/tablet, full-bleed backdrop on desktop */}
        <div className="relative w-full h-64 sm:h-80 lg:absolute lg:inset-0 lg:h-full bg-navy-900 overflow-hidden">
          {!imgFailed ? (
            <img
              src={HERO_BANNER_IMAGE_URL}
              alt="Smiling Ethiopian students studying together with textbooks and a laptop inside a bright modern library in Addis Ababa"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover object-center lg:object-[62%_center]"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950">
              <BookOpen className="w-12 h-12 text-gold-400 mb-3" aria-hidden="true" />
              <p className="text-lg font-display font-semibold text-white">ብርሀን Resources</p>
              <p className="mt-1 text-sm text-slate-300">{t.hero.tagline}</p>
            </div>
          )}

          {/* Measured contrast scrims so students shine brightly on desktop while text stays WCAG AA crisp */}
          <div
            className="hidden lg:block absolute inset-0 bg-gradient-to-r from-navy-950/94 via-navy-950/78 to-navy-950/18"
            aria-hidden="true"
          />
          <div
            className="hidden lg:block absolute inset-0 bg-gradient-to-t from-navy-950/88 via-transparent to-navy-950/40"
            aria-hidden="true"
          />
          <div
            className="lg:hidden absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy-950 to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* Hero foreground content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10 lg:py-12">
          {/* Utility bar: kicker + EN / Amharic switcher */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-6 border-b border-white/15">
            <p className="text-sm font-semibold text-gold-300 tracking-wide">
              {t.hero.kicker}
            </p>

            <div
              className="inline-flex items-center gap-1 p-1 bg-navy-950/80 backdrop-blur-sm border border-white/20 rounded-lg self-start sm:self-auto shrink-0"
              role="group"
              aria-label="Language selection"
            >
              <span className="inline-flex items-center pl-2 pr-1 text-slate-200" aria-hidden="true">
                <Languages className="w-4 h-4" />
              </span>
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  language === 'en'
                    ? 'bg-gold-400 text-navy-950'
                    : 'text-slate-200 hover:text-white hover:bg-white/10'
                }`}
                aria-pressed={language === 'en'}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('am')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer font-ethiopic ${
                  language === 'am'
                    ? 'bg-gold-400 text-navy-950'
                    : 'text-slate-200 hover:text-white hover:bg-white/10'
                }`}
                aria-pressed={language === 'am'}
              >
                አማርኛ
              </button>
            </div>
          </div>

          <div className="mt-8 lg:mt-10 max-w-2xl">
            <p className="text-sm font-medium text-slate-200 tracking-wide">
              {t.hero.titleTop}
            </p>
            <h1 className="mt-2 font-display font-extrabold text-white tracking-tight leading-[1.04] balance-text text-[clamp(2.5rem,5vw,4.25rem)] drop-shadow-sm">
              {t.hero.titleMain}
            </h1>
            <p className="mt-3 text-xl sm:text-2xl font-semibold text-gold-400 leading-snug">
              {t.hero.tagline}
            </p>
            <p className="mt-4 text-base sm:text-lg font-medium text-white leading-snug">
              {t.hero.welcome}
            </p>
            <p className="mt-2.5 text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl">
              {t.hero.description}
            </p>

            {/* Search bar routing straight into the full Educational Hub */}
            <form onSubmit={handleSubmit} className="mt-7 w-full max-w-xl" role="search">
              <label htmlFor="hero-resource-search" className="sr-only">
                {t.hero.searchPlaceholder}
              </label>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <div className="relative flex-1">
                  <Search
                    className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="hero-resource-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder={t.hero.searchPlaceholder}
                    className="w-full h-12 pl-11 pr-4 rounded-lg bg-white text-slate-900 placeholder:text-slate-500 text-sm sm:text-base border border-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 shadow-lg"
                  />
                </div>
                <button
                  type="submit"
                  className="h-12 px-6 rounded-lg bg-gold-400 hover:bg-gold-300 text-navy-950 text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  {t.hero.searchButton}
                </button>
              </div>
            </form>

            {/* Quick jump links */}
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-200">
              <button
                type="button"
                onClick={() => onBrowseHub('ethiopian')}
                className="hover:text-gold-300 underline decoration-white/30 hover:decoration-gold-400 underline-offset-4 transition-colors cursor-pointer"
              >
                {isAm ? 'የኢትዮጵያ ግብዓቶች' : 'Ethiopian Resources'}
              </button>
              <button
                type="button"
                onClick={onOpenSchools}
                className="hover:text-gold-300 underline decoration-white/30 hover:decoration-gold-400 underline-offset-4 transition-colors cursor-pointer"
              >
                {isAm ? 'ትምህርት ቤቶች' : 'Find Schools'}
              </button>
              <button
                type="button"
                onClick={onOpenTextbooks}
                className="hover:text-gold-300 underline decoration-white/30 hover:decoration-gold-400 underline-offset-4 transition-colors cursor-pointer"
              >
                {isAm ? 'KG–12 መጽሐፍት' : 'KG–12 Textbooks'}
              </button>
              <button
                type="button"
                onClick={() => onBrowseHub('international')}
                className="hover:text-gold-300 underline decoration-white/30 hover:decoration-gold-400 underline-offset-4 transition-colors cursor-pointer"
              >
                {isAm ? 'ዓለም አቀፍ መድረኮች' : 'Global Platforms'}
              </button>
              <button
                type="button"
                onClick={() => onBrowseHub('ai')}
                className="hover:text-gold-300 underline decoration-white/30 hover:decoration-gold-400 underline-offset-4 transition-colors cursor-pointer"
              >
                {isAm ? 'AI መሣሪያዎች' : 'AI Study Tools'}
              </button>
            </div>

            {/* Primary CTA and secondary action */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={BIRHAN_TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-white hover:bg-slate-100 text-navy-950 text-sm sm:text-base font-bold transition-colors duration-150 whitespace-nowrap shrink-0 shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
              >
                <Send className="w-4 h-4 shrink-0 text-navy-900" aria-hidden="true" />
                <span>{t.hero.primaryCta}</span>
              </a>

              <button
                type="button"
                onClick={() => onBrowseHub('all')}
                className="inline-flex items-center gap-2 px-3 py-3 text-sm sm:text-base font-semibold text-gold-300 hover:text-gold-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded-md"
              >
                <span>{t.hero.secondaryCta}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Photo caption tucked cleanly bottom-right on desktop */}
          <p className="mt-8 lg:mt-6 lg:text-right text-xs sm:text-sm text-slate-200/90">
            {t.hero.photoCaption}
          </p>
        </div>
      </div>

      {/* Full-width 4-column summary strip directly below the hero photo */}
      <div className="relative z-10 bg-navy-900 border-t border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div>
            <p className="font-display font-bold text-2xl sm:text-3xl text-gold-400 tabular-nums">
              {totalLinksCount}+
            </p>
            <p className="mt-1 text-sm text-slate-300">{t.hero.stats.categoriesLabel}</p>
          </div>
          <div>
            <p className="font-display font-bold text-2xl sm:text-3xl text-gold-400 tabular-nums">
              {totalSchoolsCount}
            </p>
            <p className="mt-1 text-sm text-slate-300">
              {isAm ? 'የአዲስ አበባ ትምህርት ቤቶች' : 'Addis Ababa Schools Listed'}
            </p>
          </div>
          <div>
            <p className="font-display font-bold text-2xl sm:text-3xl text-gold-400 tabular-nums">
              {t.hero.stats.gradesValue}
            </p>
            <p className="mt-1 text-sm text-slate-300">{t.hero.stats.gradesLabel}</p>
          </div>
          <div>
            <p className="font-display font-bold text-2xl sm:text-3xl text-gold-400">
              {t.hero.stats.languagesValue}
            </p>
            <p className="mt-1 text-sm text-slate-300">{t.hero.stats.languagesLabel}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
