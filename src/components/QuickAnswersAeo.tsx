import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import {
  AEO_FAQ_ITEMS,
  CITATION_FACTS,
  FAQ_FILTERS,
  FaqCategory,
} from '../data/venueContent';

const normalizeText = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

export const QuickAnswersAeo: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<FaqCategory>('todas');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFaqs = useMemo(() => {
    const normalized = normalizeText(searchQuery.trim());
    return AEO_FAQ_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'todas' || item.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!normalized) return true;
      return (
        normalizeText(item.question).includes(normalized) ||
        normalizeText(item.directAnswer).includes(normalized) ||
        normalizeText(item.categoryLabel).includes(normalized)
      );
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section
      id="duvidas"
      aria-labelledby="titulo-duvidas-frequentes"
      className="border-t border-slate-200/70 bg-[#F8FAFC] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Cabeçalho SXO + AEO */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#0E7490] uppercase">
              Respostas diretas e fatos verificados
            </p>
            <h2
              id="titulo-duvidas-frequentes"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0F172A] text-balance md:text-4xl"
            >
              Perguntas frequentes sobre o Espaço de Eventos de Cabo Frio.
            </h2>
            <p
              data-speakable="true"
              className="mt-3 text-sm leading-relaxed text-[#475569] md:text-base"
            >
              Informações objetivas e atualizadas sobre endereço, programação 2027, pista solidária, rotas de transporte, acessibilidade e impacto em Cabo Frio.
            </p>
          </div>

          {/* Busca instantânea (SXO) */}
          <div className="w-full max-w-sm">
            <label htmlFor="busca-duvidas" className="sr-only">
              Buscar nas perguntas frequentes
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#475569]"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <input
                id="busca-duvidas"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar por endereço, 2027, ônibus, PcD..."
                className="w-full rounded-full border border-slate-200 bg-white py-2.5 pr-10 pl-10 text-sm text-[#0F172A] placeholder:text-slate-400 transition-colors focus:border-[#0A4D8C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0A4D8C]/20"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Limpar busca"
                  className="absolute top-1/2 right-3 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-slate-400 hover:bg-slate-200/70 hover:text-[#0F172A]"
                >
                  <X className="h-3.5 w-3.5" strokeWidth={1.8} />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Filtro segmentado de categorias */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/80 pb-5">
          <div
            role="group"
            aria-label="Filtrar perguntas por tema"
            className="inline-flex items-center gap-1 overflow-x-auto rounded-full border border-slate-200/80 bg-white p-1"
          >
            {FAQ_FILTERS.map((filter) => {
              const active = selectedCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(filter.id)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D8C] ${
                    active
                      ? 'bg-[#0A4D8C] text-white'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <p aria-live="polite" className="text-xs text-[#475569] tabular-nums">
            Exibindo {filteredFaqs.length} de {AEO_FAQ_ITEMS.length} respostas verificadas
          </p>
        </div>

        {/* Lista de respostas diretas (JSON-LD unificado como fonte única de FAQPage) */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredFaqs.length === 0 ? (
            <div className="col-span-full rounded-2xl border border-slate-200/80 bg-white p-8 text-center">
              <p className="font-display text-base font-semibold text-[#0F172A]">
                Nenhuma resposta encontrada para "{searchQuery}".
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('todas');
                }}
                className="mt-3 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#0A4D8C] transition-colors hover:border-[#0A4D8C]"
              >
                Mostrar todas as perguntas
              </button>
            </div>
          ) : (
            filteredFaqs.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-7 transition-colors duration-200 hover:border-slate-300"
              >
                <div>
                  <p className="text-xs font-medium text-[#0E7490]">
                    {item.categoryLabel}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-[#0F172A]">
                    {item.question}
                  </h3>
                  <div>
                    <p
                      data-speakable="true"
                      className="mt-3 text-sm leading-relaxed text-[#475569]"
                    >
                      {item.directAnswer}
                    </p>
                  </div>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <a
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0A4D8C] transition-colors hover:text-[#083C6E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D8C] rounded-sm"
                  >
                    <span>Fonte: {item.sourceLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))
          )}
        </div>

        {/* Ficha de Referência Estruturada (Imprensa, Visitantes e Citação Direta) */}
        <div className="mt-14 rounded-3xl border border-slate-200/80 bg-white p-7 sm:p-9">
          <div className="flex flex-col justify-between gap-3 border-b border-slate-200/80 pb-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#0E7490] uppercase">
                Ficha rápida de referência
              </p>
              <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-[#0F172A] md:text-2xl">
                Dados essenciais para imprensa, visitantes e pesquisa.
              </h3>
            </div>
            <p className="text-xs text-[#475569]">
              Resumo consolidado a partir de registros oficiais e imprensa regional
            </p>
          </div>

          <dl className="mt-6 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {CITATION_FACTS.map((fact) => (
              <div key={fact.label}>
                <dt className="text-xs font-medium text-[#475569]">
                  {fact.label}
                </dt>
                <dd
                  data-speakable="true"
                  className="mt-1.5 font-display text-base font-bold tracking-tight text-[#0F172A] tabular-nums"
                >
                  {fact.value}
                </dd>
                <dd className="mt-1 text-xs leading-relaxed text-[#475569]">
                  {fact.context}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};
