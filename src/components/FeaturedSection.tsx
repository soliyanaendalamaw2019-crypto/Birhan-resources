import { useState } from 'react';
import { ArrowRight, ExternalLink, FlaskConical, Globe, GraduationCap, Send } from 'lucide-react';
import {
  BIRHAN_TELEGRAM_URL,
  ENTRANCE_IMAGE_URL,
  STEM_IMAGE_URL,
} from '../data/resources';
import { Translations } from '../data/translations';
import { GradeFilter, SubjectFilter } from '../types';

interface FeaturedSectionProps {
  t: Translations;
  onJumpToDirectoryFilter: (grade: GradeFilter, subject: SubjectFilter) => void;
}

export function FeaturedSection({ t, onJumpToDirectoryFilter }: FeaturedSectionProps) {
  const [entranceImgFailed, setEntranceImgFailed] = useState(false);
  const [stemImgFailed, setStemImgFailed] = useState(false);

  return (
    <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-gold-700">{t.featured.sectionLabel}</p>
          <h2 className="mt-2 font-display font-bold text-3xl sm:text-4xl text-navy-900 tracking-tight balance-text">
            {t.featured.heading}
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            {t.featured.subheading}
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Primary visual card: Entrance Exam */}
          <article className="lg:col-span-7 flex flex-col rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
            <div className="relative h-60 sm:h-72 bg-navy-900 overflow-hidden">
              {!entranceImgFailed ? (
                <img
                  src={ENTRANCE_IMAGE_URL}
                  alt="Prepared exam booklets, calculator, golden pencils, and navy study notebook"
                  referrerPolicy="no-referrer"
                  onError={() => setEntranceImgFailed(true)}
                  className="w-full h-full object-cover object-center transition-transform duration-300 ease-settle hover:scale-[1.02]"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-navy-800 to-navy-950 text-gold-400">
                  <GraduationCap className="w-12 h-12" aria-hidden="true" />
                </div>
              )}
            </div>
            <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
              <div>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-navy-900">
                  {t.featured.entranceTitle}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {t.featured.entranceDesc}
                </p>
              </div>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onJumpToDirectoryFilter('entrance', 'exams')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-gold-700 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded-sm"
                >
                  <span>{t.featured.entranceAction}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>

          {/* Secondary visual card: STEM */}
          <article className="lg:col-span-5 flex flex-col rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
            <div className="relative h-60 sm:h-72 bg-navy-900 overflow-hidden">
              {!stemImgFailed ? (
                <img
                  src={STEM_IMAGE_URL}
                  alt="Science laboratory flask, brass drafting compass, ruler, and mathematics textbook"
                  referrerPolicy="no-referrer"
                  onError={() => setStemImgFailed(true)}
                  className="w-full h-full object-cover object-center transition-transform duration-300 ease-settle hover:scale-[1.02]"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-navy-800 to-navy-950 text-gold-400">
                  <FlaskConical className="w-12 h-12" aria-hidden="true" />
                </div>
              )}
            </div>
            <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
              <div>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-navy-900">
                  {t.featured.stemTitle}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {t.featured.stemDesc}
                </p>
              </div>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onJumpToDirectoryFilter('all', 'mathematics')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-gold-700 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded-sm"
                >
                  <span>{t.featured.stemAction}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>

          {/* Two direct destination highlight cards */}
          <article className="lg:col-span-6 p-6 sm:p-7 rounded-xl border border-slate-200 bg-white flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-navy-900 text-gold-400 flex items-center justify-center shrink-0">
                  <Globe className="w-5 h-5" aria-hidden="true" />
                </div>
                <p className="text-xs sm:text-sm text-slate-500">{t.featured.moeMeta}</p>
              </div>
              <h3 className="mt-4 font-display font-bold text-xl text-navy-900">
                {t.featured.moeTitle}
              </h3>
              <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                {t.featured.moeDesc}
              </p>
            </div>
            <div className="mt-6">
              <a
                href="https://elearning.moe.gov.et"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                <span>{t.featured.moeAction}</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </article>

          <article className="lg:col-span-6 p-6 sm:p-7 rounded-xl border border-slate-200 bg-navy-900 text-white flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gold-400 text-navy-950 flex items-center justify-center shrink-0">
                  <Send className="w-5 h-5" aria-hidden="true" />
                </div>
                <p className="text-xs sm:text-sm text-gold-300">{t.featured.birhanMeta}</p>
              </div>
              <h3 className="mt-4 font-display font-bold text-xl text-white">
                {t.featured.birhanTitle}
              </h3>
              <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
                {t.featured.birhanDesc}
              </p>
            </div>
            <div className="mt-6">
              <a
                href={BIRHAN_TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gold-400 hover:bg-gold-300 text-navy-950 text-sm font-bold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>{t.featured.birhanAction}</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
