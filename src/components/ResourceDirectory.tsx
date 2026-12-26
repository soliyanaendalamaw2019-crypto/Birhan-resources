import { useMemo } from 'react';
import { ExternalLink, Info, RotateCcw, Search, Send, Globe } from 'lucide-react';
import { DIRECTORY_RESOURCES } from '../data/resources';
import { Translations } from '../data/translations';
import { GradeFilter, Language, SubjectFilter } from '../types';
import { ResourceIcon } from './ResourceIcon';

interface ResourceDirectoryProps {
  language: Language;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  gradeFilter: GradeFilter;
  onGradeChange: (grade: GradeFilter) => void;
  subjectFilter: SubjectFilter;
  onSubjectChange: (subject: SubjectFilter) => void;
  onResetFilters: () => void;
  t: Translations;
  standalone?: boolean;
}

const GRADE_KEYS: GradeFilter[] = [
  'all',
  'grade-9',
  'grade-10',
  'grade-11',
  'grade-12',
  'entrance',
];

const SUBJECT_KEYS: SubjectFilter[] = [
  'all',
  'mathematics',
  'physics',
  'chemistry',
  'biology',
  'english',
  'textbooks',
  'exams',
  'aptitude',
];

export function ResourceDirectory({
  language,
  searchQuery,
  onSearchChange,
  gradeFilter,
  onGradeChange,
  subjectFilter,
  onSubjectChange,
  onResetFilters,
  t,
  standalone = false,
}: ResourceDirectoryProps) {
  const filteredResources = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return DIRECTORY_RESOURCES.filter((res) => {
      const matchesGrade = gradeFilter === 'all' || res.grades.includes(gradeFilter);
      const matchesSubject = subjectFilter === 'all' || res.subjects.includes(subjectFilter);
      if (!matchesGrade || !matchesSubject) return false;
      if (!query) return true;
      const haystack = [
        res.title,
        res.handle,
        res.displaySubtitle.en,
        res.displaySubtitle.am,
        res.description.en,
        res.description.am,
        ...res.subjects,
        ...res.grades,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });
  }, [gradeFilter, subjectFilter, searchQuery]);

  const hasActiveFilters =
    searchQuery.trim() !== '' || gradeFilter !== 'all' || subjectFilter !== 'all';

  const HeadingTag = standalone ? 'h1' : 'h2';

  return (
    <section
      id="resource-directory"
      className={`${standalone ? 'py-14 lg:py-18' : 'py-16 lg:py-20'} bg-white border-b border-slate-200`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-gold-700">{t.directory.sectionLabel}</p>
          <HeadingTag className="mt-2 font-display font-bold text-3xl sm:text-4xl text-navy-900 tracking-tight balance-text">
            {t.directory.heading}
          </HeadingTag>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            {t.directory.subheading}
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="mt-8 p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-5">
              <label
                htmlFor="directory-search"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                {t.hero.searchButton}
              </label>
              <div className="relative">
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="directory-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder={t.directory.searchPlaceholder}
                  className="w-full h-11 pl-10 pr-4 rounded-lg bg-white border border-slate-300 text-sm text-slate-900 placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:border-navy-900"
                />
              </div>
            </div>

            <div className="md:col-span-3">
              <label
                htmlFor="grade-filter"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                {t.directory.gradeLabel}
              </label>
              <select
                id="grade-filter"
                value={gradeFilter}
                onChange={(e) => onGradeChange(e.target.value as GradeFilter)}
                className="w-full h-11 px-3.5 rounded-lg bg-white border border-slate-300 text-sm text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:border-navy-900"
              >
                {GRADE_KEYS.map((key) => (
                  <option key={key} value={key}>
                    {t.directory.grades[key]}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-4 flex items-end gap-2.5">
              <div className="flex-1">
                <label
                  htmlFor="subject-filter"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  {t.directory.subjectLabel}
                </label>
                <select
                  id="subject-filter"
                  value={subjectFilter}
                  onChange={(e) => onSubjectChange(e.target.value as SubjectFilter)}
                  className="w-full h-11 px-3.5 rounded-lg bg-white border border-slate-300 text-sm text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:border-navy-900"
                >
                  {SUBJECT_KEYS.map((key) => (
                    <option key={key} value={key}>
                      {t.directory.subjects[key]}
                    </option>
                  ))}
                </select>
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={onResetFilters}
                  title={t.directory.resetFilters}
                  className="h-11 px-3.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-sm font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                >
                  <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="hidden sm:inline">{t.directory.resetFilters}</span>
                </button>
              )}
            </div>
          </div>

          {/* Count summary */}
          <div className="mt-4 pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-slate-600">
            <p className="tabular-nums font-medium">
              {t.directory.showingCount(filteredResources.length, DIRECTORY_RESOURCES.length)}
            </p>
            <p className="text-slate-500">{t.categories.externalNotice}</p>
          </div>
        </div>

        {/* Resource Directory Cards */}
        {filteredResources.length === 0 ? (
          <div className="mt-10 p-12 rounded-xl border border-slate-200 bg-slate-50 text-center">
            <p className="font-display font-bold text-lg text-navy-900">
              {t.directory.noResultsTitle}
            </p>
            <p className="mt-2 text-sm text-slate-600">{t.directory.noResultsDesc}</p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>{t.directory.resetFilters}</span>
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredResources.map((res) => {
              const isTelegram = res.sourceType === 'telegram';
              const subjectNames = res.subjects
                .slice(0, 3)
                .map((s) => t.directory.subjects[s])
                .join(' · ');

              return (
                <article
                  key={res.id}
                  className="p-6 rounded-xl border border-slate-200 bg-white hover:border-navy-700/40 transition-colors duration-150 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`w-11 h-11 rounded-lg flex items-center justify-center shrink-0 ${
                          isTelegram
                            ? 'bg-navy-900 text-gold-400'
                            : 'bg-amber-100 text-navy-900'
                        }`}
                      >
                        <ResourceIcon name={res.icon} className="w-5 h-5" />
                      </div>

                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 whitespace-nowrap">
                        {isTelegram ? (
                          <Send className="w-3.5 h-3.5 text-navy-700" aria-hidden="true" />
                        ) : (
                          <Globe className="w-3.5 h-3.5 text-gold-700" aria-hidden="true" />
                        )}
                        <span>
                          {isTelegram ? t.directory.telegramSource : t.directory.websiteSource}
                        </span>
                      </span>
                    </div>

                    <h3 className="mt-4 font-display font-bold text-xl text-navy-900 leading-snug">
                      {res.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-gold-700">
                      {res.handle} <span aria-hidden="true">·</span> {res.displaySubtitle[language]}
                    </p>
                    <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                      {res.description[language]}
                    </p>
                    <p className="mt-4 text-xs text-slate-500">{subjectNames}</p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <a
                      href={res.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 ${
                        isTelegram
                          ? 'bg-navy-900 hover:bg-navy-800 text-white'
                          : 'bg-gold-400 hover:bg-gold-300 text-navy-950'
                      }`}
                    >
                      <span>
                        {isTelegram ? t.directory.openTelegram : t.directory.visitWebsite}
                      </span>
                      <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Honest Transparency Notice */}
        <div className="mt-10 p-5 sm:p-6 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3.5">
          <Info className="w-5 h-5 text-navy-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="text-sm font-semibold text-navy-900">
              {t.directory.transparencyTitle}
            </h3>
            <p className="mt-1 text-sm text-slate-600 leading-relaxed">
              {t.directory.transparencyBody}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
