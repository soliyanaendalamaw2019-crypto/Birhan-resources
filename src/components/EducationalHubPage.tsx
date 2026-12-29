import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  BrainCircuit,
  CheckCircle2,
  ExternalLink,
  Flag,
  Globe2,
  GraduationCap,
  Info,
  RotateCcw,
  Search,
  Send,
  WifiOff,
  Youtube,
} from 'lucide-react';
import {
  EDU_LEVEL_OPTIONS,
  EDU_RESOURCE_TYPE_OPTIONS,
  EDU_SECTIONS,
  EDU_SUBCATEGORIES,
} from '../data/educationalDirectory';
import {
  EduLevelFilter,
  EduPricingStatus,
  EduResourceItem,
  EduResourceTypeFilter,
  EduSectionKey,
  Language,
} from '../types';

interface EducationalHubPageProps {
  language: Language;
  items: EduResourceItem[];
  initialSection: 'all' | EduSectionKey;
  initialSearchQuery?: string;
}

export function EducationalHubPage({
  language,
  items,
  initialSection,
  initialSearchQuery = '',
}: EducationalHubPageProps) {
  const isAm = language === 'am';
  const [activeSection, setActiveSection] = useState<'all' | EduSectionKey>(initialSection);
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [levelFilter, setLevelFilter] = useState<'all' | EduLevelFilter>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | EduResourceTypeFilter>('all');
  const [originFilter, setOriginFilter] = useState<'all' | 'Ethiopia' | 'International'>('all');
  const [pricingFilter, setPricingFilter] = useState<'all' | EduPricingStatus>('all');
  const [subjectFilter, setSubjectFilter] = useState<string>('all');
  const [savedOnly, setSavedOnly] = useState(false);
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem('birhan_saved_edu_v1');
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? (parsed as string[]) : [];
    } catch {
      return [];
    }
  });

  const toggleSaved = (id: string) => {
    setSavedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        window.localStorage.setItem('birhan_saved_edu_v1', JSON.stringify(next));
      } catch {
        // Ignore storage error
      }
      return next;
    });
  };

  useEffect(() => {
    setActiveSection(initialSection);
  }, [initialSection]);

  useEffect(() => {
    setSearchQuery(initialSearchQuery);
  }, [initialSearchQuery]);

  const allSubjects = useMemo(() => {
    const set = new Set<string>();
    items.forEach((item) => {
      item.subjects.forEach((s) => set.add(s));
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [items]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      if (activeSection === 'ai') {
        const isAi = item.section === 'ai' || item.resourceTypes.includes('AI tools');
        if (!isAi) return false;
      } else if (activeSection !== 'all' && item.section !== activeSection) {
        return false;
      }
      if (levelFilter !== 'all' && !item.educationLevels.includes(levelFilter)) return false;
      if (typeFilter !== 'all' && !item.resourceTypes.includes(typeFilter)) return false;
      if (originFilter !== 'all' && item.origin !== originFilter) return false;
      if (pricingFilter !== 'all' && item.pricing !== pricingFilter) return false;
      if (savedOnly && !savedIds.includes(item.id)) return false;
      if (subjectFilter !== 'all' && !item.subjects.includes(subjectFilter)) return false;

      if (!q) return true;
      const haystack = [
        item.name,
        item.description,
        item.subcategory,
        item.origin,
        item.pricing,
        item.aiPurpose ?? '',
        item.bestFor ?? '',
        item.url,
        ...item.educationLevels,
        ...item.subjects,
        ...item.resourceTypes,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [
    items,
    activeSection,
    searchQuery,
    levelFilter,
    typeFilter,
    originFilter,
    pricingFilter,
    subjectFilter,
    savedOnly,
    savedIds,
  ]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    levelFilter !== 'all' ||
    typeFilter !== 'all' ||
    originFilter !== 'all' ||
    pricingFilter !== 'all' ||
    subjectFilter !== 'all' ||
    savedOnly;

  const resetFilters = () => {
    setSearchQuery('');
    setLevelFilter('all');
    setTypeFilter('all');
    setOriginFilter('all');
    setPricingFilter('all');
    setSubjectFilter('all');
    setSavedOnly(false);
  };

  const renderSectionGroup = (sectionKey: EduSectionKey) => {
    const meta = EDU_SECTIONS.find((s) => s.key === sectionKey)!;
    const sectionItems = filteredItems.filter((item) => {
      if (sectionKey === 'ai') {
        return item.section === 'ai' || item.resourceTypes.includes('AI tools');
      }
      return item.section === sectionKey;
    });

    if (sectionItems.length === 0) return null;

    // Order subcategories according to EDU_SUBCATEGORIES, plus any custom subcategory names
    const knownOrder = EDU_SUBCATEGORIES[sectionKey];
    const groupMap = new Map<string, EduResourceItem[]>();
    sectionItems.forEach((item) => {
      const targetSubcat =
        sectionKey === 'ai' && item.section !== 'ai'
          ? 'AI Mathematics & Science Tools'
          : item.subcategory;
      const bucket = groupMap.get(targetSubcat) ?? [];
      bucket.push(item);
      groupMap.set(targetSubcat, bucket);
    });

    const orderedSubcats = [
      ...knownOrder.filter((sub) => groupMap.has(sub)),
      ...Array.from(groupMap.keys()).filter((sub) => !knownOrder.includes(sub)),
    ];

    const SectionIcon =
      sectionKey === 'ethiopian'
        ? GraduationCap
        : sectionKey === 'international'
          ? Globe2
          : BrainCircuit;

    return (
      <section key={sectionKey} className="pt-12 first:pt-8">
        <div className="pb-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div
              className={`w-11 h-11 rounded-lg flex items-center justify-center shrink-0 ${
                sectionKey === 'ethiopian'
                  ? 'bg-navy-900 text-gold-400'
                  : sectionKey === 'international'
                    ? 'bg-amber-100 text-navy-900'
                    : 'bg-navy-800 text-white'
              }`}
            >
              <SectionIcon className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy-900 tracking-tight">
                {meta.title}
              </h2>
              <p className="mt-1 text-sm sm:text-base text-slate-600">{meta.subtitle}</p>
            </div>
          </div>
          <p className="text-xs font-semibold text-slate-500 tabular-nums whitespace-nowrap shrink-0">
            {sectionItems.length} {sectionItems.length === 1 ? 'resource' : 'resources'}
          </p>
        </div>

        <div className="mt-8 space-y-10">
          {orderedSubcats.map((subcat) => {
            const subItems = groupMap.get(subcat) ?? [];
            const isTelegramGroup = subcat.toLowerCase().includes('telegram');
            return (
              <div key={subcat}>
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                  <h3 className="font-display font-bold text-lg sm:text-xl text-navy-900">
                    {subcat}
                  </h3>
                  {isTelegramGroup && (
                    <span className="text-xs text-amber-800">
                      Invite links (+...) are marked unverified until checked
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {subItems.map((item) => {
                    const isTelegram =
                      item.resourceTypes.includes('Telegram') && item.url.includes('t.me');
                    const isYouTube = item.url.includes('youtube.com');
                    const isAiCard = sectionKey === 'ai' || item.section === 'ai';
                    const ctaLabel = isTelegram
                      ? 'Join Channel'
                      : isAiCard
                        ? 'Visit Tool'
                        : 'Visit Website';

                    return (
                      <article
                        key={`${sectionKey}-${item.id}`}
                        className="p-5 sm:p-6 rounded-xl bg-white border border-slate-200 hover:border-navy-700/50 transition-colors flex flex-col justify-between"
                      >
                        <div>
                          {/* Header row: icon + pricing & status */}
                          <div className="flex items-start justify-between gap-3">
                            <div
                              className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                                isTelegram
                                  ? 'bg-sky-50 text-navy-900 border border-sky-200/70'
                                  : isYouTube
                                    ? 'bg-red-50 text-red-700 border border-red-200/70'
                                    : isAiCard
                                      ? 'bg-navy-900 text-gold-400'
                                      : 'bg-slate-100 text-navy-900'
                              }`}
                            >
                              {isTelegram ? (
                                <Send className="w-5 h-5" aria-hidden="true" />
                              ) : isYouTube ? (
                                <Youtube className="w-5 h-5" aria-hidden="true" />
                              ) : isAiCard ? (
                                <BrainCircuit className="w-5 h-5" aria-hidden="true" />
                              ) : (
                                <Globe2 className="w-5 h-5" aria-hidden="true" />
                              )}
                            </div>

                            <div className="text-right text-xs font-semibold">
                              <span
                                className={
                                  item.pricing === 'Free'
                                    ? 'text-emerald-800'
                                    : item.pricing === 'Paid'
                                      ? 'text-red-800'
                                      : 'text-amber-800'
                                }
                              >
                                {item.pricing}
                              </span>
                              <span className="text-slate-400 mx-1.5" aria-hidden="true">
                                ·
                              </span>
                              <span className="text-slate-500 font-medium">{item.origin}</span>
                            </div>
                          </div>

                          <h4 className="mt-4 font-display font-bold text-lg text-navy-900 leading-snug">
                            {item.name}
                          </h4>

                          <p className="mt-1 text-xs text-slate-500">
                            {item.educationLevels.join(', ')}
                          </p>

                          <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                            {item.description}
                          </p>

                          {isAiCard && (item.aiPurpose || item.bestFor) && (
                            <div className="mt-3 pt-3 border-t border-slate-100 space-y-1 text-xs text-slate-600">
                              {item.aiPurpose && (
                                <p>
                                  <span className="font-semibold text-navy-900">Purpose: </span>
                                  {item.aiPurpose}
                                </p>
                              )}
                              {item.bestFor && (
                                <p>
                                  <span className="font-semibold text-navy-900">Best for: </span>
                                  {item.bestFor === 'Both' ? 'Students & Teachers' : item.bestFor}
                                </p>
                              )}
                            </div>
                          )}

                          <div className="mt-3 space-y-1 text-xs text-slate-500">
                            <p className="truncate">
                              <span className="font-medium text-slate-700">Subjects:</span>{' '}
                              {item.subjects.slice(0, 4).join(', ')}
                              {item.subjects.length > 4 ? '…' : ''}
                            </p>
                            <p className="truncate">
                              <span className="font-medium text-slate-700">Type:</span>{' '}
                              {item.resourceTypes.join(' · ')}
                            </p>
                          </div>

                          {item.pricingNote && (
                            <p className="mt-2.5 text-xs text-slate-600 leading-relaxed">
                              {item.pricingNote}
                            </p>
                          )}

                          {/* Honest verification, registration, and offline notices */}
                          <div className="mt-3 space-y-1.5 text-xs">
                            {item.verificationStatus === 'unverified' && (
                              <p className="flex items-center gap-1.5 text-amber-800 font-medium">
                                <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                <span>Unverified invite link · Not verified as official</span>
                              </p>
                            )}
                            {item.verificationStatus === 'flagged' && (
                              <p className="flex items-center gap-1.5 text-red-700 font-medium">
                                <Flag className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                <span>Link flagged for review / may be unavailable</span>
                              </p>
                            )}
                            {item.offlineFriendly && (
                              <p className="flex items-center gap-1.5 text-navy-700 font-medium">
                                <WifiOff className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                <span>Supports offline / low-bandwidth learning</span>
                              </p>
                            )}
                            {item.requiresRegistration && (
                              <p className="flex items-center gap-1.5 text-slate-500">
                                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                <span>Free account or sign-up may be required</span>
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="mt-5 pt-4 border-t border-slate-100">
                          <div className="flex items-center gap-2">
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 ${
                                isTelegram
                                  ? 'bg-navy-900 hover:bg-navy-800 text-white'
                                  : isAiCard
                                    ? 'bg-navy-900 hover:bg-navy-800 text-white'
                                    : 'bg-gold-400 hover:bg-gold-300 text-navy-950 font-bold'
                              }`}
                            >
                              <span>{ctaLabel}</span>
                              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                            </a>
                            <button
                              type="button"
                              onClick={() => toggleSaved(item.id)}
                              aria-pressed={savedIds.includes(item.id)}
                              aria-label={
                                savedIds.includes(item.id)
                                  ? `Remove ${item.name} from saved`
                                  : `Save ${item.name}`
                              }
                              title={savedIds.includes(item.id) ? 'Saved' : 'Save link'}
                              className={`w-10 h-10 rounded-lg border inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 ${
                                savedIds.includes(item.id)
                                  ? 'bg-amber-50 border-gold-500 text-gold-700'
                                  : 'bg-white border-slate-200 text-slate-500 hover:text-navy-900 hover:border-slate-300'
                              }`}
                            >
                              <Bookmark
                                className={`w-4 h-4 ${savedIds.includes(item.id) ? 'fill-gold-400' : ''}`}
                                aria-hidden="true"
                              />
                            </button>
                          </div>
                          <p className="mt-2 text-[11px] text-slate-400 truncate text-center">
                            {item.url}
                          </p>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    );
  };

  return (
    <div className="bg-slate-50">
      {/* Header */}
      <section className="bg-navy-900 text-white py-12 lg:py-16 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-gold-400">
            {isAm ? 'የተሟላ የትምህርት ሊንክ ማውጫ' : 'Birhan Resources Link Directory'}
          </p>
          <h1 className="mt-2 font-display font-bold text-3xl sm:text-5xl tracking-tight leading-tight balance-text">
            {isAm ? 'የትምህርት ግብዓቶችን ያስሱ' : 'Explore Educational Resources'}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-3xl leading-relaxed">
            {isAm
              ? 'የኢትዮጵያ መማሪያ መጽሐፍትን፣ ዓለም አቀፍ የመማሪያ መድረኮችን፣ የቴሌግራም ቻናሎችን እና የኤአይ የትምህርት መሣሪያዎችን በቀጥታ ከዋና ምንጮቻቸው ያግኙ።'
              : 'Direct links to original Ethiopian educational portals, Telegram study communities, free global textbooks, offline platforms, and AI tools for learners and teachers. No external files are copied or hosted on our servers.'}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        {/* Major Section Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-200/80 rounded-lg">
          <button
            type="button"
            onClick={() => setActiveSection('all')}
            className={`px-4 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeSection === 'all'
                ? 'bg-navy-900 text-white shadow-sm'
                : 'text-slate-700 hover:text-navy-900 hover:bg-white/80'
            }`}
          >
            All Sections ({items.length})
          </button>
          {EDU_SECTIONS.map((sec, idx) => (
            <button
              key={sec.key}
              type="button"
              onClick={() => setActiveSection(sec.key)}
              className={`px-4 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeSection === sec.key
                  ? 'bg-navy-900 text-white shadow-sm'
                  : 'text-slate-700 hover:text-navy-900 hover:bg-white/80'
              }`}
            >
              {idx + 1}. {sec.shortTitle}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setSavedOnly((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              savedOnly
                ? 'bg-gold-400 text-navy-950 shadow-sm'
                : 'text-slate-700 hover:text-navy-900 hover:bg-white/80'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${savedOnly ? 'fill-navy-950' : ''}`} aria-hidden="true" />
            <span>Saved ({savedIds.length})</span>
          </button>
        </div>

        {/* Comprehensive Search & Multi-Filter Bar */}
        <div className="mt-5 p-4 sm:p-5 rounded-xl bg-white border border-slate-200">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 items-end">
            <div className="lg:col-span-4">
              <label htmlFor="hub-search" className="block text-xs font-semibold text-slate-700 mb-1">
                Search Directory
              </label>
              <div className="relative">
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="hub-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Grade, subject, AI tool, Telegram, or site..."
                  className="w-full h-10 pl-9 pr-3 rounded-lg border border-slate-300 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                />
              </div>
            </div>

            <div className="lg:col-span-2">
              <label htmlFor="hub-level" className="block text-xs font-semibold text-slate-700 mb-1">
                Education Level
              </label>
              <select
                id="hub-level"
                value={levelFilter}
                onChange={(e) => setLevelFilter(e.target.value as 'all' | EduLevelFilter)}
                className="w-full h-10 px-2.5 rounded-lg border border-slate-300 text-sm bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                <option value="all">All Levels</option>
                {EDU_LEVEL_OPTIONS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <label htmlFor="hub-type" className="block text-xs font-semibold text-slate-700 mb-1">
                Resource Type
              </label>
              <select
                id="hub-type"
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value as 'all' | EduResourceTypeFilter)}
                className="w-full h-10 px-2.5 rounded-lg border border-slate-300 text-sm bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                <option value="all">All Types</option>
                {EDU_RESOURCE_TYPE_OPTIONS.map((rt) => (
                  <option key={rt} value={rt}>
                    {rt}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <label htmlFor="hub-subject" className="block text-xs font-semibold text-slate-700 mb-1">
                Subject
              </label>
              <select
                id="hub-subject"
                value={subjectFilter}
                onChange={(e) => setSubjectFilter(e.target.value)}
                className="w-full h-10 px-2.5 rounded-lg border border-slate-300 text-sm bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                <option value="all">All Subjects</option>
                {allSubjects.map((sub) => (
                  <option key={sub} value={sub}>
                    {sub}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-1">
              <label htmlFor="hub-origin" className="block text-xs font-semibold text-slate-700 mb-1">
                Origin
              </label>
              <select
                id="hub-origin"
                value={originFilter}
                onChange={(e) =>
                  setOriginFilter(e.target.value as 'all' | 'Ethiopia' | 'International')
                }
                className="w-full h-10 px-2 rounded-lg border border-slate-300 text-sm bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                <option value="all">All</option>
                <option value="Ethiopia">Ethiopia</option>
                <option value="International">Global</option>
              </select>
            </div>

            <div className="lg:col-span-1">
              <label htmlFor="hub-pricing" className="block text-xs font-semibold text-slate-700 mb-1">
                Pricing
              </label>
              <select
                id="hub-pricing"
                value={pricingFilter}
                onChange={(e) => setPricingFilter(e.target.value as 'all' | EduPricingStatus)}
                className="w-full h-10 px-2 rounded-lg border border-slate-300 text-sm bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                <option value="all">All</option>
                <option value="Free">Free</option>
                <option value="Freemium">Freemium</option>
                <option value="Paid">Paid</option>
              </select>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-slate-600">
            <p className="tabular-nums font-medium">
              Showing {filteredItems.length} of {items.length} links
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 hover:text-gold-700 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>
        </div>

        {/* Rendered Directory Sections in Exact Requested Order */}
        {filteredItems.length === 0 ? (
          <div className="mt-10 p-12 rounded-xl bg-white border border-slate-200 text-center">
            <p className="font-display font-bold text-lg text-navy-900">
              No matching resources found
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Try adjusting your search keywords, education level, resource type, or pricing filter.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Reset Filters</span>
            </button>
          </div>
        ) : (
          <div>
            {activeSection === 'all' ? (
              <>
                {renderSectionGroup('ethiopian')}
                {renderSectionGroup('international')}
                {renderSectionGroup('ai')}
              </>
            ) : (
              renderSectionGroup(activeSection)
            )}
          </div>
        )}

        {/* Quality Control & Transparency Note */}
        <div className="mt-14 p-5 sm:p-6 rounded-xl bg-white border border-slate-200 flex items-start gap-3.5">
          <Info className="w-5 h-5 text-navy-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="text-sm text-slate-600 leading-relaxed space-y-1">
            <p className="font-semibold text-navy-900">Link Directory Notice & Pricing Transparency</p>
            <p>
              Birhan Resources connects you directly to original educational websites, Telegram channels, and AI tools—it does not copy or store external textbooks. Pricing labels (Free, Freemium, Paid) and registration notes reflect publicly available access terms and may change at the provider&apos;s discretion. Always verify private Telegram invitation links before joining.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
