import { useState } from 'react';
import { ArrowRight, Building2, ExternalLink, MapPin, Send } from 'lucide-react';
import { BIRHAN_TELEGRAM_URL, SCHOOLS_CAMPUS_IMAGE_URL } from '../data/resources';
import { Language, SchoolCategoryFilter, SchoolEntry } from '../types';

interface HomeSchoolsSpotlightProps {
  language: Language;
  schools: SchoolEntry[];
  onOpenSchools: (category?: SchoolCategoryFilter) => void;
}

export function HomeSchoolsSpotlight({
  language,
  schools,
  onOpenSchools,
}: HomeSchoolsSpotlightProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const isAm = language === 'am';

  const approved = schools.filter((s) => s.approvalStatus === 'approved');
  const govCount = approved.filter((s) => s.schoolType === 'Government').length;
  const privCount = approved.filter((s) => s.schoolType === 'Private').length;
  const intlCount = approved.filter((s) => s.schoolType === 'International').length;

  return (
    <section
      id="addis-ababa-schools-spotlight"
      className="py-16 lg:py-20 bg-navy-900 text-white border-b border-navy-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Large featured campus showcase banner */}
        <div className="relative rounded-2xl overflow-hidden bg-navy-950 border border-navy-800 shadow-2xl shadow-navy-950/50">
          <div className="relative h-72 sm:h-96 lg:h-[460px] w-full overflow-hidden">
            {!imgFailed ? (
              <img
                src={SCHOOLS_CAMPUS_IMAGE_URL}
                alt="Sunlit modern school campus courtyard in Addis Ababa lined with jacaranda trees during golden hour"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover object-[28%_55%]"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-navy-800 to-navy-950">
                <Building2 className="w-16 h-16 text-gold-400" aria-hidden="true" />
              </div>
            )}

            <div
              className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/55 to-navy-950/15"
              aria-hidden="true"
            />
          </div>

          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 lg:p-10">
            <p className="text-xs sm:text-sm font-semibold text-gold-300 tracking-wide">
              {isAm ? 'አዲስ ማውጫ · ሁሉም 10 ክፍለ ከተሞች' : 'Featured Directory · All 10 Sub-Cities'}
            </p>
            <div className="mt-2 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
              <div className="max-w-2xl">
                <h2 className="font-display font-bold text-2xl sm:text-4xl lg:text-[2.6rem] text-white tracking-tight leading-tight balance-text">
                  {isAm ? 'የአዲስ አበባ ትምህርት ቤቶች ማውጫ' : 'Addis Ababa Schools Directory'}
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-slate-200 leading-relaxed">
                  {isAm
                    ? 'በቦሌ፣ የካ፣ አራዳ፣ ቂርቆስ፣ ልደታ፣ ጉለሌ፣ ኮልፌ ቀራኒዮ፣ ንፋስ ስልክ ላፍቶ፣ አቃቂ ቃሊቲ እና አዲስ ከተማ የሚገኙ ትምህርት ቤቶችን ያግኙ።'
                    : 'Explore Government, Private, and International schools across all 10 Addis Ababa sub-cities with verified portals, levels, and map directions.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => onOpenSchools('all')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-gold-400 hover:bg-gold-300 text-navy-950 text-sm font-bold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>{isAm ? 'ትምህርት ቤቶችን ያስሱ' : 'Explore All Schools'}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
                <a
                  href={BIRHAN_TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/25 text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{isAm ? 'አስተማሪ ይፈልጉ' : 'Find a Tutor'}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 3-column summary row */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              key: 'Government' as SchoolCategoryFilter,
              title: isAm ? 'የመንግሥት ትምህርት ቤቶች' : 'Government Schools',
              count: govCount,
              note: 'Menelik II · Kality · Kolfe · Omedila & more',
            },
            {
              key: 'Private' as SchoolCategoryFilter,
              title: isAm ? 'የግል ትምህርት ቤቶች' : 'Private Schools',
              count: privCount,
              note: 'St. Joseph · Nazareth · School of Tomorrow · Gibson',
            },
            {
              key: 'International' as SchoolCategoryFilter,
              title: isAm ? 'ዓለም አቀፍ ትምህርት ቤቶች' : 'International Schools',
              count: intlCount,
              note: 'ICS · Sandford · Lycée · BIS · DBS · Bingham',
            },
          ].map((group) => (
            <button
              key={group.title}
              type="button"
              onClick={() => onOpenSchools(group.key)}
              className="p-5 rounded-xl bg-navy-800/70 hover:bg-navy-800 border border-navy-700/80 text-left transition-colors cursor-pointer group"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-display font-bold text-lg text-white group-hover:text-gold-300 transition-colors">
                  {group.title}
                </h3>
                <span className="text-lg font-display font-bold text-gold-400 tabular-nums shrink-0">
                  {group.count}
                </span>
              </div>
              <p className="mt-1.5 flex items-center gap-1.5 text-xs sm:text-sm text-slate-300">
                <MapPin className="w-3.5 h-3.5 text-gold-400 shrink-0" aria-hidden="true" />
                <span className="truncate">{group.note}</span>
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
