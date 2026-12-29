import { ExternalLink, Languages, Send } from 'lucide-react';
import { BIRHAN_TELEGRAM_URL } from '../data/resources';
import { Translations } from '../data/translations';
import { GradeFilter, Language, PageRoute, SubjectFilter } from '../types';
import { BrandMark } from './BrandMark';

interface FooterProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onNavigate: (page: PageRoute) => void;
  onJumpToDirectoryFilter: (grade: GradeFilter, subject: SubjectFilter) => void;
  t: Translations;
}

export function Footer({
  language,
  onLanguageChange,
  onNavigate,
  onJumpToDirectoryFilter,
  t,
}: FooterProps) {
  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand summary */}
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2.5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded-md"
            >
              <BrandMark className="w-9 h-9 shrink-0" />
              <div>
                <p className="font-display font-bold text-lg text-white leading-tight">
                  {t.footer.brand}
                </p>
                <p className="text-xs font-medium text-gold-400">{t.footer.tagline}</p>
              </div>
            </button>
            <p className="mt-4 text-sm text-slate-300 leading-relaxed max-w-sm">
              {t.footer.summary}
            </p>
            <div className="mt-5 inline-flex items-center gap-1 p-1 bg-navy-900 border border-navy-800 rounded-lg">
              <span className="pl-2 pr-1 text-slate-400" aria-hidden="true">
                <Languages className="w-4 h-4" />
              </span>
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  language === 'en'
                    ? 'bg-gold-400 text-navy-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('am')}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer font-ethiopic ${
                  language === 'am'
                    ? 'bg-gold-400 text-navy-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                አማርኛ
              </button>
            </div>
          </div>

          {/* Useful Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">{t.footer.usefulLinks}</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="text-slate-300 hover:text-gold-300 transition-colors cursor-pointer"
                >
                  {t.nav.home}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('hub')}
                  className="text-slate-300 hover:text-gold-300 transition-colors cursor-pointer"
                >
                  Explore Resources
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('schools')}
                  className="text-slate-300 hover:text-gold-300 transition-colors cursor-pointer"
                >
                  {t.nav.schools}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('resources')}
                  className="text-slate-300 hover:text-gold-300 transition-colors cursor-pointer"
                >
                  {t.nav.resources}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('directory')}
                  className="text-slate-300 hover:text-gold-300 transition-colors cursor-pointer"
                >
                  {t.nav.directory}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="text-slate-300 hover:text-gold-300 transition-colors cursor-pointer"
                >
                  {t.nav.about}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('privacy')}
                  className="text-slate-300 hover:text-gold-300 transition-colors cursor-pointer"
                >
                  {t.footer.privacyPolicy}
                </button>
              </li>
            </ul>
          </div>

          {/* Educational Resources */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white">{t.footer.educationalResources}</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onJumpToDirectoryFilter('entrance', 'exams')}
                  className="text-slate-300 hover:text-gold-300 transition-colors cursor-pointer"
                >
                  {t.directory.grades.entrance}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('textbooks')}
                  className="text-slate-300 hover:text-gold-300 transition-colors cursor-pointer"
                >
                  {t.nav.textbooks} (KG–12)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onJumpToDirectoryFilter('all', 'textbooks')}
                  className="text-slate-300 hover:text-gold-300 transition-colors cursor-pointer"
                >
                  {t.directory.subjects.textbooks}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onJumpToDirectoryFilter('all', 'mathematics')}
                  className="text-slate-300 hover:text-gold-300 transition-colors cursor-pointer"
                >
                  {t.directory.subjects.mathematics}
                </button>
              </li>
              <li>
                <a
                  href="https://elearning.moe.gov.et"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-300 hover:text-gold-300 transition-colors"
                >
                  <span>MoE Digital Library</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://moe.gov.et"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-300 hover:text-gold-300 transition-colors"
                >
                  <span>Ministry of Education</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Us */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white">{t.footer.contactUs}</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <span className="text-slate-400">{t.footer.telegramLabel} </span>
                <a
                  href={BIRHAN_TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-gold-400 hover:text-gold-300 transition-colors"
                >
                  <Send className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>@birhantutors2024</span>
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="text-slate-300 hover:text-gold-300 transition-colors cursor-pointer"
                >
                  {t.contact.formTitle}
                </button>
              </li>
              <li className="text-xs text-slate-400 pt-1">{t.footer.externalNote}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-navy-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs sm:text-sm text-slate-400">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <p>{t.footer.copyright}</p>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onNavigate('manage')}
              className="text-slate-500 hover:text-gold-300 transition-colors cursor-pointer text-xs"
            >
              Directory Manager
            </button>
          </div>
          <p>
            Developed by <span className="text-slate-200 font-medium">Endalamaw Yemataw</span>{' '}
            <span aria-hidden="true">·</span> 2026
          </p>
        </div>
      </div>
    </footer>
  );
}
