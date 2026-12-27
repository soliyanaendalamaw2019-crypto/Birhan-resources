import { ArrowRight, BrainCircuit, Globe2, GraduationCap } from 'lucide-react';
import { EduResourceItem, EduSectionKey, Language } from '../types';

interface HomeExploreResourcesSectionProps {
  language: Language;
  items: EduResourceItem[];
  onExploreSection: (section: EduSectionKey) => void;
}

export function HomeExploreResourcesSection({
  language,
  items,
  onExploreSection,
}: HomeExploreResourcesSectionProps) {
  const isAm = language === 'am';

  const countFor = (section: EduSectionKey) => {
    if (section === 'ai') {
      return items.filter((i) => i.section === 'ai' || i.resourceTypes.includes('AI tools')).length;
    }
    return items.filter((i) => i.section === section).length;
  };

  const cards: {
    key: EduSectionKey;
    title: string;
    description: string;
    meta: string;
    highlights: string;
    icon: typeof GraduationCap;
    cardStyle: string;
    iconStyle: string;
    textStyle: string;
    subStyle: string;
    btnStyle: string;
  }[] = [
    {
      key: 'ethiopian',
      title: isAm ? 'የኢትዮጵያ የትምህርት ግብዓቶች' : 'Ethiopian Educational Resources',
      description: isAm
        ? 'የኢትዮጵያ መማሪያ መጽሐፍትን፣ የመምህራን መመሪያዎችን፣ ፈተናዎችን፣ ትምህርታዊ ድረ-ገጾችን እና የቴሌግራም ቻናሎችን ያግኙ።'
        : 'Access Ethiopian textbooks, teacher guides, examinations, educational websites and Telegram channels.',
      meta: `${countFor('ethiopian')} ${isAm ? 'ሊንኮች' : 'curated links'} · KG1–Grade 12 & Telegram`,
      highlights: 'Schoolnet · MoE · Kehulum · NADLE · GlobeDock · Grade 4–12 Telegram',
      icon: GraduationCap,
      cardStyle: 'bg-navy-900 text-white border-navy-800',
      iconStyle: 'bg-gold-400 text-navy-950',
      textStyle: 'text-white',
      subStyle: 'text-slate-300',
      btnStyle: 'bg-gold-400 hover:bg-gold-300 text-navy-950 font-bold',
    },
    {
      key: 'international',
      title: isAm ? 'ዓለም አቀፍ የትምህርት ግብዓቶች' : 'International Educational Resources',
      description: isAm
        ? 'ነጻ መማሪያ መጽሐፍትን፣ ዓለም አቀፍ የመማሪያ መድረኮችን፣ የሳይንስ ግብዓቶችን እና የኦንላይን ኮርሶችን ያግኙ።'
        : 'Discover free textbooks, global learning platforms, science resources and online courses.',
      meta: `${countFor('international')} ${isAm ? 'መድረኮች' : 'global platforms'} · Open Textbooks & Offline`,
      highlights: 'Khan Academy · OpenStax · MIT OCW · PhET · African Storybook · Kolibri',
      icon: Globe2,
      cardStyle: 'bg-slate-50 text-navy-900 border-slate-200 hover:border-navy-700/50',
      iconStyle: 'bg-amber-100 text-navy-900',
      textStyle: 'text-navy-900',
      subStyle: 'text-slate-600',
      btnStyle: 'bg-navy-900 hover:bg-navy-800 text-white font-semibold',
    },
    {
      key: 'ai',
      title: isAm ? 'የኤአይ (AI) የትምህርት መሣሪያዎች' : 'AI Resources for Education',
      description: isAm
        ? 'ብልህ የጥናት ረዳቶችን፣ የምርምር መሣሪያዎችን፣ የኤአይ አስተማሪዎችን እና የማስተማሪያ መሣሪያዎችን ያግኙ።'
        : 'Discover intelligent study assistants, research tools, AI tutors and teaching tools.',
      meta: `${countFor('ai')} ${isAm ? 'መሣሪያዎች' : 'AI tools'} · Tutors, Research & Teaching`,
      highlights: 'ChatGPT · Gemini · NotebookLM · MagicSchool · Wayground · Wolfram Alpha',
      icon: BrainCircuit,
      cardStyle: 'bg-slate-50 text-navy-900 border-slate-200 hover:border-navy-700/50',
      iconStyle: 'bg-navy-900 text-gold-400',
      textStyle: 'text-navy-900',
      subStyle: 'text-slate-600',
      btnStyle: 'bg-navy-900 hover:bg-navy-800 text-white font-semibold',
    },
  ];

  return (
    <section
      id="explore-educational-resources"
      className="py-16 lg:py-20 bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-gold-700">
            {isAm ? 'ሙሉ የትምህርት ሊንክ ማውጫ' : 'Complete Educational Link Directory'}
          </p>
          <h2 className="mt-2 font-display font-bold text-3xl sm:text-4xl text-navy-900 tracking-tight balance-text">
            {isAm ? 'የትምህርት ግብዓቶችን ያስሱ' : 'Explore Educational Resources'}
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            {isAm
              ? 'የኢትዮጵያ መማሪያ መጽሐፍትን፣ ዓለም አቀፍ የመማሪያ መድረኮችን፣ ትምህርታዊ የቴሌግራም ቻናሎችን እና ጠቃሚ የኤአይ መሣሪያዎችን — ሁሉንም በአንድ ቦታ ያግኙ።'
              : 'Discover Ethiopian textbooks, international learning platforms, educational Telegram channels and powerful AI tools — all in one place.'}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, index) => {
            const Icon = card.icon;
            const isPrimary = card.key === 'ethiopian';
            return (
              <article
                key={card.key}
                className={`p-6 sm:p-7 rounded-2xl border transition-colors flex flex-col justify-between ${card.cardStyle}`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${card.iconStyle}`}
                    >
                      <Icon className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <span
                      className={`text-xs font-semibold tabular-nums ${
                        isPrimary ? 'text-gold-300' : 'text-slate-400'
                      }`}
                    >
                      0{index + 1}.
                    </span>
                  </div>

                  <p
                    className={`mt-5 text-xs font-medium ${
                      isPrimary ? 'text-gold-300' : 'text-slate-500'
                    }`}
                  >
                    {card.meta}
                  </p>
                  <h3 className={`mt-1.5 font-display font-bold text-xl leading-snug ${card.textStyle}`}>
                    {card.title}
                  </h3>
                  <p className={`mt-2.5 text-sm leading-relaxed ${card.subStyle}`}>
                    {card.description}
                  </p>

                  <p
                    className={`mt-4 pt-3 border-t text-xs leading-relaxed ${
                      isPrimary
                        ? 'border-navy-800 text-slate-300'
                        : 'border-slate-200 text-slate-500'
                    }`}
                  >
                    {card.highlights}
                  </p>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onExploreSection(card.key)}
                    className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 ${card.btnStyle}`}
                  >
                    <span>{isAm ? 'ግብዓቶችን ያስሱ' : 'Explore Resources'}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
