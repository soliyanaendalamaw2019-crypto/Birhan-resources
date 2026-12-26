import { useMemo, useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { RESOURCE_CATEGORIES } from '../data/resources';
import { Translations } from '../data/translations';
import { CategoryGroup, GradeFilter, Language, SubjectFilter } from '../types';
import { ResourceIcon } from './ResourceIcon';

interface CategoryDirectorySectionProps {
  language: Language;
  searchQuery: string;
  onClearSearch: () => void;
  onSelectCategoryFilter: (grade: GradeFilter, subject: SubjectFilter) => void;
  t: Translations;
  standalone?: boolean;
}

export function CategoryDirectorySection({
  language,
  searchQuery,
  onClearSearch,
  onSelectCategoryFilter,
  t,
  standalone = false,
}: CategoryDirectorySectionProps) {
  const [activeGroup, setActiveGroup] = useState<CategoryGroup>('all');

  const filteredCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return RESOURCE_CATEGORIES.filter((cat) => {
      const matchesGroup = activeGroup === 'all' || cat.group === activeGroup;
      if (!matchesGroup) return false;
      if (!query) return true;
      const haystack = [
        cat.title.en,
        cat.title.am,
        cat.description.en,
        cat.description.am,
        cat.focusLine.en,
        cat.focusLine.am,
        cat.primaryDestinationName,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });
  }, [activeGroup, searchQuery]);

  const tabs: { key: CategoryGroup; label: string }[] = [
    { key: 'all', label: t.categories.tabs.all },
    { key: 'grades', label: t.categories.tabs.grades },
    { key: 'exams', label: t.categories.tabs.exams },
    { key: 'subjects', label: t.categories.tabs.subjects },
  ];

  const HeadingTag = standalone ? 'h1' : 'h2';

  return (
    <section
      id="resource-categories"
      className={`${standalone ? 'py-14 lg:py-18' : 'py-16 lg:py-20'} bg-slate-50 border-b border-slate-200`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-gold-700">{t.categories.sectionLabel}</p>
            <HeadingTag className="mt-2 font-display font-bold text-3xl sm:text-4xl text-navy-900 tracking-tight balance-text">
              {t.categories.heading}
            </HeadingTag>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              {t.categories.subheading}
            </p>
          </div>

          {/* Interactive category group tabs */}
          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/80 rounded-lg self-start lg:self-auto"
            role="tablist"
            aria-label="Category groups"
          >
            {tabs.map((tab) => {
              const selected = activeGroup === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveGroup(tab.key)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-900 ${
                    selected
                      ? 'bg-navy-900 text-white shadow-sm'
                      : 'text-slate-700 hover:text-navy-900 hover:bg-white/70'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category cards grid */}
        {filteredCategories.length === 0 ? (
          <div className="mt-10 p-10 rounded-xl bg-white border border-slate-200 text-center">
            <p className="text-base font-medium text-slate-700">{t.categories.noResults}</p>
            <button
              type="button"
              onClick={() => {
                setActiveGroup('all');
                onClearSearch();
              }}
              className="mt-4 inline-flex items-center px-4 py-2 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              {t.categories.resetSearch}
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredCategories.map((category) => (
              <article
                key={category.id}
                className="group p-6 rounded-xl bg-white border border-slate-200 hover:border-navy-700/40 transition-colors duration-150 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="w-10 h-10 rounded-lg bg-navy-900/5 text-navy-900 group-hover:bg-navy-900 group-hover:text-gold-400 transition-colors flex items-center justify-center shrink-0">
                      <ResourceIcon name={category.icon} className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-semibold text-slate-400 tabular-nums">
                      {category.number}.
                    </span>
                  </div>

                  <p className="mt-4 text-xs text-slate-500">
                    {category.focusLine[language]}
                  </p>
                  <h3 className="mt-1 font-display font-bold text-lg text-navy-900 leading-snug">
                    {category.title[language]}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {category.description[language]}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      onSelectCategoryFilter(category.targetGrade, category.targetSubject)
                    }
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-gold-700 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded-sm whitespace-nowrap"
                  >
                    <span>{t.categories.filterMatching}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>

                  <a
                    href={category.primaryExternalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`${category.primaryDestinationName} — ${t.categories.externalNotice}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-navy-900 transition-colors whitespace-nowrap"
                  >
                    <span>{category.primaryExternalLabel[language]}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
