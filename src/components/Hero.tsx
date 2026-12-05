import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { HERO_CONTENT } from '../data/venueContent';
import { CABO_FRIO_MEDIA, SafeImage } from '../data/media';

export const Hero: React.FC = () => {
  return (
    <section
      id="inicio"
      className="relative bg-white pt-12 pb-20 md:pt-16 md:pb-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Cabeçalho editorial centralizado com respiro generoso */}
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#0E7490] uppercase">
            {HERO_CONTENT.eyebrow}
          </p>

          <h1 className="mt-5 font-display text-[clamp(2.25rem,4.6vw,3.75rem)] leading-[1.08] font-bold tracking-tight text-[#0F172A] text-balance">
            {HERO_CONTENT.headline}
          </h1>

          <p
            data-speakable="true"
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#475569] md:text-lg"
          >
            {HERO_CONTENT.subtitle}
          </p>

          {/* Apenas 2 CTAs limpos, sem poluição visual */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={HERO_CONTENT.primaryCta.href}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0A4D8C] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#083C6E] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D8C] focus-visible:ring-offset-2"
            >
              <span>{HERO_CONTENT.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            </a>

            <a
              href={HERO_CONTENT.secondaryCta.href}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-[#0F172A] transition-all duration-200 hover:border-slate-400 hover:bg-[#F8FAFC] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D8C] focus-visible:ring-offset-2"
            >
              <MapPin className="h-4 w-4 text-[#0A4D8C]" strokeWidth={1.6} aria-hidden="true" />
              <span>{HERO_CONTENT.secondaryCta.label}</span>
            </a>
          </div>
        </div>

        {/* Moldura fotográfica panorâmica de Cabo Frio */}
        <div className="mt-12 md:mt-16">
          <div className="relative overflow-hidden rounded-3xl border border-slate-200/80">
            <SafeImage
              media={CABO_FRIO_MEDIA.heroPraiaDoForte}
              priority
              className="aspect-[16/9] w-full sm:aspect-[21/10]"
              imgClassName="object-center"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B172A]/65 via-[#0B172A]/10 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute inset-x-6 bottom-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end md:inset-x-8 md:bottom-7">
              <div>
                <p className="font-display text-sm font-semibold tracking-tight text-white md:text-base">
                  Espaço de Eventos de Cabo Frio · Guarani / Praia do Siqueira
                </p>
                <p className="mt-0.5 text-xs text-white/85 md:text-sm">
                  A apenas 4 km da Praia do Forte e 1,7 km do Shopping Park Lagos
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Faixa horizontal minimalista com 4 grandes indicadores separados por linhas finas */}
        <div className="mt-12 border-y border-slate-200/80 py-8 md:mt-14">
          <dl className="grid grid-cols-1 gap-y-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-y-0 lg:divide-x lg:divide-slate-200/80">
            {HERO_CONTENT.metrics.map((metric, idx) => (
              <div
                key={metric.label}
                className={`${idx === 0 ? 'lg:pr-8' : idx === HERO_CONTENT.metrics.length - 1 ? 'lg:pl-8' : 'lg:px-8'}`}
              >
                <dt className="text-sm font-medium text-[#0F172A]">
                  {metric.label}
                </dt>
                <dd className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#0A4D8C] tabular-nums md:text-[1.7rem]">
                  {metric.value}
                </dd>
                <dd className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                  {metric.detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};
