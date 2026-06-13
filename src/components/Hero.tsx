import { useTranslations } from 'next-intl';
import { MapPin, Download, Mail } from 'lucide-react';
import AvailabilityBadge from './AvailabilityBadge';

export default function Hero() {
  const t = useTranslations('hero');

  return (
    <div
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-hero-radial"
    >
      {/* Subtle grid overlay */}
      <div className="absolute inset-0 hero-grid opacity-40" aria-hidden="true" />

      {/* Radial glow accent */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full opacity-10 blur-3xl bg-accent pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        {/* Availability badge */}
        <div className="flex justify-center mb-8">
          <AvailabilityBadge />
        </div>

        {/* Name */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight mb-4 gradient-text">
          {t('name')}
        </h1>

        {/* Role */}
        <p className="text-xl sm:text-2xl font-semibold text-blue-300 mb-2">
          {t('role')}
        </p>
        <p className="text-base text-slate-500 mb-8 tracking-wide">
          {t('subtitle')}
        </p>

        {/* Pitch */}
        <p className="max-w-2xl mx-auto text-slate-400 text-base sm:text-lg leading-relaxed mb-8">
          {t('pitch')}
        </p>

        {/* Location badge */}
        <div className="flex justify-center mb-10">
          <span className="inline-flex items-center gap-2 text-sm text-slate-400 border border-card-border rounded-full px-4 py-2">
            <MapPin size={14} className="text-accent flex-shrink-0" />
            {t('location')}
          </span>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-accent hover:bg-accent-hover text-white font-semibold text-base transition-all duration-200 shadow-lg shadow-accent/20 hover:shadow-accent/30 hover:-translate-y-0.5"
          >
            <Mail size={18} />
            {t('ctaContact')}
          </a>
          <a
            href="/cv-tobias-woelk.pdf"
            download
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl border border-card-border-hover hover:border-accent/50 text-slate-300 hover:text-white font-semibold text-base transition-all duration-200 hover:-translate-y-0.5"
          >
            <Download size={18} />
            {t('ctaCv')}
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-40">
        <div className="w-px h-8 bg-gradient-to-b from-transparent to-slate-500" />
        <div className="w-1 h-1 rounded-full bg-slate-500" />
      </div>
    </div>
  );
}
