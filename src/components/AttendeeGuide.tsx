import React, { useEffect, useRef, useState } from 'react';
import {
  Bus,
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  MapPin,
  Navigation,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import {
  DISTANCE_POINTS,
  EMERGENCY_CONTACTS,
  MOBILITY_DETAILS,
  MobilityLayer,
  PRACTICAL_TIPS,
  PUBLIC_TRANSIT_NOTE,
  VENUE_ADDRESS,
} from '../data/venueContent';

const LAYER_OPTIONS: { id: MobilityLayer; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'apps', label: 'Apps' },
  { id: 'taxis', label: 'Táxis' },
  { id: 'fluxo', label: 'Fluxo' },
];

export const AttendeeGuide: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [activeLayer, setActiveLayer] = useState<MobilityLayer>('todos');
  const [expandedTipId, setExpandedTipId] = useState<string>('conforto');
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const scheduleResetCopied = () => {
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false);
      copyTimerRef.current = null;
    }, 2600);
  };

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(VENUE_ADDRESS.fullLine);
      setCopied(true);
      scheduleResetCopied();
    } catch {
      // Fallback para ambientes onde clipboard API é restrita
      const textarea = document.createElement('textarea');
      textarea.value = VENUE_ADDRESS.fullLine;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      scheduleResetCopied();
    }
  };

  const layerVisible = (layer: Exclude<MobilityLayer, 'todos'>) =>
    activeLayer === 'todos' || activeLayer === layer;

  const activeMobilityItems =
    activeLayer === 'todos'
      ? MOBILITY_DETAILS
      : MOBILITY_DETAILS.filter((item) => item.layer === activeLayer);

  return (
    <section
      id="como-chegar"
      className="border-t border-slate-200/70 bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Cabeçalho da seção */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#0E7490] uppercase">
            Guia prático do participante
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0F172A] text-balance md:text-4xl">
            Como chegar sem erro e aproveitar cada hora com tranquilidade.
          </h2>
        </div>

        {/* Subbloco 5.1 — Endereço + Atalhos GPS + Mapa Viário SVG Interativo */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Cartão de Endereço e Mobilidade */}
          <div className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-[#F8FAFC] p-7 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0A4D8C]">
                <MapPin className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                <span>Endereço oficial da arena</span>
              </div>

              <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-[#0F172A] sm:text-2xl">
                {VENUE_ADDRESS.street}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#475569]">
                {VENUE_ADDRESS.neighborhood}
              </p>

              <p className="mt-4 border-t border-slate-200/80 pt-4 text-sm leading-relaxed text-[#475569]">
                <span className="font-semibold text-[#0F172A]">Referência fácil: </span>
                {VENUE_ADDRESS.reference}
              </p>

              {/* 3 ações diretas em linha */}
              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0A4D8C] px-4 py-2.5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#083C6E] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D8C] focus-visible:ring-offset-2"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                      <span>Copiado!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                      <span>Copiar endereço</span>
                    </>
                  )}
                </button>

                <a
                  href={VENUE_ADDRESS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#0F172A] transition-colors duration-200 hover:border-[#0A4D8C] hover:text-[#0A4D8C] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D8C]"
                >
                  <Navigation className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                  <span>Google Maps</span>
                </a>

                <a
                  href={VENUE_ADDRESS.wazeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#0F172A] transition-colors duration-200 hover:border-[#0A4D8C] hover:text-[#0A4D8C] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D8C]"
                >
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                  <span>Waze</span>
                </a>
              </div>

              <div role="status" aria-live="polite" className="sr-only">
                {copied ? 'Endereço copiado para a área de transferência.' : ''}
              </div>
            </div>

            {/* Nota amigável de transporte público */}
            <div className="mt-8 border-t border-slate-200/80 pt-6">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0F172A]">
                <Bus className="h-4 w-4 text-[#0E7490]" strokeWidth={1.6} aria-hidden="true" />
                <span>{PUBLIC_TRANSIT_NOTE.title}</span>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[#475569]">
                {PUBLIC_TRANSIT_NOTE.summary}
              </p>
              <p className="mt-2.5 text-xs leading-relaxed font-medium text-[#0F172A]">
                {PUBLIC_TRANSIT_NOTE.recommendation}
              </p>
            </div>
          </div>

          {/* Mapa Viário Minimalista em SVG com Camadas Clicáveis */}
          <div className="flex flex-col rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-7 lg:col-span-7">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-display text-lg font-bold tracking-tight text-[#0F172A]">
                  Mapa Viário de Mobilidade
                </h3>
                <p className="text-xs text-[#475569]">
                  Filtre as camadas para ver pontos de embarque e vias operacionais.
                </p>
              </div>

              <div
                role="group"
                aria-label="Filtrar camadas do mapa viário"
                className="inline-flex self-start rounded-full border border-slate-200/80 bg-[#F8FAFC] p-1 sm:self-auto"
              >
                {LAYER_OPTIONS.map((option) => {
                  const active = activeLayer === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setActiveLayer(option.id)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D8C] ${
                        active
                          ? 'bg-[#0A4D8C] text-white'
                          : 'text-[#475569] hover:text-[#0F172A]'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* SVG Minimalista Viário */}
            <div className="mt-4">
              <svg
                viewBox="0 0 640 310"
                role="img"
                aria-label="Mapa viário esquemático do entorno do Espaço de Eventos de Cabo Frio mostrando Rodovia Márcio Corrêa, pontos de aplicativos e táxis"
                className="h-auto w-full select-none"
              >
                <rect
                  x="4"
                  y="4"
                  width="632"
                  height="302"
                  rx="18"
                  fill="#F8FAFC"
                  stroke="#E2E8F0"
                  strokeWidth="1.2"
                />

                {/* Quadras estilizadas ao fundo */}
                <rect x="28" y="24" width="142" height="62" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
                <text x="99" y="53" textAnchor="middle" fill="#64748B" fontSize="10" fontWeight="600">
                  Assaí Atacadista
                </text>
                <text x="99" y="68" textAnchor="middle" fill="#94A3B8" fontSize="9">
                  Parada RJ-140 (4 min a pé)
                </text>

                {/* Rodovia Márcio Corrêa (RJ-140) — Camada Fluxo */}
                <g opacity={layerVisible('fluxo') ? 1 : 0.28}>
                  <path
                    d="M 20 112 L 620 112"
                    stroke={activeLayer === 'fluxo' ? '#0E7490' : '#0F172A'}
                    strokeWidth="16"
                    strokeLinecap="round"
                    strokeOpacity="0.14"
                  />
                  <path
                    d="M 20 112 L 620 112"
                    stroke={activeLayer === 'fluxo' ? '#0E7490' : '#64748B'}
                    strokeWidth="2"
                    strokeDasharray="8 6"
                  />
                  <text
                    x="320"
                    y="100"
                    textAnchor="middle"
                    fill="#0E7490"
                    fontSize="10.5"
                    fontWeight="700"
                  >
                    RODOVIA MÁRCIO CORRÊA (RJ-140) · CIRCULAÇÃO PRESERVADA
                  </text>
                </g>

                {/* Rua Luiz Feliciano Cardoso (Via dedicada ao evento) — Camada Fluxo */}
                <g opacity={layerVisible('fluxo') ? 1 : 0.28}>
                  <path
                    d="M 218 112 L 218 282"
                    stroke="#0E7490"
                    strokeWidth="10"
                    strokeOpacity="0.18"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 218 112 L 218 282"
                    stroke="#0E7490"
                    strokeWidth="1.8"
                  />
                  <text
                    x="206"
                    y="214"
                    textAnchor="end"
                    fill="#0E7490"
                    fontSize="9.5"
                    fontWeight="600"
                  >
                    R. Luiz Feliciano Cardoso
                  </text>
                  <text
                    x="206"
                    y="228"
                    textAnchor="end"
                    fill="#64748B"
                    fontSize="8.5"
                  >
                    Operação do evento
                  </text>
                </g>

                {/* Arena Central — Espaço de Eventos (contorno poligonal real do terreno) */}
                <polygon
                  points="244,144 326,144 436,218 436,264 244,264"
                  fill="#0B172A"
                  stroke="#0F172A"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <text
                  x="328"
                  y="216"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="11.5"
                  fontWeight="700"
                >
                  ESPAÇO DE EVENTOS
                </text>
                <text
                  x="328"
                  y="234"
                  textAnchor="middle"
                  fill="#94A3B8"
                  fontSize="9"
                >
                  Rod. Márcio Corrêa, 980 · Guarani
                </text>

                {/* Camada Apps — Ruas Los Angeles e Luís Lindenberg */}
                <g opacity={layerVisible('apps') ? 1 : 0.22}>
                  <path
                    d="M 464 112 L 464 256 L 606 256"
                    stroke="#0A4D8C"
                    strokeWidth="8"
                    strokeOpacity="0.18"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="496" cy="186" r="7" fill="#0A4D8C" />
                  <circle cx="496" cy="186" r="14" fill="#0A4D8C" fillOpacity="0.14" />
                  <rect
                    x="472"
                    y="142"
                    width="144"
                    height="56"
                    rx="10"
                    fill="#FFFFFF"
                    stroke="#0A4D8C"
                    strokeWidth="1.4"
                  />
                  <text x="544" y="164" textAnchor="middle" fill="#0A4D8C" fontSize="10" fontWeight="700">
                    APPS · UBER / 99
                  </text>
                  <text x="544" y="179" textAnchor="middle" fill="#334155" fontSize="9">
                    R. Los Angeles e
                  </text>
                  <text x="544" y="191" textAnchor="middle" fill="#334155" fontSize="9">
                    R. Luís Lindenberg
                  </text>
                </g>

                {/* Camada Táxis — Rua Ponta Grossa (a partir das 00h00) */}
                <g opacity={layerVisible('taxis') ? 1 : 0.22}>
                  <path
                    d="M 52 146 L 52 268 L 194 268"
                    stroke="#D97706"
                    strokeWidth="7"
                    strokeOpacity="0.2"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <rect
                    x="28"
                    y="144"
                    width="156"
                    height="56"
                    rx="10"
                    fill="#FFFFFF"
                    stroke="#D97706"
                    strokeWidth="1.4"
                  />
                  <text x="106" y="166" textAnchor="middle" fill="#B45309" fontSize="10" fontWeight="700">
                    TÁXIS CREDENCIADOS
                  </text>
                  <text x="106" y="181" textAnchor="middle" fill="#334155" fontSize="9">
                    Rua Ponta Grossa
                  </text>
                  <text x="106" y="193" textAnchor="middle" fill="#64748B" fontSize="8.5">
                    Exclusivo a partir das 00h00
                  </text>
                </g>
              </svg>
            </div>

            {/* Legenda detalhada da camada ativa */}
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {activeMobilityItems.map((item) => (
                <div
                  key={item.layer}
                  className="rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-3.5"
                >
                  <p
                    className="text-xs font-bold"
                    style={{ color: item.color }}
                  >
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#0F172A]">
                    {item.street}
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed text-[#475569]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Distâncias em Grid Compacto */}
        <div className="mt-10 rounded-3xl border border-slate-200/80 bg-[#F8FAFC] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <h3 className="font-display text-lg font-bold tracking-tight text-[#0F172A]">
              Distâncias a partir do Espaço de Eventos
            </h3>
            <p className="text-xs text-[#475569]">
              Localização estratégica na entrada de Cabo Frio e fácil acesso pela RJ-140
            </p>
          </div>

          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-slate-200/80 pt-6 sm:grid-cols-3 lg:grid-cols-7">
            {DISTANCE_POINTS.map((point) => (
              <div key={point.place} className="flex flex-col">
                <dt className="order-2 mt-1 text-xs font-semibold text-[#0F172A]">
                  {point.place}
                </dt>
                <dd className="order-1 font-display text-xl font-bold tracking-tight text-[#0A4D8C] tabular-nums">
                  {point.distance}
                </dd>
                <dd className="order-3 mt-0.5 text-[11px] text-[#475569]">{point.context}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Subbloco 5.2 — Dicas Rápidas para Curtir com Conforto & Segurança */}
        <div className="mt-16">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#0E7490] uppercase">
              Conforto, inclusão e cuidado coletivo
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F172A] md:text-3xl">
              Orientações essenciais antes de sair de casa.
            </h3>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {PRACTICAL_TIPS.map((tip) => {
              const isOpen = expandedTipId === tip.id;
              const accentClass =
                tip.accent === 'inclusion'
                  ? 'text-[#059669]'
                  : tip.accent === 'solar'
                  ? 'text-[#D97706]'
                  : tip.accent === 'lagoon'
                  ? 'text-[#0E7490]'
                  : 'text-[#0A4D8C]';

              return (
                <div
                  key={tip.id}
                  className="rounded-2xl border border-slate-200/80 bg-white transition-colors duration-200 hover:border-slate-300"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`tip-panel-${tip.id}`}
                    onClick={() => setExpandedTipId(isOpen ? '' : tip.id)}
                    className="flex w-full items-start justify-between gap-4 p-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D8C] rounded-2xl"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-xs font-medium text-[#475569]">
                        <span className={`font-display font-bold tabular-nums ${accentClass}`}>
                          {tip.index}.
                        </span>
                        <span>{tip.subtitle}</span>
                      </div>
                      <h4 className="mt-2 font-display text-lg font-bold tracking-tight text-[#0F172A]">
                        {tip.title}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                        {tip.summary}
                      </p>
                    </div>

                    <ChevronDown
                      className={`mt-1 h-5 w-5 shrink-0 text-[#475569] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#0A4D8C]' : ''
                      }`}
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </button>

                  <div
                    id={`tip-panel-${tip.id}`}
                    hidden={!isOpen}
                    className="border-t border-slate-100 px-6 pb-6 pt-4"
                  >
                    <ul className="space-y-2.5 text-sm leading-relaxed text-[#475569]">
                      {tip.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-2.5">
                          <Check
                            className={`mt-0.5 h-4 w-4 shrink-0 ${accentClass}`}
                            strokeWidth={1.8}
                            aria-hidden="true"
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Barra discreta de apoio e discagem rápida */}
          <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/80 bg-[#F8FAFC] px-6 py-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5 text-xs font-medium text-[#0F172A]">
              <ShieldCheck
                className="h-4 w-4 shrink-0 text-[#059669]"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <span>Canais oficiais de apoio e emergência em Cabo Frio:</span>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {EMERGENCY_CONTACTS.map((contact) => (
                <a
                  key={contact.number}
                  href={contact.tel}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A4D8C] transition-colors hover:text-[#083C6E] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D8C] rounded-sm"
                >
                  <Phone className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                  <span className="tabular-nums">{contact.number}</span>
                  <span className="font-normal text-[#475569]">{contact.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
