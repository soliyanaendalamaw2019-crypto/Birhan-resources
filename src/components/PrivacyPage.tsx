import { Translations } from '../data/translations';

interface PrivacyPageProps {
  t: Translations;
}

export function PrivacyPage({ t }: PrivacyPageProps) {
  return (
    <div className="bg-white">
      <section className="bg-navy-900 text-white py-14 lg:py-18 border-b border-navy-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-gold-400">{t.privacy.kicker}</p>
          <h1 className="mt-2 font-display font-bold text-3xl sm:text-5xl tracking-tight balance-text">
            {t.privacy.heading}
          </h1>
          <p className="mt-3 text-sm text-slate-300">{t.privacy.updated}</p>
        </div>
      </section>

      <section className="py-14 lg:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-base sm:text-lg text-slate-700 leading-relaxed">{t.privacy.intro}</p>

        <div className="mt-10 divide-y divide-slate-200 border-t border-b border-slate-200">
          {t.privacy.sections.map((section) => (
            <article key={section.title} className="py-7">
              <h2 className="font-display font-bold text-xl text-navy-900">{section.title}</h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                {section.body}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
