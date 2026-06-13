import { useTranslations } from 'next-intl';
import { Shield, Layers3, Zap, MapPin } from 'lucide-react';

const CARD_ICONS = [
  <Shield key="shield" size={24} className="text-accent" />,
  <Layers3 key="layers" size={24} className="text-accent" />,
  <Zap key="zap" size={24} className="text-accent" />,
];

const CARD_KEYS = [
  { title: 'card1Title', text: 'card1Text' },
  { title: 'card2Title', text: 'card2Text' },
  { title: 'card3Title', text: 'card3Text' },
] as const;

export default function ValueProposition() {
  const t = useTranslations('values');

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div className="text-center mb-14">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-100">{t('heading')}</h2>
        <div className="mt-3 w-12 h-0.5 bg-accent mx-auto rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {CARD_KEYS.map(({ title, text }, i) => (
          <div
            key={title}
            className="group rounded-2xl border border-card-border bg-surface hover:border-accent/30 hover:bg-surface-hover transition-all duration-300 p-7"
          >
            <div className="w-11 h-11 rounded-xl bg-accent-muted border border-accent-ring flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
              {CARD_ICONS[i]}
            </div>
            <h3 className="text-lg font-semibold text-slate-100 mb-3">{t(title)}</h3>
            <p className="text-slate-400 text-sm leading-relaxed">{t(text)}</p>
          </div>
        ))}
      </div>

      {/* Location preference banner */}
      <div className="flex justify-center">
        <div className="inline-flex items-center gap-3 px-6 py-3.5 rounded-xl border border-card-border bg-surface text-sm text-slate-400">
          <MapPin size={16} className="text-accent flex-shrink-0" />
          <span>{t('locationBadge')}</span>
        </div>
      </div>
    </div>
  );
}
