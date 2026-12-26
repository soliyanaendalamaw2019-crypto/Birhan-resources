import { ArrowRight, ExternalLink } from 'lucide-react';
import { GRADE_BAND_OPTIONS } from '../data/textbooks';
import { Language, TextbookEntry, TextbookGradeBand } from '../types';
import { TextbookCover } from './TextbookCover';

interface HomeTextbooksSpotlightProps {
  language: Language;
  textbooks: TextbookEntry[];
  onExploreAll: (band?: TextbookGradeBand) => void;
}

export function HomeTextbooksSpotlight({
  language,
  textbooks,
  onExploreAll,
}: HomeTextbooksSpotlightProps) {
  const isAm = language === 'am';

  const featuredBooks = textbooks
    .filter((b) => b.featured)
    .slice(0, 4);
  const displayBooks =
    featuredBooks.length >= 4 ? featuredBooks : textbooks.slice(0, 4);

  return (
    <section
      id="free-ethiopian-textbooks"
      className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-gold-700">
              {isAm ? 'ዲጂታል ቤተ-መጽሐፍት' : 'Digital Library'}
            </p>
            <h2 className="mt-2 font-display font-bold text-3xl sm:text-4xl text-navy-900 tracking-tight balance-text">
              {isAm ? 'ነጻ የኢትዮጵያ መማሪያ መጽሐፍት' : 'FREE ETHIOPIAN TEXTBOOKS'}
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              {isAm
                ? 'ከKG እስከ 12ኛ ክፍል የተዘጋጁ የኢትዮጵያ ሥርዓተ ትምህርት መጽሐፍትን ያግኙና በነጻ ይጠቀሙ።'
                : 'Access Ethiopian curriculum textbooks for KG to Grade 12. Find and download educational resources for free.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onExploreAll('all')}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
          >
            <span>{isAm ? 'ሁሉንም መጽሐፍት ይመልከቱ' : 'Explore All Textbooks'}</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>

        {/* Grade Band Quick Links */}
        <div className="mt-7 flex flex-wrap gap-2">
          {GRADE_BAND_OPTIONS.filter((b) => b.key !== 'all').map((band) => (
            <button
              key={band.key}
              type="button"
              onClick={() => onExploreAll(band.key)}
              className="px-4 py-2 rounded-lg bg-white border border-slate-200 hover:border-navy-900 hover:bg-navy-900 hover:text-white text-sm font-medium text-navy-900 transition-colors cursor-pointer whitespace-nowrap"
            >
              {isAm ? band.labelAm : band.labelEn}
            </button>
          ))}
        </div>

        {/* Featured Books Row */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayBooks.map((book) => (
            <article
              key={book.id}
              className="group p-4 rounded-xl bg-white border border-slate-200 hover:border-navy-700/40 transition-colors flex flex-col justify-between"
            >
              <div>
                <TextbookCover book={book} compact />
                <p className="mt-3 text-xs text-slate-500">
                  {book.grade} <span aria-hidden="true">·</span> {book.language}
                </p>
                <h3 className="mt-1 font-display font-bold text-base text-navy-900 leading-snug line-clamp-2">
                  {book.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-gold-700 truncate">
                  {book.subject}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100">
                {book.resourceKind === 'uploaded-pdf' ? (
                  <button
                    type="button"
                    onClick={() => onExploreAll(book.gradeBand)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 hover:text-gold-700 cursor-pointer"
                  >
                    <span>{isAm ? 'በቤተ-መጽሐፍት ክፈት' : 'View in Library'}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                ) : (
                  <a
                    href={book.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 hover:text-gold-700"
                  >
                    <span>
                      {book.resourceKind === 'direct-pdf'
                        ? isAm
                          ? 'ፒዲኤፍ አውርድ'
                          : 'Download PDF'
                        : isAm
                          ? 'ምንጩን ክፈት'
                          : 'Open Source'}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
