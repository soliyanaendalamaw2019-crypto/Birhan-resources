import { ArrowRight, BookOpen, ShieldCheck, Smartphone, Users } from 'lucide-react';
import { Translations } from '../data/translations';

interface AboutPageProps {
  t: Translations;
  onBrowseDirectory: () => void;
}

export function AboutPage({ t, onBrowseDirectory }: AboutPageProps) {
  const audienceIcons = [BookOpen, Users, ShieldCheck];
  const curationIcons = [ShieldCheck, BookOpen, Smartphone];

  return (
    <div className="bg-white">
      {/* Header banner */}
      <section className="bg-navy-900 text-white py-14 lg:py-20 border-b border-navy-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-gold-400">{t.about.kicker}</p>
          <h1 className="mt-2 font-display font-bold text-3xl sm:text-5xl tracking-tight leading-tight balance-text">
            {t.about.heading}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed">
            {t.about.intro}
          </p>
        </div>
      </section>

      {/* Main prose & audiences */}
      <section className="py-14 lg:py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="max-w-3xl">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy-900">
            {t.about.missionTitle}
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">{t.about.missionBody}</p>
        </div>

        <div>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy-900">
            {t.about.audienceTitle}
          </h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.about.audiences.map((item, idx) => {
              const Icon = audienceIcons[idx] || BookOpen;
              return (
                <div
                  key={item.title}
                  className="p-6 rounded-xl bg-slate-50 border border-slate-200"
                >
                  <div className="w-10 h-10 rounded-lg bg-navy-900 text-gold-400 flex items-center justify-center">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display font-bold text-lg text-navy-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy-900">
            {t.about.curationTitle}
          </h2>
          <div className="mt-6 divide-y divide-slate-200 border-t border-b border-slate-200">
            {t.about.curationPoints.map((point, idx) => {
              const Icon = curationIcons[idx] || ShieldCheck;
              return (
                <div key={point.title} className="py-6 flex items-start gap-4">
                  <div className="w-9 h-9 rounded-lg bg-amber-100 text-navy-900 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base sm:text-lg text-navy-900">
                      {point.title}
                    </h3>
                    <p className="mt-1 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {point.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="p-6 sm:p-8 rounded-xl bg-slate-50 border border-slate-200">
          <h2 className="font-display font-bold text-xl text-navy-900">
            {t.about.disclaimerTitle}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
            {t.about.disclaimerBody}
          </p>
          <button
            type="button"
            onClick={onBrowseDirectory}
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            <span>{t.about.ctaButton}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
