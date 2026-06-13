import { useTranslations } from 'next-intl';
import { GraduationCap, Calendar, Building2 } from 'lucide-react';

export default function Education() {
  const t = useTranslations('education');

  return (
    <div id="education" className="bg-background py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-100">{t('heading')}</h2>
          <div className="mt-3 w-12 h-0.5 bg-accent mx-auto rounded-full" />
        </div>

        <div className="rounded-2xl border border-card-border bg-surface p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="w-14 h-14 rounded-2xl bg-accent-muted border border-accent-ring flex items-center justify-center flex-shrink-0">
            <GraduationCap size={28} className="text-accent" />
          </div>

          <div className="flex-1">
            <h3 className="text-xl font-bold text-slate-100 mb-1">{t('degree')}</h3>
            <div className="flex flex-col sm:flex-row sm:items-center gap-x-4 gap-y-1 mt-2">
              <span className="inline-flex items-center gap-1.5 text-slate-400 text-sm">
                <Building2 size={14} className="text-accent" />
                {t('institution')}
              </span>
              <span className="hidden sm:inline text-slate-600">·</span>
              <span className="inline-flex items-center gap-1.5 text-slate-400 text-sm">
                <Calendar size={14} className="text-accent" />
                {t('year')}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
