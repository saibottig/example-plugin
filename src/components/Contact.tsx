import { useTranslations } from 'next-intl';
import { Mail, Linkedin, Clock } from 'lucide-react';

export default function Contact() {
  const t = useTranslations('contact');

  return (
    <div id="contact" className="py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-100">{t('heading')}</h2>
          <div className="mt-3 w-12 h-0.5 bg-accent mx-auto rounded-full" />
        </div>

        <p className="text-slate-400 text-lg leading-relaxed mb-10">{t('cta')}</p>

        {/* Availability note */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-available/25 bg-available/5 text-sm text-available mb-10">
          <Clock size={14} />
          {t('availabilityNote')}
        </div>

        {/* Contact links */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={`mailto:${t('email')}`}
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-accent hover:bg-accent-hover text-white font-semibold transition-all duration-200 shadow-lg shadow-accent/20 hover:shadow-accent/30 hover:-translate-y-0.5 w-full sm:w-auto justify-center"
          >
            <Mail size={20} />
            <span>{t('emailLabel')}</span>
            <span className="text-blue-200 text-sm font-normal group-hover:text-white transition-colors">
              {t('email')}
            </span>
          </a>

          <a
            href={t('linkedinUrl')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl border border-card-border-hover hover:border-accent/50 text-slate-300 hover:text-white font-semibold transition-all duration-200 hover:-translate-y-0.5 w-full sm:w-auto justify-center"
          >
            <Linkedin size={20} />
            {t('linkedinLabel')}
          </a>
        </div>
      </div>
    </div>
  );
}
