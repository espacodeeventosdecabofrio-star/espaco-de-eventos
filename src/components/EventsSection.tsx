import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Calendar, HeartHandshake, ShieldCheck, Ticket, X } from 'lucide-react';
import {
  EVENT_COMPARISON_ROWS,
  EVENT_FILTERS,
  EventCategory,
  FEATURED_SEASON_2027,
  SHOWCASE_EVENTS,
  TICKET_CHANNELS,
} from '../data/venueContent';

export const EventsSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<EventCategory>('todos');
  const [modalOpen, setModalOpen] = useState(false);
  const closeModalButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const wasModalOpenRef = useRef(false);

  const openModal = (event: React.MouseEvent<HTMLButtonElement>) => {
    lastTriggerRef.current = event.currentTarget;
    setModalOpen(true);
  };

  const filteredEvents =
    activeFilter === 'todos'
      ? SHOWCASE_EVENTS
      : SHOWCASE_EVENTS.filter((item) => item.category === activeFilter);

  useEffect(() => {
    if (modalOpen) {
      wasModalOpenRef.current = true;
      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') setModalOpen(false);
      };
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
      closeModalButtonRef.current?.focus();
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', onKeyDown);
      };
    } else if (wasModalOpenRef.current) {
      wasModalOpenRef.current = false;
      lastTriggerRef.current?.focus();
    }
  }, [modalOpen]);

  return (
    <section id="eventos" className="border-t border-slate-200/70 bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        {/* Cabeçalho da seção */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#0E7490] uppercase">
              Agenda e grandes realizações
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0F172A] text-balance md:text-4xl">
              Dos maiores festivais do verão às grandes feiras de negócios.
            </h2>
          </div>

          <button
            type="button"
            onClick={openModal}
            className="inline-flex items-center justify-center gap-2 self-start rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors duration-200 hover:border-[#0A4D8C] hover:text-[#0A4D8C] whitespace-nowrap shrink-0 md:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D8C]"
          >
            <Ticket className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            <span>Canais Oficiais de Ingressos</span>
          </button>
        </div>

        {/* Destaque Minimalista de Contraste (#0B172A) — Festival de Verão 2027 */}
        <div className="mt-10 overflow-hidden rounded-3xl bg-[#0B172A] p-8 text-white md:p-12">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#F59E0B] uppercase">
                {FEATURED_SEASON_2027.eyebrow}
              </p>
              <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-white md:text-4xl">
                {FEATURED_SEASON_2027.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed tracking-[0.01em] text-slate-300 md:text-base">
                {FEATURED_SEASON_2027.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={openModal}
              className="inline-flex items-center justify-center gap-2 self-start rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0B172A] transition-colors duration-200 hover:bg-slate-100 whitespace-nowrap shrink-0 lg:self-end focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B172A]"
            >
              <span>Acompanhar Canais Oficiais</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>

          {/* Line-up em 3 colunas limpas */}
          <div className="mt-9 grid grid-cols-1 divide-y divide-white/12 border-y border-white/12 md:grid-cols-3 md:divide-x md:divide-y-0">
            {FEATURED_SEASON_2027.lineup.map((item, idx) => (
              <div
                key={item.date}
                className={`py-5 md:py-6 ${
                  idx === 0 ? 'md:pr-8' : idx === 2 ? 'md:pl-8' : 'md:px-8'
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-slate-400 tabular-nums">
                  <Calendar className="h-3.5 w-3.5 text-[#F59E0B]" strokeWidth={1.6} aria-hidden="true" />
                  <span>{item.day}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-slate-200">{item.date}</span>
                </div>
                <p className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
                  {item.artist}
                </p>
                <p className="mt-1 text-xs leading-relaxed tracking-[0.01em] text-slate-300">
                  {item.note}
                </p>
              </div>
            ))}
          </div>

          {/* Nota de acesso solidário */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <HeartHandshake
                className="mt-0.5 h-5 w-5 shrink-0 text-[#34D399]"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <p className="text-sm leading-relaxed tracking-[0.01em] text-slate-200">
                <span className="font-semibold text-white">Acesso Solidário e Camarotes: </span>
                {FEATURED_SEASON_2027.accessSummary}
              </p>
            </div>
          </div>
        </div>

        {/* Vitrine filtrável dos grandes eventos */}
        <div className="mt-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-2xl font-bold tracking-tight text-[#0F172A]">
                Grandes acontecimentos do calendário
              </h3>
              <p className="mt-1 text-sm text-[#475569]">
                Filtre por segmento para explorar os eventos que marcam Cabo Frio.
              </p>
            </div>

            {/* Controle segmentado funcional */}
            <div
              role="group"
              aria-label="Filtrar eventos por categoria"
              className="inline-flex items-center gap-1 overflow-x-auto rounded-full border border-slate-200/80 bg-[#F8FAFC] p-1"
            >
              {EVENT_FILTERS.map((filter) => {
                const isActive = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D8C] ${
                      isActive
                        ? 'bg-[#0A4D8C] text-white'
                        : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredEvents.map((event) => (
              <article
                key={event.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-7 transition-colors duration-200 hover:border-slate-300"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#475569]">
                    <span className="font-semibold text-[#0E7490]">{event.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{event.period}</span>
                  </div>

                  <h4 className="mt-3 font-display text-xl font-bold tracking-tight text-[#0F172A]">
                    {event.name}
                  </h4>

                  <p className="mt-1.5 text-xs font-semibold text-[#0A4D8C] tabular-nums">
                    {event.scale}
                  </p>

                  <p className="mt-3.5 text-sm leading-relaxed text-[#475569]">
                    {event.summary}
                  </p>
                </div>

                <ul className="mt-6 space-y-1.5 border-t border-slate-100 pt-4 text-xs text-[#475569]">
                  {event.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-[#0A4D8C]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {/* Barra inline sempre visível de canais oficiais homologados */}
          <div className="mt-10 flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/80 bg-[#F8FAFC] px-6 py-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#0E7490] uppercase">
                Canais Oficiais Homologados
              </p>
              <p className="mt-1 text-xs text-[#475569]">
                Adquira ingressos pagos e consulte comunicados exclusivamente nas plataformas oficiais:
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              {TICKET_CHANNELS.map((channel) => (
                <a
                  key={channel.id}
                  href={channel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#0A4D8C] hover:text-[#0A4D8C] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D8C]"
                >
                  <span>{channel.name}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Tabela comparativa semântica dos principais eventos (escaneabilidade e citação por IA) */}
          <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200/80 bg-white">
            <div className="border-b border-slate-200/80 bg-[#F8FAFC] px-6 py-4">
              <h4 className="font-display text-base font-bold tracking-tight text-[#0F172A]">
                Resumo comparativo dos principais eventos
              </h4>
              <p className="mt-0.5 text-xs text-[#475569]">
                Calendário consolidado de festivais, feiras e encontros no Espaço de Eventos de Cabo Frio.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-xs">
                <caption className="sr-only">
                  Comparativo de período, escala verificada, formato de acesso e canal oficial dos principais eventos do Espaço de Eventos de Cabo Frio
                </caption>
                <thead>
                  <tr className="border-b border-slate-200/80 bg-white text-[11px] font-semibold tracking-wider text-[#475569] uppercase">
                    <th scope="col" className="px-6 py-3.5">Evento</th>
                    <th scope="col" className="px-6 py-3.5">Período</th>
                    <th scope="col" className="px-6 py-3.5">Escala verificada</th>
                    <th scope="col" className="px-6 py-3.5">Acesso</th>
                    <th scope="col" className="px-6 py-3.5">Canal oficial</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {EVENT_COMPARISON_ROWS.map((row) => (
                    <tr key={row.event} className="transition-colors hover:bg-[#F8FAFC]/70">
                      <th scope="row" className="px-6 py-3.5 font-display font-semibold text-[#0F172A]">
                        {row.event}
                      </th>
                      <td className="px-6 py-3.5 text-[#475569] tabular-nums">{row.period}</td>
                      <td className="px-6 py-3.5 font-medium text-[#0A4D8C] tabular-nums">{row.scale}</td>
                      <td className="px-6 py-3.5 text-[#475569]">{row.access}</td>
                      <td className="px-6 py-3.5 font-medium text-[#0E7490]">{row.officialChannel}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Minimalista de Canais Oficiais de Ingressos */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-ingressos-titulo"
        >
          <div
            className="fixed inset-0 bg-[#0B172A]/55 backdrop-blur-xs"
            onClick={() => setModalOpen(false)}
          />

          <div className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200/80 pb-5">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-[#0E7490] uppercase">
                  Compra e participação seguras
                </p>
                <h3
                  id="modal-ingressos-titulo"
                  className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#0F172A]"
                >
                  Ingressos & Canais Oficiais
                </h3>
              </div>

              <button
                ref={closeModalButtonRef}
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Fechar janela de canais oficiais"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-[#0F172A] transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D8C]"
              >
                <X className="h-5 w-5" strokeWidth={1.6} />
              </button>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#475569]">
              Para garantir tranquilidade na entrada, acompanhe sempre a abertura oficial de vendas e adquira setores pagos exclusivamente pelas plataformas homologadas abaixo.
            </p>

            <div className="mt-6 divide-y divide-slate-200/80 border-y border-slate-200/80">
              {TICKET_CHANNELS.map((channel) => (
                <div
                  key={channel.id}
                  className="flex flex-col justify-between gap-4 py-5 sm:flex-row sm:items-center"
                >
                  <div className="max-w-md">
                    <p className="text-xs font-medium text-[#0E7490]">{channel.role}</p>
                    <h4 className="mt-1 font-display text-lg font-bold text-[#0F172A]">
                      {channel.name}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                      {channel.description}
                    </p>
                  </div>

                  <a
                    href={channel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#0A4D8C] hover:text-[#0A4D8C] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D8C]"
                  >
                    <span>{channel.ctaLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                  </a>
                </div>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 rounded-2xl bg-[#F8FAFC] p-5 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <ShieldCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#0A4D8C]"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold text-[#0F172A]">Meia-entrada legal</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                    Leve o comprovante atualizado (estudante, ID Jovem, idoso, PcD ou professor conforme legislação vigente) junto ao documento oficial com foto.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <HeartHandshake
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#059669]"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold text-[#0F172A]">Ingresso e Pista Solidária</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                    No Festival de Verão 2027, a pista tem entrada gratuita mediante 1 kg de alimento não perecível, respeitando a lotação máxima da arena.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-full bg-[#0A4D8C] px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#083C6E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D8C]"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
