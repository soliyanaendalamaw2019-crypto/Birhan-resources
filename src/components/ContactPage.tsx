import { FormEvent, useState } from 'react';
import { Check, Copy, ExternalLink, RotateCcw, Send } from 'lucide-react';
import { BIRHAN_TELEGRAM_URL } from '../data/resources';
import { Translations } from '../data/translations';

interface ContactPageProps {
  t: Translations;
}

type TopicKey = 'suggest' | 'brokenLink' | 'feedback' | 'partnership';

export function ContactPage({ t }: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<TopicKey>('suggest');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [formattedMessage, setFormattedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; email?: string; message?: string } = {};

    if (!name.trim()) {
      nextErrors.name = t.contact.errors.name;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = t.contact.errors.email;
    }
    if (message.trim().length < 10) {
      nextErrors.message = t.contact.errors.message;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const lines = [
      `Birhan Resources Feedback`,
      `Topic: ${t.contact.topics[topic]}`,
      `Name: ${name.trim()}`,
      email.trim() ? `Email: ${email.trim()}` : null,
      '',
      message.trim(),
    ].filter((line): line is string => line !== null);

    setFormattedMessage(lines.join('\n'));
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!formattedMessage) return;
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
    } catch {
      // Fallback selection if clipboard permission is unavailable
      const textarea = document.createElement('textarea');
      textarea.value = formattedMessage;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
    }
  };

  const handleReset = () => {
    setFormattedMessage(null);
    setName('');
    setEmail('');
    setTopic('suggest');
    setMessage('');
    setErrors({});
    setCopied(false);
  };

  return (
    <div className="bg-slate-50">
      <section className="bg-navy-900 text-white py-14 lg:py-20 border-b border-navy-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-gold-400">{t.contact.kicker}</p>
          <h1 className="mt-2 font-display font-bold text-3xl sm:text-5xl tracking-tight balance-text">
            {t.contact.heading}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
            {t.contact.intro}
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left column: Direct Telegram contact info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-7 rounded-xl bg-navy-900 text-white">
              <div className="w-10 h-10 rounded-lg bg-gold-400 text-navy-950 flex items-center justify-center">
                <Send className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="mt-4 text-xs font-medium text-gold-300">{t.contact.directTitle}</p>
              <h2 className="mt-1 font-display font-bold text-xl text-white">
                {t.contact.telegramCardTitle}
              </h2>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                {t.contact.telegramCardDesc}
              </p>
              <a
                href={BIRHAN_TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gold-400 hover:bg-gold-300 text-navy-950 text-sm font-bold transition-colors whitespace-nowrap"
              >
                <span>{t.contact.telegramCardBtn}</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <div className="p-6 rounded-xl bg-white border border-slate-200">
              <h3 className="font-display font-bold text-lg text-navy-900">
                {t.contact.suggestTitle}
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {t.contact.suggestDesc}
              </p>
            </div>
          </div>

          {/* Right column: Browser-side feedback message builder */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-xl bg-white border border-slate-200">
            {formattedMessage ? (
              <div>
                <div className="w-11 h-11 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center">
                  <Check className="w-6 h-6" aria-hidden="true" />
                </div>
                <h2 className="mt-4 font-display font-bold text-2xl text-navy-900">
                  {t.contact.successTitle}
                </h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {t.contact.successBody}
                </p>

                <pre className="mt-5 p-4 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-800 whitespace-pre-wrap font-sans leading-relaxed">
                  {formattedMessage}
                </pre>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? t.contact.copiedBtn : t.contact.copyBtn}</span>
                  </button>

                  <a
                    href={BIRHAN_TELEGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gold-400 hover:bg-gold-300 text-navy-950 text-sm font-bold transition-colors"
                  >
                    <span>{t.contact.sendTelegramBtn}</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium text-slate-600 hover:text-navy-900 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>{t.contact.resetBtn}</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <h2 className="font-display font-bold text-2xl text-navy-900">
                  {t.contact.formTitle}
                </h2>

                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    {t.contact.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.contact.namePlaceholder}
                    className="w-full h-11 px-3.5 rounded-lg bg-white border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs font-medium text-red-700">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    {t.contact.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.contact.emailPlaceholder}
                    className="w-full h-11 px-3.5 rounded-lg bg-white border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-medium text-red-700">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    {t.contact.topicLabel}
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value as TopicKey)}
                    className="w-full h-11 px-3.5 rounded-lg bg-white border border-slate-300 text-sm text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                  >
                    <option value="suggest">{t.contact.topics.suggest}</option>
                    <option value="brokenLink">{t.contact.topics.brokenLink}</option>
                    <option value="feedback">{t.contact.topics.feedback}</option>
                    <option value="partnership">{t.contact.topics.partnership}</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    {t.contact.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t.contact.messagePlaceholder}
                    className="w-full p-3.5 rounded-lg bg-white border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs font-medium text-red-700">{errors.message}</p>
                  )}
                </div>

                <p className="text-xs text-slate-500 leading-relaxed">{t.contact.honestNote}</p>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                >
                  <span>{t.contact.submitBtn}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
