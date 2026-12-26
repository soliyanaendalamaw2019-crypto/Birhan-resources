import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Download,
  ExternalLink,
  Eye,
  Loader2,
  RotateCcw,
  Search,
  Settings2,
} from 'lucide-react';
import {
  ALL_TEXTBOOK_LANGUAGES,
  ALL_TEXTBOOK_SUBJECTS,
  GRADE_BAND_OPTIONS,
  GRADE_ORDER,
  OFFICIAL_TEXTBOOK_SOURCES,
  TEXTBOOKS_BANNER_URL,
} from '../data/textbooks';
import {
  Language,
  TextbookEntry,
  TextbookGrade,
  TextbookGradeBand,
  TextbookLanguage,
  TextbookSort,
  TextbookSubject,
} from '../types';
import { getStoredBlob, isSafeHttpUrl } from '../utils/textbookStorage';
import { PdfPreviewModal } from './PdfPreviewModal';
import { TextbookAdminPanel } from './TextbookAdminPanel';
import { TextbookCover } from './TextbookCover';

interface TextbookLibrarySectionProps {
  language: Language;
  textbooks: TextbookEntry[];
  initialBand: TextbookGradeBand;
  onSaveBook: (entry: TextbookEntry, isEdit: boolean) => void;
  onDeleteBook: (entry: TextbookEntry) => void;
  onRestoreDefaults: () => void;
}

export function TextbookLibrarySection({
  language,
  textbooks,
  initialBand,
  onSaveBook,
  onDeleteBook,
  onRestoreDefaults,
}: TextbookLibrarySectionProps) {
  const [gradeBand, setGradeBand] = useState<TextbookGradeBand>(initialBand);
  const [gradeFilter, setGradeFilter] = useState<'all' | TextbookGrade>('all');
  const [subjectFilter, setSubjectFilter] = useState<'all' | TextbookSubject>('all');
  const [languageFilter, setLanguageFilter] = useState<'all' | TextbookLanguage>('all');
  const [sortBy, setSortBy] = useState<TextbookSort>('recent');
  const [searchQuery, setSearchQuery] = useState('');
  const [adminOpen, setAdminOpen] = useState(false);
  const [bannerFailed, setBannerFailed] = useState(false);

  const [actionLoadingId, setActionLoadingId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const [previewBook, setPreviewBook] = useState<TextbookEntry | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [previewLoading, setPreviewLoading] = useState(false);
  const [previewError, setPreviewError] = useState<string | null>(null);
  const [previewBlobUrl, setPreviewBlobUrl] = useState<string | null>(null);

  useEffect(() => {
    setGradeBand(initialBand);
    setGradeFilter('all');
  }, [initialBand]);

  useEffect(() => {
    return () => {
      if (previewBlobUrl) {
        URL.revokeObjectURL(previewBlobUrl);
      }
    };
  }, [previewBlobUrl]);

  const gradeOptionsForBand = useMemo(() => {
    if (gradeBand === 'all') return GRADE_ORDER;
    if (gradeBand === 'kg') return GRADE_ORDER.filter((g) => g.startsWith('KG'));
    if (gradeBand === 'grade-1-6') {
      return GRADE_ORDER.filter((g) => {
        const n = Number(g.replace('Grade ', ''));
        return n >= 1 && n <= 6;
      });
    }
    if (gradeBand === 'grade-7-8') {
      return ['Grade 7', 'Grade 8'] as TextbookGrade[];
    }
    if (gradeBand === 'grade-9-10') {
      return ['Grade 9', 'Grade 10'] as TextbookGrade[];
    }
    return ['Grade 11', 'Grade 12'] as TextbookGrade[];
  }, [gradeBand]);

  const filteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = textbooks.filter((book) => {
      if (gradeBand !== 'all' && book.gradeBand !== gradeBand) return false;
      if (gradeFilter !== 'all' && book.grade !== gradeFilter) return false;
      if (subjectFilter !== 'all' && book.subject !== subjectFilter) return false;
      if (languageFilter !== 'all' && book.language !== languageFilter) return false;
      if (!q) return true;
      const haystack = [
        book.title,
        book.description,
        book.grade,
        book.subject,
        book.language,
        book.sourceName,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    const sorted = [...list];
    if (sortBy === 'recent') {
      sorted.sort((a, b) => b.dateAdded.localeCompare(a.dateAdded));
    } else if (sortBy === 'title-asc') {
      sorted.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === 'title-desc') {
      sorted.sort((a, b) => b.title.localeCompare(a.title));
    } else if (sortBy === 'grade') {
      sorted.sort((a, b) => GRADE_ORDER.indexOf(a.grade) - GRADE_ORDER.indexOf(b.grade));
    }
    return sorted;
  }, [textbooks, gradeBand, gradeFilter, subjectFilter, languageFilter, searchQuery, sortBy]);

  const hasFilters =
    gradeBand !== 'all' ||
    gradeFilter !== 'all' ||
    subjectFilter !== 'all' ||
    languageFilter !== 'all' ||
    searchQuery.trim() !== '';

  const resetFilters = () => {
    setGradeBand('all');
    setGradeFilter('all');
    setSubjectFilter('all');
    setLanguageFilter('all');
    setSearchQuery('');
    setSortBy('recent');
  };

  const handleDownloadBook = async (book: TextbookEntry) => {
    setActionError(null);
    if (book.resourceKind === 'uploaded-pdf') {
      if (!book.pdfStorageKey) {
        setActionError('This uploaded PDF file is no longer available in browser storage.');
        return;
      }
      setActionLoadingId(book.id);
      try {
        const blob = await getStoredBlob(book.pdfStorageKey);
        if (!blob) {
          setActionError('Could not find the PDF file in browser storage.');
          return;
        }
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = book.pdfFileName || `${book.title.replace(/\s+/g, '_')}.pdf`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      } catch {
        setActionError('Failed to prepare PDF download. Please try again.');
      } finally {
        setActionLoadingId(null);
      }
      return;
    }

    if (!isSafeHttpUrl(book.downloadUrl)) {
      setActionError('This textbook entry does not have a valid download link yet.');
      return;
    }

    const a = document.createElement('a');
    a.href = book.downloadUrl;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleOpenPreview = async (book: TextbookEntry) => {
    setPreviewBook(book);
    setPreviewError(null);
    setPreviewLoading(true);
    if (previewBlobUrl) {
      URL.revokeObjectURL(previewBlobUrl);
      setPreviewBlobUrl(null);
    }

    if (book.resourceKind === 'uploaded-pdf') {
      if (!book.pdfStorageKey) {
        setPreviewError('Uploaded PDF data is missing from local storage.');
        setPreviewLoading(false);
        return;
      }
      try {
        const blob = await getStoredBlob(book.pdfStorageKey);
        if (!blob) {
          setPreviewError('Could not load the stored PDF file.');
          setPreviewLoading(false);
          return;
        }
        const url = URL.createObjectURL(blob);
        setPreviewBlobUrl(url);
        setPreviewUrl(url);
      } catch {
        setPreviewError('An error occurred while reading the local PDF.');
      } finally {
        setPreviewLoading(false);
      }
      return;
    }

    if (!isSafeHttpUrl(book.downloadUrl)) {
      setPreviewError('No valid PDF link is available to preview.');
      setPreviewLoading(false);
      return;
    }

    setPreviewUrl(book.downloadUrl);
    setPreviewLoading(false);
  };

  const handleClosePreview = () => {
    setPreviewBook(null);
    setPreviewUrl(null);
    setPreviewError(null);
    if (previewBlobUrl) {
      URL.revokeObjectURL(previewBlobUrl);
      setPreviewBlobUrl(null);
    }
  };

  const isAm = language === 'am';

  return (
    <div className="bg-slate-50">
      {/* Header Banner */}
      <section className="bg-navy-900 text-white border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-semibold text-gold-400">
              {isAm ? 'የኢትዮጵያ መማሪያ መጽሐፍት ቤተ-መጽሐፍት' : 'Birhan Digital Textbook Library'}
            </p>
            <h1 className="mt-2 font-display font-bold text-3xl sm:text-5xl tracking-tight leading-tight balance-text">
              {isAm
                ? 'የኢትዮጵያ መማሪያ መጽሐፍት – ነጻ ፒዲኤፍ'
                : 'Ethiopian Textbooks – Free PDF Downloads'}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
              {isAm
                ? 'ከመዋዕለ ሕፃናት (KG) እስከ 12ኛ ክፍል የተዘጋጁ የኢትዮጵያ ሥርዓተ ትምህርት መጽሐፍትን እና ይፋዊ ምንጮችን በክፍል፣ በትምህርት እና በቋንቋ በቀላሉ ያግኙ።'
                : 'Access Ethiopian curriculum textbooks from Kindergarten (KG 1–3) to Grade 12 across all major subjects and languages. Browse verified official portals or manage direct PDF uploads locally.'}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setAdminOpen((prev) => !prev)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gold-400 hover:bg-gold-300 text-navy-950 text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Settings2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{adminOpen ? 'Hide Library Manager' : 'Manage Library (Admin)'}</span>
              </button>
              <a
                href="https://lib.moe.gov.et/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-navy-800 hover:bg-navy-700 border border-navy-700 text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span>lib.moe.gov.et</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex">
            <div className="w-full min-h-[220px] lg:min-h-full rounded-xl overflow-hidden bg-navy-800 border border-navy-700">
              {!bannerFailed ? (
                <img
                  src={TEXTBOOKS_BANNER_URL}
                  alt="Neatly stacked navy, white, and gold Ethiopian curriculum textbooks on a sunlit library table"
                  referrerPolicy="no-referrer"
                  onError={() => setBannerFailed(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-navy-800 to-navy-950 text-gold-400">
                  <BookOpen className="w-12 h-12" aria-hidden="true" />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Official Sources Strip */}
        <div className="pb-10 border-b border-slate-200">
          <h2 className="font-display font-bold text-lg text-navy-900">
            {isAm ? 'የተረጋገጡ ይፋዊ የመጽሐፍት ምንጮች' : 'Verified Official & Free Textbook Portals'}
          </h2>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {OFFICIAL_TEXTBOOK_SOURCES.map((src) => (
              <a
                key={src.id}
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-white border border-slate-200 hover:border-navy-700/50 transition-colors flex flex-col justify-between gap-2"
              >
                <div>
                  <p className="text-sm font-semibold text-navy-900 leading-snug">{src.name}</p>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                    {isAm ? src.descriptionAm : src.descriptionEn}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-gold-700 mt-1">
                  <span>{isAm ? 'ክፈት' : 'Visit Source'}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Toggleable Admin Library Manager */}
        {adminOpen && (
          <TextbookAdminPanel
            textbooks={textbooks}
            onSaveBook={onSaveBook}
            onDeleteBook={onDeleteBook}
            onRestoreDefaults={onRestoreDefaults}
            onClose={() => setAdminOpen(false)}
          />
        )}

        {/* Grade Band Tabs */}
        <div className="mt-10 flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-200/80 rounded-lg">
          {GRADE_BAND_OPTIONS.map((band) => {
            const active = gradeBand === band.key;
            return (
              <button
                key={band.key}
                type="button"
                onClick={() => {
                  setGradeBand(band.key);
                  setGradeFilter('all');
                }}
                className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-navy-900 text-white shadow-sm'
                    : 'text-slate-700 hover:text-navy-900 hover:bg-white/75'
                }`}
              >
                {isAm ? band.labelAm : band.labelEn}
              </button>
            );
          })}
        </div>

        {/* Search & Filter Controls */}
        <div className="mt-5 p-4 sm:p-5 rounded-xl bg-white border border-slate-200">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 items-end">
            <div className="lg:col-span-4">
              <label htmlFor="tb-search" className="block text-xs font-semibold text-slate-700 mb-1">
                {isAm ? 'መጽሐፍ ፈልግ' : 'Search Textbooks'}
              </label>
              <div className="relative">
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="tb-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={isAm ? 'ርዕስ፣ ትምህርት ወይም ምንጭ...' : 'Search by title, subject, or source...'}
                  className="w-full h-10 pl-9 pr-3 rounded-lg border border-slate-300 text-sm text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                />
              </div>
            </div>

            <div className="lg:col-span-2">
              <label htmlFor="tb-grade" className="block text-xs font-semibold text-slate-700 mb-1">
                {isAm ? 'ክፍል' : 'Grade'}
              </label>
              <select
                id="tb-grade"
                value={gradeFilter}
                onChange={(e) => setGradeFilter(e.target.value as 'all' | TextbookGrade)}
                className="w-full h-10 px-2.5 rounded-lg border border-slate-300 text-sm bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                <option value="all">{isAm ? 'ሁሉም' : 'All Grades'}</option>
                {gradeOptionsForBand.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <label htmlFor="tb-subject" className="block text-xs font-semibold text-slate-700 mb-1">
                {isAm ? 'ትምህርት' : 'Subject'}
              </label>
              <select
                id="tb-subject"
                value={subjectFilter}
                onChange={(e) => setSubjectFilter(e.target.value as 'all' | TextbookSubject)}
                className="w-full h-10 px-2.5 rounded-lg border border-slate-300 text-sm bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                <option value="all">{isAm ? 'ሁሉም ትምህርቶች' : 'All Subjects'}</option>
                {ALL_TEXTBOOK_SUBJECTS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <label htmlFor="tb-lang" className="block text-xs font-semibold text-slate-700 mb-1">
                {isAm ? 'ቋንቋ' : 'Language'}
              </label>
              <select
                id="tb-lang"
                value={languageFilter}
                onChange={(e) => setLanguageFilter(e.target.value as 'all' | TextbookLanguage)}
                className="w-full h-10 px-2.5 rounded-lg border border-slate-300 text-sm bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                <option value="all">{isAm ? 'ሁሉም ቋንቋዎች' : 'All Languages'}</option>
                {ALL_TEXTBOOK_LANGUAGES.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <label htmlFor="tb-sort" className="block text-xs font-semibold text-slate-700 mb-1">
                {isAm ? 'አደራደር' : 'Sort By'}
              </label>
              <select
                id="tb-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as TextbookSort)}
                className="w-full h-10 px-2.5 rounded-lg border border-slate-300 text-sm bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                <option value="recent">{isAm ? 'በቅርብ የተጨመሩ' : 'Recently Added'}</option>
                <option value="title-asc">{isAm ? 'ርዕስ (A–Z)' : 'Title (A–Z)'}</option>
                <option value="title-desc">{isAm ? 'ርዕስ (Z–A)' : 'Title (Z–A)'}</option>
                <option value="grade">{isAm ? 'የክፍል ቅደም ተከተል' : 'Grade Order'}</option>
              </select>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-slate-600">
            <p className="tabular-nums font-medium">
              {isAm
                ? `ከ ${textbooks.length} መጽሐፍት ውስጥ ${filteredBooks.length} እየታዩ ነው`
                : `Showing ${filteredBooks.length} of ${textbooks.length} textbook entries`}
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 hover:text-gold-700 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isAm ? 'ማጣሪያ አጽዳ' : 'Reset Filters'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Inline Error Message */}
        {actionError && (
          <div className="mt-5 p-4 rounded-xl bg-red-50 border border-red-200 flex items-center gap-3 text-sm text-red-800">
            <AlertCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>{actionError}</span>
          </div>
        )}

        {/* Textbook Grid */}
        {filteredBooks.length === 0 ? (
          <div className="mt-8 p-12 rounded-xl bg-white border border-slate-200 text-center">
            <p className="font-display font-bold text-lg text-navy-900">
              {isAm ? 'ተዛማጅ መጽሐፍ አልተገኘም' : 'No textbooks match your filters'}
            </p>
            <p className="mt-2 text-sm text-slate-600">
              {isAm
                ? 'እባክዎ የክፍል፣ ትምህርት ወይም ቋንቋ ማጣሪያዎችን ይቀይሩ።'
                : 'Try changing the grade, subject, language, or search term.'}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>{isAm ? 'ሁሉንም አሳይ' : 'Show All Textbooks'}</span>
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredBooks.map((book) => {
              const isDirectPdf =
                book.resourceKind === 'direct-pdf' || book.resourceKind === 'uploaded-pdf';
              const isLoading = actionLoadingId === book.id;

              return (
                <article
                  key={book.id}
                  className="group p-4 rounded-xl bg-white border border-slate-200 hover:border-navy-700/40 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <TextbookCover book={book} />

                    <div className="mt-4">
                      <p className="text-xs text-slate-500">
                        {book.grade} <span aria-hidden="true">·</span> {book.language}
                        {book.fileSizeLabel ? ` · ${book.fileSizeLabel}` : ''}
                      </p>
                      <h3 className="mt-1 font-display font-bold text-base text-navy-900 leading-snug line-clamp-2">
                        {book.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-gold-700 truncate">
                        {book.subject}
                      </p>
                      <p className="mt-2 text-xs text-slate-600 leading-relaxed line-clamp-3">
                        {book.description}
                      </p>
                      <p className="mt-2.5 text-[11px] text-slate-500 truncate">
                        {isDirectPdf ? 'PDF File' : 'Verified Source'} · {book.sourceName}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex flex-col gap-2">
                    <button
                      type="button"
                      disabled={isLoading}
                      onClick={() => handleDownloadBook(book)}
                      className={`w-full inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer disabled:opacity-60 ${
                        isDirectPdf
                          ? 'bg-navy-900 hover:bg-navy-800 text-white'
                          : 'bg-gold-400 hover:bg-gold-300 text-navy-950 font-bold'
                      }`}
                    >
                      {isLoading ? (
                        <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
                      ) : isDirectPdf ? (
                        <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                      )}
                      <span>
                        {isDirectPdf
                          ? isAm
                            ? 'ፒዲኤፍ አውርድ'
                            : 'Download PDF'
                          : isAm
                            ? 'ምንጩን ክፈት'
                            : 'Open Free Source'}
                      </span>
                    </button>

                    {book.previewAvailable && isDirectPdf && (
                      <button
                        type="button"
                        onClick={() => handleOpenPreview(book)}
                        className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{isAm ? 'ቅድመ እይታ' : 'Preview PDF'}</span>
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* PDF Preview Modal */}
      {previewBook && (
        <PdfPreviewModal
          book={previewBook}
          previewUrl={previewUrl}
          loading={previewLoading}
          error={previewError}
          onClose={handleClosePreview}
          onDownload={() => handleDownloadBook(previewBook)}
        />
      )}
    </div>
  );
}
