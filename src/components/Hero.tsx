import { FormEvent, useState } from 'react';
import { ArrowRight, BookOpen, Languages, Search, Send } from 'lucide-react';
import { BIRHAN_TELEGRAM_URL, HERO_IMAGE_URL } from '../data/resources';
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
  totalLinksCount: number;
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
  totalLinksCount,
  t,
}: HeroProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const isAm = language === 'am';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
  };

  return (
    <section className="relative overflow-hidden bg-navy-900 text-white border-b border-navy-800">
      {/* Subtle architectural gradient sheen */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(250,204,21,0.11),transparent_48%),radial-gradient(ellipse_at_bottom_left,rgba(27,62,111,0.55),transparent_55%)]"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 lg:pt-12 lg:pb-16">
        {/* Utility strip: kicker + functional EN / Amharic switcher */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-navy-800/90">
          <p className="text-sm font-semibold text-gold-300 tracking-wide">
            {t.hero.kicker}
          </p>

          <div
            className="inline-flex items-center gap-1 p-1 bg-navy-950/75 border border-navy-700 rounded-lg self-start sm:self-auto shrink-0"
            role="group"
            aria-label="Language selection"
          >
            <span className="inline-flex items-center pl-2 pr-1 text-slate-300" aria-hidden="true">
              <Languages className="w-4 h-4" />
            </span>
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                language === 'en'
                  ? 'bg-gold-400 text-navy-950'
                  : 'text-slate-200 hover:text-white hover:bg-navy-800'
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
                  : 'text-slate-200 hover:text-white hover:bg-navy-800'
              }`}
              aria-pressed={language === 'am'}
            >
              አማርኛ
            </button>
          </div>
        </div>

        {/* Two-column balanced hero split */}
        <div className="mt-9 lg:mt-11 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium text-slate-300 tracking-wide">
              {t.hero.titleTop}
            </p>
            <h1 className="mt-2 font-display font-extrabold text-white tracking-tight leading-[1.06] balance-text text-[clamp(2.35rem,4.4vw,3.75rem)]">
              {t.hero.titleMain}
            </h1>
            <p className="mt-3 text-xl sm:text-2xl font-semibold text-gold-400 leading-snug">
              {t.hero.tagline}
            </p>
            <p className="mt-4 text-base sm:text-lg font-medium text-white leading-snug">
              {t.hero.welcome}
            </p>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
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
                    className="w-full h-12 pl-11 pr-4 rounded-lg bg-white text-slate-900 placeholder:text-slate-500 text-sm sm:text-base border border-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 shadow-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="h-12 px-6 rounded-lg bg-gold-400 hover:bg-gold-300 text-navy-950 text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  {t.hero.searchButton}
                </button>
              </div>
            </form>

            {/* Quick jump buttons */}
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-300">
              <button
                type="button"
                onClick={() => onBrowseHub('ethiopian')}
                className="hover:text-gold-300 underline decoration-navy-700 hover:decoration-gold-400 underline-offset-4 transition-colors cursor-pointer"
              >
                {isAm ? 'የኢትዮጵያ ግብዓቶች' : 'Ethiopian Resources'}
              </button>
              <button
                type="button"
                onClick={onOpenTextbooks}
                className="hover:text-gold-300 underline decoration-navy-700 hover:decoration-gold-400 underline-offset-4 transition-colors cursor-pointer"
              >
                {isAm ? 'KG–12 መጽሐፍት' : 'KG–12 Textbooks'}
              </button>
              <button
                type="button"
                onClick={() => onBrowseHub('international')}
                className="hover:text-gold-300 underline decoration-navy-700 hover:decoration-gold-400 underline-offset-4 transition-colors cursor-pointer"
              >
                {isAm ? 'ዓለም አቀፍ መድረኮች' : 'Global Platforms'}
              </button>
              <button
                type="button"
                onClick={() => onBrowseHub('ai')}
                className="hover:text-gold-300 underline decoration-navy-700 hover:decoration-gold-400 underline-offset-4 transition-colors cursor-pointer"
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
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-white hover:bg-slate-100 text-navy-950 text-sm sm:text-base font-bold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
              >
                <Send className="w-4 h-4 shrink-0 text-navy-900" aria-hidden="true" />
                <span>{t.hero.primaryCta}</span>
              </a>

              <button
                type="button"
                onClick={() => onBrowseHub('all')}
                className="inline-flex items-center gap-2 px-2 py-3 text-sm sm:text-base font-semibold text-gold-300 hover:text-gold-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded-md"
              >
                <span>{t.hero.secondaryCta}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right column: Full-height educational photograph with fallback */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[280px] lg:min-h-[430px] rounded-2xl overflow-hidden bg-navy-800 border border-navy-700/80 shadow-xl shadow-navy-950/30">
              {!imgFailed ? (
                <img
                  src={HERO_IMAGE_URL}
                  alt="Ethiopian secondary school students studying textbooks together in a sunlit modern library"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover object-center lg:h-full"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950">
                  <BookOpen className="w-12 h-12 text-gold-400 mb-3" aria-hidden="true" />
                  <p className="text-lg font-display font-semibold text-white">ብርሀን Resources</p>
                  <p className="mt-1 text-sm text-slate-300">{t.hero.tagline}</p>
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/92 via-navy-950/55 to-transparent p-5 sm:p-6">
                <p className="text-sm sm:text-base font-semibold text-white">
                  {t.hero.photoCaption}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-slate-200">
                  {t.hero.photoCredit}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column summary strip directly below the hero split */}
        <div className="mt-10 pt-8 border-t border-navy-800/90 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div>
            <p className="font-display font-bold text-2xl sm:text-3xl text-gold-400 tabular-nums">
              {totalLinksCount}+
            </p>
            <p className="mt-1 text-sm text-slate-300">{t.hero.stats.categoriesLabel}</p>
          </div>
          <div>
            <p className="font-display font-bold text-2xl sm:text-3xl text-gold-400">
              {t.hero.stats.sourcesValue}
            </p>
            <p className="mt-1 text-sm text-slate-300">{t.hero.stats.sourcesLabel}</p>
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
