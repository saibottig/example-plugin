'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/navigation';

export default function LanguageToggle() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const handleToggle = (targetLocale: 'de' | 'en') => {
    if (targetLocale === locale) return;
    router.replace(pathname, { locale: targetLocale });
  };

  return (
    <div
      className="flex items-center gap-0.5 rounded-lg border border-card-border bg-surface px-1 py-1"
      role="group"
      aria-label="Language selection"
    >
      {(['de', 'en'] as const).map((lang) => (
        <button
          key={lang}
          onClick={() => handleToggle(lang)}
          aria-pressed={locale === lang}
          className={`px-2.5 py-1 rounded-md text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
            locale === lang
              ? 'bg-accent text-white'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          {lang}
        </button>
      ))}
    </div>
  );
}
