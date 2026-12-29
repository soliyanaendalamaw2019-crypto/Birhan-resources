import { useState } from 'react';
import { Check, ExternalLink, Send } from 'lucide-react';
import { BIRHAN_TELEGRAM_URL, TELEGRAM_IMAGE_URL } from '../data/resources';
import { Translations } from '../data/translations';

interface TelegramSectionProps {
  t: Translations;
}

export function TelegramSection({ t }: TelegramSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section className="py-16 lg:py-20 bg-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-semibold text-gold-400">{t.telegram.kicker}</p>
            <h2 className="mt-2 font-display font-bold text-3xl sm:text-4xl text-white tracking-tight balance-text">
              {t.telegram.heading}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              {t.telegram.body}
            </p>

            <ul className="mt-6 space-y-3">
              {t.telegram.highlights.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm sm:text-base text-slate-200">
                  <span className="w-5 h-5 rounded-full bg-gold-400/20 text-gold-400 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
              <a
                href={BIRHAN_TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg bg-gold-400 hover:bg-gold-300 text-navy-950 text-sm sm:text-base font-bold tracking-wide transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
              >
                <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.telegram.button}</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
              <p className="text-xs sm:text-sm text-slate-300">{t.telegram.handleNote}</p>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="w-full min-h-[260px] lg:min-h-full rounded-xl overflow-hidden bg-navy-800 border border-navy-700">
              {!imgFailed ? (
                <img
                  src={TELEGRAM_IMAGE_URL}
                  alt={t.telegram.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover object-center lg:h-full"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-navy-800 to-navy-950">
                  <Send className="w-12 h-12 text-gold-400 mb-3" aria-hidden="true" />
                  <p className="text-xl font-display font-bold text-white">@birhantutors2024</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
