'use client';

import { useTranslations } from 'next-intl';

export default function AvailabilityBadge() {
  const t = useTranslations('hero');

  return (
    <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-available/25 bg-available/5 text-sm">
      <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-available opacity-60" />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-available" />
      </span>
      <span className="font-semibold text-available">{t('available')}</span>
      <span className="text-slate-600">·</span>
      <span className="text-slate-400">{t('fullTime')}</span>
      <span className="text-slate-600">·</span>
      <span className="text-slate-400">{t('availableSince')}</span>
    </div>
  );
}
