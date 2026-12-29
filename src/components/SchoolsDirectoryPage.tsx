import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  Building2,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Globe2,
  GraduationCap,
  Info,
  Link2,
  Mail,
  MapPin,
  Phone,
  Plus,
  RotateCcw,
  Search,
  Send,
  X,
} from 'lucide-react';
import { BIRHAN_TELEGRAM_URL } from '../data/resources';
import {
  ADDIS_SUB_CITIES,
  buildSchoolMapsUrl,
  createSchoolSlug,
  SCHOOL_CATEGORY_TABS,
  SCHOOL_LEVEL_OPTIONS,
  SCHOOL_TYPE_OPTIONS,
} from '../data/schools';
import {
  AddisSubCity,
  Language,
  SchoolCategoryFilter,
  SchoolEntry,
  SchoolLevel,
  SchoolSortOption,
  SchoolType,
} from '../types';
import { isSafeHttpUrl } from '../utils/textbookStorage';

const PAGE_SIZE = 9;

interface SchoolsDirectoryPageProps {
  language: Language;
  schools: SchoolEntry[];
  selectedSlug: string | null;
  initialCategory?: SchoolCategoryFilter;
  onSelectSchool: (slug: string | null) => void;
  onSubmitSchool: (school: SchoolEntry) => void;
}

function getInitials(name: string): string {
  const words = name
    .replace(/\(.*?\)/g, '')
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0 && !['of', 'and', 'the'].includes(w.toLowerCase()));
  if (words.length === 0) return 'AA';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

function SchoolLogo({
  school,
  size = 'md',
}: {
  school: SchoolEntry;
  size?: 'md' | 'lg';
}) {
  const [failed, setFailed] = useState(false);
  const dim = size === 'lg' ? 'w-16 h-16 text-xl' : 'w-11 h-11 text-sm';
  const tone =
    school.schoolType === 'International'
      ? 'bg-navy-900 text-gold-400'
      : school.schoolType === 'Government'
        ? 'bg-navy-800 text-white'
        : 'bg-amber-100 text-navy-900';

  if (school.logoUrl && isSafeHttpUrl(school.logoUrl) && !failed) {
    return (
      <img
        src={school.logoUrl}
        alt={`${school.name} logo`}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`${dim} rounded-lg object-cover border border-slate-200 bg-white shrink-0`}
      />
    );
  }

  return (
    <div
      className={`${dim} ${tone} rounded-lg font-display font-bold flex items-center justify-center shrink-0`}
      aria-hidden="true"
    >
      {getInitials(school.name)}
    </div>
  );
}

export function SchoolsDirectoryPage({
  language,
  schools,
  selectedSlug,
  initialCategory = 'all',
  onSelectSchool,
  onSubmitSchool,
}: SchoolsDirectoryPageProps) {
  const isAm = language === 'am';

  const [categoryTab, setCategoryTab] = useState<SchoolCategoryFilter>(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [subCityFilter, setSubCityFilter] = useState<'all' | AddisSubCity>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | SchoolType>('all');
  const [levelFilter, setLevelFilter] = useState<'all' | SchoolLevel>('all');
  const [sortBy, setSortBy] = useState<SchoolSortOption>('verified');
  const [currentPage, setCurrentPage] = useState(1);
  const [copiedLink, setCopiedLink] = useState(false);
  const [savedOnly, setSavedOnly] = useState(false);
  const [savedSchoolIds, setSavedSchoolIds] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem('birhan_saved_schools_v1');
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? (parsed as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    setCategoryTab(initialCategory);
  }, [initialCategory]);

  const toggleSavedSchool = (id: string) => {
    setSavedSchoolIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        window.localStorage.setItem('birhan_saved_schools_v1', JSON.stringify(next));
      } catch {
        // Ignore storage error
      }
      return next;
    });
  };

  const handleCopyProfileLink = (slug: string) => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#schools/${slug}`;
    if (navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(shareUrl).then(() => {
        setCopiedLink(true);
        window.setTimeout(() => setCopiedLink(false), 2200);
      });
    }
  };

  // Public suggestion form (saved as pending until approved in Manager)
  const [showSubmitForm, setShowSubmitForm] = useState(false);
  const [subName, setSubName] = useState('');
  const [subType, setSubType] = useState<SchoolType>('Private');
  const [subCity, setSubCity] = useState<AddisSubCity>('Bole');
  const [subWoreda, setSubWoreda] = useState('');
  const [subAddress, setSubAddress] = useState('');
  const [subLevels, setSubLevels] = useState<SchoolLevel[]>(['Primary']);
  const [subPhone, setSubPhone] = useState('');
  const [subEmail, setSubEmail] = useState('');
  const [subWebsite, setSubWebsite] = useState('');
  const [subSocial, setSubSocial] = useState('');
  const [subDesc, setSubDesc] = useState('');
  const [subError, setSubError] = useState<string | null>(null);
  const [subNotice, setSubNotice] = useState<string | null>(null);

  // Only approved schools are shown in the public directory
  const publicSchools = useMemo(
    () => schools.filter((s) => s.approvalStatus === 'approved'),
    [schools],
  );

  const selectedSchool = useMemo(
    () => (selectedSlug ? publicSchools.find((s) => s.slug === selectedSlug) ?? null : null),
    [publicSchools, selectedSlug],
  );

  // Dynamic SEO title, meta description & Schema.org School JSON-LD
  useEffect(() => {
    const prevTitle = document.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc?.getAttribute('content') ?? '';

    const scriptId = 'school-profile-jsonld';
    const existingScript = document.getElementById(scriptId);
    if (existingScript) existingScript.remove();

    if (selectedSchool) {
      document.title = `${selectedSchool.name} – Addis Ababa Schools Directory | Birhan Resources`;
      if (metaDesc) {
        metaDesc.setAttribute('content', selectedSchool.description);
      }

      const jsonLd: Record<string, unknown> = {
        '@context': 'https://schema.org',
        '@type': 'School',
        name: selectedSchool.name,
        description: selectedSchool.description,
        address: {
          '@type': 'PostalAddress',
          streetAddress: selectedSchool.address,
          addressLocality: `${selectedSchool.subCity}, Addis Ababa`,
          addressCountry: 'ET',
        },
      };
      if (selectedSchool.website) jsonLd.url = selectedSchool.website;
      if (selectedSchool.phone) jsonLd.telephone = selectedSchool.phone;
      if (selectedSchool.email) jsonLd.email = selectedSchool.email;

      const script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    } else {
      document.title = 'Addis Ababa Schools Directory | Birhan Resources';
      if (metaDesc) {
        metaDesc.setAttribute(
          'content',
          'Discover government, private, and international schools across all 10 Addis Ababa sub-cities. Filter by location, educational level, and contact details.',
        );
      }
    }

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) metaDesc.setAttribute('content', prevDesc);
      const added = document.getElementById(scriptId);
      if (added) added.remove();
    };
  }, [selectedSchool]);

  const filteredSchools = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = publicSchools.filter((s) => {
      if (categoryTab !== 'all') {
        if (
          categoryTab === 'Government' ||
          categoryTab === 'Private' ||
          categoryTab === 'International'
        ) {
          if (s.schoolType !== categoryTab) return false;
        } else {
          if (!s.levels.includes(categoryTab)) return false;
        }
      }
      if (savedOnly && !savedSchoolIds.includes(s.id)) return false;
      if (subCityFilter !== 'all' && s.subCity !== subCityFilter) return false;
      if (typeFilter !== 'all' && s.schoolType !== typeFilter) return false;
      if (levelFilter !== 'all' && !s.levels.includes(levelFilter)) return false;

      if (!q) return true;
      const haystack = [
        s.name,
        s.subCity,
        s.woreda ?? '',
        s.address,
        s.schoolType,
        s.description,
        ...s.levels,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    const sorted = [...list];
    sorted.sort((a, b) => {
      if (sortBy === 'name-desc') return b.name.localeCompare(a.name);
      if (sortBy === 'sub-city') {
        const cmp = a.subCity.localeCompare(b.subCity);
        return cmp !== 0 ? cmp : a.name.localeCompare(b.name);
      }
      if (sortBy === 'verified') {
        if (a.verificationStatus !== b.verificationStatus) {
          return a.verificationStatus === 'verified' ? -1 : 1;
        }
        return a.name.localeCompare(b.name);
      }
      return a.name.localeCompare(b.name);
    });

    return sorted;
  }, [
    publicSchools,
    categoryTab,
    searchQuery,
    subCityFilter,
    typeFilter,
    levelFilter,
    sortBy,
    savedOnly,
    savedSchoolIds,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredSchools.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedSchools = filteredSchools.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [categoryTab, searchQuery, subCityFilter, typeFilter, levelFilter, sortBy, savedOnly]);

  const hasActiveFilters =
    categoryTab !== 'all' ||
    searchQuery.trim() !== '' ||
    subCityFilter !== 'all' ||
    typeFilter !== 'all' ||
    levelFilter !== 'all' ||
    savedOnly;

  const resetFilters = () => {
    setCategoryTab('all');
    setSearchQuery('');
    setSubCityFilter('all');
    setTypeFilter('all');
    setLevelFilter('all');
    setSortBy('verified');
    setSavedOnly(false);
    setCurrentPage(1);
  };

  const toggleSubLevel = (lvl: SchoolLevel) => {
    setSubLevels((prev) =>
      prev.includes(lvl) ? prev.filter((l) => l !== lvl) : [...prev, lvl],
    );
  };

  const handlePublicSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubError(null);
    setSubNotice(null);

    if (!subName.trim()) {
      setSubError('Please enter the school name.');
      return;
    }
    if (!subAddress.trim()) {
      setSubError('Please enter the school physical address or area.');
      return;
    }
    if (subLevels.length === 0) {
      setSubError('Please select at least one educational level.');
      return;
    }
    if (subWebsite.trim() && !isSafeHttpUrl(subWebsite)) {
      setSubError('Official website must start with https:// or http://.');
      return;
    }
    if (subSocial.trim() && !isSafeHttpUrl(subSocial)) {
      setSubError('Telegram or social media link must start with https:// or http://.');
      return;
    }
    if (!subDesc.trim()) {
      setSubError('Please write a short description of the school.');
      return;
    }

    const baseSlug = createSchoolSlug(subName.trim());
    const uniqueSlug = schools.some((s) => s.slug === baseSlug)
      ? `${baseSlug}-${Date.now().toString().slice(-4)}`
      : baseSlug;

    const entry: SchoolEntry = {
      id: `school-sub-${Date.now()}`,
      slug: uniqueSlug,
      name: subName.trim(),
      schoolType: subType,
      levels: subLevels,
      subCity: subCity,
      woreda: subWoreda.trim() || undefined,
      address: subAddress.trim(),
      phone: subPhone.trim() || undefined,
      email: subEmail.trim() || undefined,
      website: subWebsite.trim() || undefined,
      socialUrl: subSocial.trim() || undefined,
      mapsUrl: buildSchoolMapsUrl(subName.trim(), subCity),
      description: subDesc.trim(),
      verificationStatus: 'unverified',
      approvalStatus: 'pending',
      dateAdded: new Date().toISOString().slice(0, 10),
      isCustom: true,
    };

    onSubmitSchool(entry);
    setSubNotice(
      `"${entry.name}" was saved as a pending submission in this browser. It will remain hidden from the public directory until approved in Directory Manager.`,
    );
    setSubName('');
    setSubWoreda('');
    setSubAddress('');
    setSubPhone('');
    setSubEmail('');
    setSubWebsite('');
    setSubSocial('');
    setSubDesc('');
    setSubLevels(['Primary']);
  };

  /* ---- SCHOOL PROFILE VIEW (#schools/<slug>) ---- */
  if (selectedSlug) {
    if (!selectedSchool) {
      return (
        <div className="bg-slate-50 py-16">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="font-display font-bold text-2xl sm:text-3xl text-navy-900">
              School profile not found
            </h1>
            <p className="mt-3 text-slate-600">
              This school listing may have been removed or is pending approval.
            </p>
            <button
              type="button"
              onClick={() => onSelectSchool(null)}
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Addis Ababa Schools Directory</span>
            </button>
          </div>
        </div>
      );
    }

    const mapsLink =
      selectedSchool.mapsUrl && isSafeHttpUrl(selectedSchool.mapsUrl)
        ? selectedSchool.mapsUrl
        : buildSchoolMapsUrl(selectedSchool.name, selectedSchool.subCity);

    return (
      <div className="bg-slate-50">
        <section className="bg-navy-900 text-white py-10 lg:py-14 border-b border-navy-800">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => onSelectSchool(null)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-gold-300 hover:text-gold-200 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Addis Ababa Schools Directory</span>
            </button>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-start gap-5">
              <SchoolLogo school={selectedSchool} size="lg" />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-300">
                  <span>{selectedSchool.schoolType} School</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedSchool.subCity} Sub-City</span>
                  <span aria-hidden="true">·</span>
                  {selectedSchool.verificationStatus === 'verified' ? (
                    <span className="inline-flex items-center gap-1 text-emerald-300 font-semibold">
                      <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Verified listing</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-gold-300 font-semibold">
                      <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Unverified listing</span>
                    </span>
                  )}
                </div>
                <h1 className="mt-2 font-display font-bold text-3xl sm:text-4xl tracking-tight leading-tight balance-text">
                  {selectedSchool.name}
                </h1>
              </div>
            </div>
          </div>
        </section>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <article className="lg:col-span-8 p-6 sm:p-8 rounded-xl bg-white border border-slate-200 space-y-6">
              <div>
                <h2 className="font-display font-bold text-xl text-navy-900">About this school</h2>
                <p className="mt-2.5 text-base text-slate-700 leading-relaxed">
                  {selectedSchool.description}
                </p>
              </div>

              <div className="pt-5 border-t border-slate-200">
                <h2 className="font-display font-bold text-lg text-navy-900">
                  Educational Levels Offered
                </h2>
                <p className="mt-2 text-sm sm:text-base text-slate-700">
                  {selectedSchool.levels.join(' · ')}
                </p>
              </div>

              <div className="pt-5 border-t border-slate-200">
                <h2 className="font-display font-bold text-lg text-navy-900">
                  Location &amp; Address
                </h2>
                <div className="mt-3 space-y-2 text-sm sm:text-base text-slate-700">
                  <p className="flex items-start gap-2.5">
                    <MapPin className="w-5 h-5 text-navy-700 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      {selectedSchool.address}
                      {selectedSchool.woreda ? ` (${selectedSchool.woreda})` : ''}
                    </span>
                  </p>
                  <p className="text-sm text-slate-500 pl-7">
                    Sub-City: <strong className="text-slate-700">{selectedSchool.subCity}</strong>, Addis Ababa, Ethiopia
                  </p>
                </div>
              </div>

              {selectedSchool.verificationStatus === 'unverified' && (
                <div className="p-4 rounded-lg bg-amber-50 border border-amber-200 flex items-start gap-2.5 text-sm text-amber-900">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <p>
                    Some details for this school (such as direct portal URL or phone number) are awaiting verification. Confirm directly with the school before visiting or applying.
                  </p>
                </div>
              )}
            </article>

            <aside className="lg:col-span-4 p-6 rounded-xl bg-white border border-slate-200 space-y-5">
              <h2 className="font-display font-bold text-lg text-navy-900">
                Contact &amp; Links
              </h2>

              <div className="space-y-3 text-sm">
                {selectedSchool.phone ? (
                  <p className="flex items-center gap-2.5 text-slate-700">
                    <Phone className="w-4 h-4 text-navy-700 shrink-0" aria-hidden="true" />
                    <a
                      href={`tel:${selectedSchool.phone.replace(/\s+/g, '')}`}
                      className="hover:text-navy-900 font-medium tabular-nums"
                    >
                      {selectedSchool.phone}
                    </a>
                  </p>
                ) : (
                  <p className="flex items-center gap-2.5 text-slate-400">
                    <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Phone number not listed</span>
                  </p>
                )}

                {selectedSchool.email ? (
                  <p className="flex items-center gap-2.5 text-slate-700 min-w-0">
                    <Mail className="w-4 h-4 text-navy-700 shrink-0" aria-hidden="true" />
                    <a
                      href={`mailto:${selectedSchool.email}`}
                      className="hover:text-navy-900 truncate font-medium"
                    >
                      {selectedSchool.email}
                    </a>
                  </p>
                ) : (
                  <p className="flex items-center gap-2.5 text-slate-400">
                    <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Email not listed</span>
                  </p>
                )}
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-2.5">
                {selectedSchool.website && isSafeHttpUrl(selectedSchool.website) && (
                  <a
                    href={selectedSchool.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <Globe2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Official Website</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                )}

                {selectedSchool.socialUrl && isSafeHttpUrl(selectedSchool.socialUrl) && (
                  <a
                    href={selectedSchool.socialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-navy-900 text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Telegram / Social</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                )}

                <a
                  href={mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-gold-400 hover:bg-gold-300 text-navy-950 text-sm font-bold transition-colors whitespace-nowrap"
                >
                  <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Directions on Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => toggleSavedSchool(selectedSchool.id)}
                    className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      savedSchoolIds.includes(selectedSchool.id)
                        ? 'bg-amber-50 border-gold-500 text-gold-700'
                        : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Bookmark
                      className={`w-3.5 h-3.5 shrink-0 ${savedSchoolIds.includes(selectedSchool.id) ? 'fill-gold-400' : ''}`}
                      aria-hidden="true"
                    />
                    <span>{savedSchoolIds.includes(selectedSchool.id) ? 'Saved' : 'Save School'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopyProfileLink(selectedSchool.slug)}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0" aria-hidden="true" />
                        <span>Copied Link</span>
                      </>
                    ) : (
                      <>
                        <Link2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>Copy Link</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </aside>
          </div>

          {/* Tutor CTA */}
          <div className="p-6 sm:p-8 rounded-xl bg-navy-900 text-white flex flex-col md:flex-row md:items-center md:justify-between gap-5">
            <div>
              <p className="text-sm font-semibold text-gold-400">Private Study Support</p>
              <h2 className="mt-1 font-display font-bold text-xl sm:text-2xl">
                Looking for a Private Tutor?
              </h2>
              <p className="mt-1 text-sm text-slate-300">
                Connect with Birhan Tutors on Telegram for tutoring updates, study guides, and learning support.
              </p>
            </div>
            <a
              href={BIRHAN_TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-gold-400 hover:bg-gold-300 text-navy-950 text-sm font-bold transition-colors whitespace-nowrap shrink-0"
            >
              <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Find a Tutor on Birhan Tutors</span>
              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    );
  }

  /* ---- MAIN DIRECTORY VIEW (#schools) ---- */
  return (
    <div className="bg-slate-50">
      {/* Header Banner */}
      <section className="bg-navy-900 text-white py-12 lg:py-16 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-gold-400">
              {isAm ? 'የአዲስ አበባ ትምህርት ቤቶች' : 'Birhan Resources School Finder'}
            </p>
            <h1 className="mt-2 font-display font-bold text-3xl sm:text-5xl tracking-tight leading-tight balance-text">
              {isAm ? 'የአዲስ አበባ ትምህርት ቤቶች ማውጫ' : 'Addis Ababa Schools Directory'}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-200 leading-relaxed">
              {isAm
                ? 'በአዲስ አበባ የሚገኙ የመንግሥት፣ የግል እና ዓለም አቀፍ ትምህርት ቤቶችን፣ አድራሻቸውን እና የትምህርት ደረጃቸውን በቀላሉ ያግኙ።'
                : 'Discover schools across Addis Ababa. Find school information, locations, educational levels, and contact details.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setShowSubmitForm((prev) => !prev);
              setSubError(null);
              setSubNotice(null);
            }}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-gold-400 hover:bg-gold-300 text-navy-950 text-sm font-bold transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer"
          >
            {showSubmitForm ? (
              <>
                <X className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Close Suggestion Form</span>
              </>
            ) : (
              <>
                <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Suggest a School</span>
              </>
            )}
          </button>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12 space-y-8">
        {/* Prominent Private Tutor CTA */}
        <div className="p-5 sm:p-6 rounded-xl bg-navy-900 text-white flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-gold-400 text-navy-950 flex items-center justify-center shrink-0">
              <GraduationCap className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display font-bold text-lg text-white">
                Looking for a Private Tutor? Find a Tutor on Birhan Tutors.
              </h2>
              <p className="text-sm text-slate-300 mt-0.5">
                No login required to browse schools. Open our Telegram community to connect with Birhan Tutors.
              </p>
            </div>
          </div>
          <a
            href={BIRHAN_TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-gold-400 hover:bg-gold-300 text-navy-950 text-sm font-bold transition-colors whitespace-nowrap shrink-0"
          >
            <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Find a Tutor on Birhan Tutors</span>
            <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </div>

        {/* Collapsible Public School Submission Form (saved as pending) */}
        {showSubmitForm && (
          <form
            onSubmit={handlePublicSubmit}
            className="p-6 rounded-xl bg-white border border-slate-200 space-y-4"
          >
            <div>
              <h2 className="font-display font-bold text-xl text-navy-900">
                Suggest a School Listing
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Submitted schools are saved as <strong>pending</strong> and stay hidden from the public directory until approved in Directory Manager. Only share accurate, public information.
              </p>
            </div>

            {subError && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs sm:text-sm text-red-800">
                {subError}
              </div>
            )}
            {subNotice && (
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs sm:text-sm text-emerald-800 flex items-start gap-2">
                <Check className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{subNotice}</span>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <label htmlFor="sub-name" className="block text-xs font-semibold text-slate-700 mb-1">
                  School Name *
                </label>
                <input
                  id="sub-name"
                  type="text"
                  value={subName}
                  onChange={(e) => setSubName(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                />
              </div>
              <div>
                <label htmlFor="sub-type" className="block text-xs font-semibold text-slate-700 mb-1">
                  School Type *
                </label>
                <select
                  id="sub-type"
                  value={subType}
                  onChange={(e) => setSubType(e.target.value as SchoolType)}
                  className="w-full h-10 px-2.5 rounded-lg border border-slate-300 text-sm bg-white"
                >
                  {SCHOOL_TYPE_OPTIONS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="sub-city" className="block text-xs font-semibold text-slate-700 mb-1">
                  Addis Ababa Sub-City *
                </label>
                <select
                  id="sub-city"
                  value={subCity}
                  onChange={(e) => setSubCity(e.target.value as AddisSubCity)}
                  className="w-full h-10 px-2.5 rounded-lg border border-slate-300 text-sm bg-white"
                >
                  {ADDIS_SUB_CITIES.map((sc) => (
                    <option key={sc} value={sc}>
                      {sc}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="sub-woreda" className="block text-xs font-semibold text-slate-700 mb-1">
                  Woreda (optional)
                </label>
                <input
                  id="sub-woreda"
                  type="text"
                  value={subWoreda}
                  onChange={(e) => setSubWoreda(e.target.value)}
                  placeholder="e.g. Woreda 03"
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label htmlFor="sub-address" className="block text-xs font-semibold text-slate-700 mb-1">
                  Physical Address / Area *
                </label>
                <input
                  id="sub-address"
                  type="text"
                  value={subAddress}
                  onChange={(e) => setSubAddress(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label htmlFor="sub-phone" className="block text-xs font-semibold text-slate-700 mb-1">
                  Phone Number (optional)
                </label>
                <input
                  id="sub-phone"
                  type="tel"
                  value={subPhone}
                  onChange={(e) => setSubPhone(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label htmlFor="sub-email" className="block text-xs font-semibold text-slate-700 mb-1">
                  Email Address (optional)
                </label>
                <input
                  id="sub-email"
                  type="email"
                  value={subEmail}
                  onChange={(e) => setSubEmail(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label htmlFor="sub-website" className="block text-xs font-semibold text-slate-700 mb-1">
                  Official Website (optional)
                </label>
                <input
                  id="sub-website"
                  type="url"
                  value={subWebsite}
                  onChange={(e) => setSubWebsite(e.target.value)}
                  placeholder="https://..."
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm"
                />
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                Educational Levels Offered *
              </span>
              <div className="flex flex-wrap gap-2">
                {SCHOOL_LEVEL_OPTIONS.map((lvl) => {
                  const active = subLevels.includes(lvl);
                  return (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => toggleSubLevel(lvl)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                        active
                          ? 'bg-navy-900 text-white border-navy-900'
                          : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      {lvl}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="sub-social" className="block text-xs font-semibold text-slate-700 mb-1">
                  Telegram / Social Media Link (optional)
                </label>
                <input
                  id="sub-social"
                  type="url"
                  value={subSocial}
                  onChange={(e) => setSubSocial(e.target.value)}
                  placeholder="https://t.me/..."
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label htmlFor="sub-desc" className="block text-xs font-semibold text-slate-700 mb-1">
                  Short Description *
                </label>
                <input
                  id="sub-desc"
                  type="text"
                  value={subDesc}
                  onChange={(e) => setSubDesc(e.target.value)}
                  placeholder="Curriculum, focus, or notable programs..."
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm"
                />
              </div>
            </div>

            <div className="flex items-center gap-3 pt-1">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold cursor-pointer"
              >
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Submit for Review</span>
              </button>
              <button
                type="button"
                onClick={() => setShowSubmitForm(false)}
                className="px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-navy-900 cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-200/80 rounded-lg">
          {SCHOOL_CATEGORY_TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setCategoryTab(tab.key)}
              className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                categoryTab === tab.key
                  ? 'bg-navy-900 text-white shadow-sm'
                  : 'text-slate-700 hover:text-navy-900 hover:bg-white/80'
              }`}
            >
              {tab.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setSavedOnly((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              savedOnly
                ? 'bg-gold-400 text-navy-950 shadow-sm'
                : 'text-slate-700 hover:text-navy-900 hover:bg-white/80'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${savedOnly ? 'fill-navy-950' : ''}`} aria-hidden="true" />
            <span>Saved ({savedSchoolIds.length})</span>
          </button>
        </div>

        {/* Search, Location, Level, Type & Sort Controls */}
        <div className="p-4 sm:p-5 rounded-xl bg-white border border-slate-200">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 items-end">
            <div className="lg:col-span-4">
              <label htmlFor="school-search" className="block text-xs font-semibold text-slate-700 mb-1">
                Search Schools
              </label>
              <div className="relative">
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="school-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="School name, sub-city, category, or level..."
                  className="w-full h-10 pl-9 pr-3 rounded-lg border border-slate-300 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                />
              </div>
            </div>

            <div className="lg:col-span-2">
              <label htmlFor="school-subcity" className="block text-xs font-semibold text-slate-700 mb-1">
                Sub-City
              </label>
              <select
                id="school-subcity"
                value={subCityFilter}
                onChange={(e) => setSubCityFilter(e.target.value as 'all' | AddisSubCity)}
                className="w-full h-10 px-2.5 rounded-lg border border-slate-300 text-sm bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                <option value="all">All 10 Sub-Cities</option>
                {ADDIS_SUB_CITIES.map((sc) => (
                  <option key={sc} value={sc}>
                    {sc}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <label htmlFor="school-type" className="block text-xs font-semibold text-slate-700 mb-1">
                School Type
              </label>
              <select
                id="school-type"
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value as 'all' | SchoolType)}
                className="w-full h-10 px-2.5 rounded-lg border border-slate-300 text-sm bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                <option value="all">All Types</option>
                {SCHOOL_TYPE_OPTIONS.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <label htmlFor="school-level" className="block text-xs font-semibold text-slate-700 mb-1">
                Educational Level
              </label>
              <select
                id="school-level"
                value={levelFilter}
                onChange={(e) => setLevelFilter(e.target.value as 'all' | SchoolLevel)}
                className="w-full h-10 px-2.5 rounded-lg border border-slate-300 text-sm bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                <option value="all">All Levels</option>
                {SCHOOL_LEVEL_OPTIONS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <label htmlFor="school-sort" className="block text-xs font-semibold text-slate-700 mb-1">
                Sort By
              </label>
              <select
                id="school-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SchoolSortOption)}
                className="w-full h-10 px-2.5 rounded-lg border border-slate-300 text-sm bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                <option value="verified">Verified First</option>
                <option value="name-asc">Name (A–Z)</option>
                <option value="name-desc">Name (Z–A)</option>
                <option value="sub-city">Sub-City (A–Z)</option>
              </select>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-slate-600">
            <p className="tabular-nums font-medium">
              {filteredSchools.length === 0
                ? '0 matching schools'
                : `Showing ${(safePage - 1) * PAGE_SIZE + 1}–${Math.min(
                    safePage * PAGE_SIZE,
                    filteredSchools.length,
                  )} of ${filteredSchools.length} schools`}
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 hover:text-gold-700 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Clear Filters</span>
              </button>
            )}
          </div>
        </div>

        {/* School Cards Grid */}
        {paginatedSchools.length === 0 ? (
          <div className="p-12 rounded-xl bg-white border border-slate-200 text-center">
            <Building2 className="w-10 h-10 text-slate-400 mx-auto" aria-hidden="true" />
            <p className="mt-3 font-display font-bold text-lg text-navy-900">
              No schools match your filters
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Try clearing your search term or selecting a different sub-city, category, or level.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Clear Filters</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginatedSchools.map((school) => (
              <article
                key={school.id}
                className="p-6 rounded-xl bg-white border border-slate-200 hover:border-navy-700/50 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <SchoolLogo school={school} />
                    <div className="text-right text-xs font-semibold">
                      <p className="text-slate-700">{school.schoolType}</p>
                      {school.verificationStatus === 'verified' ? (
                        <p className="mt-0.5 inline-flex items-center gap-1 text-emerald-800">
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>Verified</span>
                        </p>
                      ) : (
                        <p className="mt-0.5 inline-flex items-center gap-1 text-amber-800">
                          <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>Unverified</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <h3 className="mt-4 font-display font-bold text-lg text-navy-900 leading-snug">
                    <button
                      type="button"
                      onClick={() => onSelectSchool(school.slug)}
                      className="text-left hover:text-gold-700 transition-colors cursor-pointer"
                    >
                      {school.name}
                    </button>
                  </h3>

                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-600 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-navy-700 shrink-0" aria-hidden="true" />
                    <span>
                      {school.subCity}
                      {school.woreda ? ` · ${school.woreda}` : ''}
                    </span>
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {school.levels.join(' · ')}
                  </p>

                  <p className="mt-3 text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {school.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectSchool(school.slug)}
                      className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
                    >
                      View Profile
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleSavedSchool(school.id)}
                      aria-pressed={savedSchoolIds.includes(school.id)}
                      aria-label={
                        savedSchoolIds.includes(school.id)
                          ? `Remove ${school.name} from saved`
                          : `Save ${school.name}`
                      }
                      title={savedSchoolIds.includes(school.id) ? 'Saved' : 'Save school'}
                      className={`w-9 h-9 rounded-lg border inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                        savedSchoolIds.includes(school.id)
                          ? 'bg-amber-50 border-gold-500 text-gold-700'
                          : 'bg-white border-slate-200 text-slate-500 hover:text-navy-900 hover:border-slate-300'
                      }`}
                    >
                      <Bookmark
                        className={`w-4 h-4 ${savedSchoolIds.includes(school.id) ? 'fill-gold-400' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                  {school.website && isSafeHttpUrl(school.website) && (
                    <a
                      href={school.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-navy-900 hover:text-gold-700 whitespace-nowrap"
                    >
                      <span>Website</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <nav
            aria-label="Schools pagination"
            className="flex flex-wrap items-center justify-center gap-2 pt-2"
          >
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => {
                setCurrentPage((p) => Math.max(1, p - 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>Previous</span>
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
              <button
                key={pageNum}
                type="button"
                onClick={() => {
                  setCurrentPage(pageNum);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                aria-current={pageNum === safePage ? 'page' : undefined}
                className={`w-10 h-10 rounded-lg text-sm font-semibold tabular-nums transition-colors cursor-pointer ${
                  pageNum === safePage
                    ? 'bg-navy-900 text-white'
                    : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {pageNum}
              </button>
            ))}

            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => {
                setCurrentPage((p) => Math.min(totalPages, p + 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </nav>
        )}

        {/* Verification & Local Storage Transparency Note */}
        <div className="p-5 sm:p-6 rounded-xl bg-white border border-slate-200 flex items-start gap-3.5">
          <Info className="w-5 h-5 text-navy-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="text-sm text-slate-600 leading-relaxed space-y-1">
            <p className="font-semibold text-navy-900">About School Data &amp; Verification</p>
            <p>
              Listings marked <strong>Verified</strong> include publicly confirmed official websites or Addis Ababa Education Bureau SIMS portals. Listings marked <strong>Unverified</strong> omit unconfirmed contact numbers and portal links. Because this website runs without Firebase or a backend database, any newly suggested schools are stored locally in this browser until reviewed in Directory Manager.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
