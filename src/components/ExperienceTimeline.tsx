import { useTranslations } from 'next-intl';
import { ChevronRight, Star } from 'lucide-react';

interface Segment {
  name: string;
  period: string;
  bullets: string[];
}

interface ExperienceEntry {
  id: string;
  period: string;
  company: string;
  role: string;
  isSegmented?: boolean;
  segments?: Segment[];
  highlights?: string[];
  bullets?: string[];
}

function BulletList({ items, className = '' }: { items: string[]; className?: string }) {
  return (
    <ul className={`space-y-2 ${className}`}>
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2 text-slate-400 text-sm leading-relaxed">
          <ChevronRight size={14} className="text-accent mt-0.5 flex-shrink-0" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function SegmentedEntry({ entry, segmentsLabel, highlightsLabel }: {
  entry: ExperienceEntry;
  segmentsLabel: string;
  highlightsLabel: string;
}) {
  return (
    <div className="rounded-2xl border border-card-border bg-surface p-6 md:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-5">
        <div>
          <span className="text-xs font-semibold text-accent uppercase tracking-widest mb-1 block">
            {entry.period}
          </span>
          <h3 className="text-xl font-bold text-slate-100">{entry.company}</h3>
          <p className="text-slate-400 text-sm mt-1">{entry.role}</p>
        </div>
        <span className="inline-flex items-center gap-1 self-start px-3 py-1 rounded-full bg-accent-muted border border-accent-ring text-xs text-blue-300 font-medium flex-shrink-0">
          <Star size={10} />
          {segmentsLabel}
        </span>
      </div>

      {/* Sub-segments */}
      <div className="space-y-4">
        {entry.segments?.map((segment, i) => (
          <div
            key={i}
            className="pl-4 border-l-2 border-card-border hover:border-accent/40 transition-colors duration-200"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-sm font-semibold text-slate-200">{segment.name}</span>
              <span className="text-xs text-slate-500">· {segment.period}</span>
            </div>
            <BulletList items={segment.bullets} />
          </div>
        ))}
      </div>

      {/* Cross-cutting highlights */}
      {entry.highlights && entry.highlights.length > 0 && (
        <div className="mt-5 pt-5 border-t border-card-border">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest block mb-2">
            {highlightsLabel}
          </span>
          <BulletList items={entry.highlights} />
        </div>
      )}
    </div>
  );
}

function StandardEntry({ entry }: { entry: ExperienceEntry }) {
  return (
    <div className="rounded-2xl border border-card-border bg-surface p-6 md:p-8 hover:border-card-border-hover transition-colors duration-300">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-5">
        <div>
          <span className="text-xs font-semibold text-accent uppercase tracking-widest mb-1 block">
            {entry.period}
          </span>
          <h3 className="text-xl font-bold text-slate-100">{entry.company}</h3>
          <p className="text-slate-400 text-sm mt-1">{entry.role}</p>
        </div>
      </div>
      {entry.bullets && <BulletList items={entry.bullets} />}
    </div>
  );
}

export default function ExperienceTimeline() {
  const t = useTranslations('experience');
  const entries = t.raw('entries') as ExperienceEntry[];

  return (
    <div id="experience" className="py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-100">{t('heading')}</h2>
          <div className="mt-3 w-12 h-0.5 bg-accent mx-auto rounded-full" />
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-gradient-to-b from-accent via-card-border to-transparent" aria-hidden="true" />

          <div className="space-y-8">
            {entries.map((entry, i) => (
              <div key={entry.id} className="relative pl-12 md:pl-16">
                {/* Timeline dot */}
                <div
                  className={`absolute left-1.5 md:left-3.5 top-7 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                    i === 0
                      ? 'border-accent bg-accent/20'
                      : 'border-card-border-hover bg-surface'
                  }`}
                  aria-hidden="true"
                >
                  {i === 0 && (
                    <div className="w-2 h-2 rounded-full bg-accent" />
                  )}
                </div>

                {entry.isSegmented ? (
                  <SegmentedEntry
                    entry={entry}
                    segmentsLabel={t('segmentsLabel')}
                    highlightsLabel={t('highlightsLabel')}
                  />
                ) : (
                  <StandardEntry entry={entry} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
