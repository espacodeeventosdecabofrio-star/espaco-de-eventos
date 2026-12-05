import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { IMPACT_PILLARS, TIMELINE_MILESTONES } from '../data/venueContent';

export const HistoryAndImpact: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(TIMELINE_MILESTONES.length - 1);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const selectIndex = (nextIndex: number, focusTab = false) => {
    setActiveIndex(nextIndex);
    if (focusTab) {
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const handlePrev = (focusTab = false) => {
    const next = activeIndex > 0 ? activeIndex - 1 : TIMELINE_MILESTONES.length - 1;
    selectIndex(next, focusTab);
  };

  const handleNext = (focusTab = false) => {
    const next = activeIndex < TIMELINE_MILESTONES.length - 1 ? activeIndex + 1 : 0;
    selectIndex(next, focusTab);
  };

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      handlePrev(true);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      handleNext(true);
    } else if (event.key === 'Home') {
      event.preventDefault();
      selectIndex(0, true);
    } else if (event.key === 'End') {
      event.preventDefault();
      selectIndex(TIMELINE_MILESTONES.length - 1, true);
    }
  };

  return (
    <section
      id="historia"
      className="border-t border-slate-200/70 bg-[#F8FAFC] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Bloco A — Duas Décadas de História Viva */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#0E7490] uppercase">
              2006 – 2027 · Duas décadas de história viva
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0F172A] text-balance md:text-4xl">
              Da origem dos megashows ao novo capítulo solidário do verão fluminense.
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handlePrev(false)}
              aria-label="Marco histórico anterior"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0F172A] transition-colors duration-200 hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D8C]"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
            </button>
            <button
              type="button"
              onClick={() => handleNext(false)}
              aria-label="Próximo marco histórico"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0F172A] transition-colors duration-200 hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D8C]"
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
            </button>
          </div>
        </div>

        {/* Seletor horizontal limpo da linha do tempo (WAI-ARIA Tabs + todos os painéis no DOM) */}
        <div
          className="mt-10"
          role="region"
          aria-label="Linha do tempo interativa de 2006 a 2027"
        >
          <div
            role="tablist"
            aria-label="Anos e marcos históricos"
            onKeyDown={handleTabKeyDown}
            className="flex items-center gap-1.5 overflow-x-auto border-b border-slate-200 pb-4"
          >
            {TIMELINE_MILESTONES.map((milestone, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={milestone.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  role="tab"
                  type="button"
                  id={`tab-${milestone.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  aria-selected={isSelected}
                  aria-controls={`panel-${milestone.id}`}
                  onClick={() => selectIndex(index)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D8C] ${
                    isSelected
                      ? 'bg-[#0A4D8C] text-white'
                      : 'bg-transparent text-[#475569] hover:bg-white hover:text-[#0F172A]'
                  }`}
                >
                  {milestone.yearLabel}
                </button>
              );
            })}
          </div>

          {/* Todos os 7 marcos renderizados no DOM para indexação completa e acessibilidade */}
          {TIMELINE_MILESTONES.map((milestone, index) => {
            const isSelected = index === activeIndex;
            return (
              <div
                key={milestone.id}
                id={`panel-${milestone.id}`}
                role="tabpanel"
                aria-labelledby={`tab-${milestone.id}`}
                hidden={!isSelected}
                className="mt-6 rounded-2xl border border-slate-200/80 bg-white p-8 md:p-10"
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-8">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#475569]">
                      <span className="font-semibold text-[#0A4D8C] tabular-nums">
                        {milestone.yearLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{milestone.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        Marco {index + 1} de {TIMELINE_MILESTONES.length}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0F172A] md:text-3xl">
                      {milestone.title}
                    </h3>

                    <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#475569]">
                      {milestone.summary}
                    </p>

                    <p className="mt-5 border-t border-slate-100 pt-4 text-sm font-medium text-[#0F172A]">
                      {milestone.highlight}
                    </p>
                  </div>

                  <div className="flex flex-col justify-between border-t border-slate-200/70 pt-6 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                    <div>
                      <p className="text-xs font-medium text-[#475569]">
                        {milestone.metricLabel}
                      </p>
                      <p className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0A4D8C] tabular-nums">
                        {milestone.metricValue}
                      </p>
                    </div>

                    <div className="mt-8">
                      <div
                        role="progressbar"
                        aria-label="Progresso na linha do tempo"
                        aria-valuenow={index + 1}
                        aria-valuemin={1}
                        aria-valuemax={TIMELINE_MILESTONES.length}
                        className="h-1 w-full overflow-hidden rounded-full bg-slate-100"
                      >
                        <div
                          className="h-full rounded-full bg-[#0A4D8C] transition-all duration-300"
                          style={{
                            width: `${((index + 1) / TIMELINE_MILESTONES.length) * 100}%`,
                          }}
                        />
                      </div>
                      <p className="mt-2.5 text-xs text-[#475569]">
                        Use as setas ou clique nos anos para percorrer a trajetória.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bloco B — Por que o Espaço Transforma Cabo Frio (Bento Grid Assimétrico) */}
        <div className="mt-20 md:mt-24">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#0E7490] uppercase">
              Impacto econômico, turístico e social
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0F172A] text-balance md:text-4xl">
              Por que o Espaço de Eventos transforma Cabo Frio o ano inteiro.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12">
            {IMPACT_PILLARS.map((pillar, idx) => {
              const spanClass =
                idx === 0
                  ? 'md:col-span-7'
                  : idx === 1
                  ? 'md:col-span-5'
                  : idx === 2
                  ? 'md:col-span-5'
                  : 'md:col-span-7';

              return (
                <article
                  key={pillar.id}
                  className={`${spanClass} flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-7 transition-colors duration-200 hover:border-slate-300 md:p-8`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 text-xs font-medium text-[#475569]">
                      <span className="font-display font-semibold text-[#0F172A] tabular-nums">
                        {pillar.index}.
                      </span>
                      <span className="font-semibold text-[#0A4D8C] tabular-nums">
                        {pillar.metric}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-[#0F172A] md:text-2xl">
                      {pillar.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#475569] md:text-[15px]">
                      {pillar.description}
                    </p>
                  </div>

                  <p className="mt-6 border-t border-slate-100 pt-4 text-xs font-medium text-[#0E7490]">
                    {pillar.highlightNote}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
