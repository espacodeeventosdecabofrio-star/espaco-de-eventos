import React, { useState } from 'react';
import { Check, Compass, Layers } from 'lucide-react';
import { VENUE_SECTORS, VenueMapMode, VenueSector } from '../data/venueContent';

// Perímetro poligonal real do terreno do Espaço de Eventos de Cabo Frio
const SITE_POLYGON_POINTS = '46,48 284,48 594,272 594,424 46,424';

export const InteractiveVenueMap: React.FC = () => {
  const [mode, setMode] = useState<VenueMapMode>('festival');
  const [selectedSectorId, setSelectedSectorId] = useState<string>('circuito-trios');

  const sectors = VENUE_SECTORS.filter((s) => s.mode === mode);
  const activeSector: VenueSector =
    sectors.find((s) => s.id === selectedSectorId) ?? sectors[0];

  const handleModeChange = (nextMode: VenueMapMode) => {
    setMode(nextMode);
    const firstSector = VENUE_SECTORS.find((s) => s.mode === nextMode);
    if (firstSector) {
      setSelectedSectorId(firstSector.id);
    }
  };

  const isSelected = (id: string) => activeSector.id === id;

  return (
    <section
      id="espaco"
      className="border-t border-slate-200/70 bg-[#F8FAFC] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Cabeçalho + Toggle Elegante */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#0E7490] uppercase">
              Planta interativa dos setores
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0F172A] text-balance md:text-4xl">
              Um espaço aberto que se transforma para cada experiência.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#475569] md:text-base">
              Alterne entre a montagem de grandes festivais e a configuração de feiras de negócios sobre o perímetro real da arena. Clique em qualquer setor da planta para ver detalhes de acesso e serviços.
            </p>
          </div>

          <div
            role="group"
            aria-label="Alternar configuração da planta do espaço"
            className="inline-flex self-start rounded-full border border-slate-200 bg-white p-1 lg:self-end"
          >
            <button
              type="button"
              aria-pressed={mode === 'festival'}
              onClick={() => handleModeChange('festival')}
              className={`rounded-full px-5 py-2 text-xs font-semibold transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D8C] ${
                mode === 'festival'
                  ? 'bg-[#0A4D8C] text-white'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              Modo Festival & Trios
            </button>
            <button
              type="button"
              aria-pressed={mode === 'feira'}
              onClick={() => handleModeChange('feira')}
              className={`rounded-full px-5 py-2 text-xs font-semibold transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D8C] ${
                mode === 'feira'
                  ? 'bg-[#0A4D8C] text-white'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              Modo Feira & Pavilhões
            </button>
          </div>
        </div>

        {/* Grid principal em 2 colunas: Planta Arquitetônica SVG + Painel Explicativo */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Coluna Esquerda: Planta Arquitetônica em SVG Interativo */}
          <div className="flex flex-col rounded-3xl border border-slate-200/80 bg-white p-5 sm:p-7 lg:col-span-7">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 text-xs text-[#475569]">
              <span className="flex items-center gap-2 font-medium text-[#0F172A]">
                <Layers className="h-4 w-4 text-[#0A4D8C]" strokeWidth={1.6} aria-hidden="true" />
                {mode === 'festival'
                  ? 'Planta do terreno · Montagem Festival (20 mil a 50 mil m²)'
                  : 'Planta do terreno · Montagem Feira + Forte (5.400 m² cobertos)'}
              </span>
              <span className="hidden items-center gap-1.5 sm:inline-flex">
                <Compass className="h-3.5 w-3.5 text-[#0E7490]" strokeWidth={1.6} aria-hidden="true" />
                <span>Perímetro Oficial · RJ-140</span>
              </span>
            </div>

            <div className="mt-4 flex-1">
              {mode === 'festival' ? (
                <svg
                  viewBox="0 0 640 460"
                  role="group"
                  aria-label="Planta interativa do Espaço de Eventos no Modo Festival e Trios sobre o perímetro real do terreno"
                  className="h-auto w-full select-none"
                >
                  <defs>
                    <pattern
                      id="blueprintGridFestival"
                      width="24"
                      height="24"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 24 0 L 0 0 0 24"
                        fill="none"
                        stroke="#E2E8F0"
                        strokeWidth="0.65"
                      />
                    </pattern>
                    <clipPath id="siteClipFestival">
                      <polygon points={SITE_POLYGON_POINTS} />
                    </clipPath>
                  </defs>

                  {/* Referência de acesso principal */}
                  <text
                    x="165"
                    y="32"
                    textAnchor="middle"
                    fill="#64748B"
                    fontSize="10"
                    fontWeight="600"
                    letterSpacing="0.06em"
                  >
                    ACESSO · ROD. MÁRCIO CORRÊA (RJ-140)
                  </text>

                  {/* Sombra suave + polígono real do terreno */}
                  <polygon
                    points={SITE_POLYGON_POINTS}
                    fill="#F8FAFC"
                    stroke="#0F172A"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <rect
                    x="46"
                    y="48"
                    width="548"
                    height="376"
                    fill="url(#blueprintGridFestival)"
                    clipPath="url(#siteClipFestival)"
                  />

                  {/* Anotação discreta ao longo da face diagonal do terreno */}
                  <text
                    x="460"
                    y="156"
                    textAnchor="middle"
                    fill="#94A3B8"
                    fontSize="9.5"
                    fontWeight="600"
                    letterSpacing="0.08em"
                    transform="rotate(35.8 460 156)"
                  >
                    LIMITE DIAGONAL · ACESSO APPS / SERVIÇO
                  </text>

                  {/* F3 — Camarote Oficial (~1.200 m²) na ala superior reta */}
                  <g
                    role="button"
                    tabIndex={0}
                    aria-pressed={isSelected('camarote-oficial')}
                    aria-label="Selecionar setor F3: Camarote Oficial"
                    onClick={() => setSelectedSectorId('camarote-oficial')}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedSectorId('camarote-oficial');
                      }
                    }}
                    className="cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0A4D8C] focus-visible:outline-offset-2"
                  >
                    <rect
                      x="64"
                      y="64"
                      width="208"
                      height="56"
                      rx="11"
                      fill={isSelected('camarote-oficial') ? '#0A4D8C' : '#FFFFFF'}
                      stroke={isSelected('camarote-oficial') ? '#0A4D8C' : '#CBD5E1'}
                      strokeWidth={isSelected('camarote-oficial') ? 2.2 : 1.2}
                    />
                    <text
                      x="168"
                      y="88"
                      textAnchor="middle"
                      fill={isSelected('camarote-oficial') ? '#FFFFFF' : '#0F172A'}
                      fontSize="11"
                      fontWeight="700"
                    >
                      F3 · Camarote Oficial
                    </text>
                    <text
                      x="168"
                      y="105"
                      textAnchor="middle"
                      fill={isSelected('camarote-oficial') ? '#E2E8F0' : '#64748B'}
                      fontSize="9.5"
                    >
                      ~1.200 m² cobertos · Open Bar
                    </text>
                  </g>

                  {/* F1 — Circuito de Trios Elétricos (Looping 360°) */}
                  <g
                    role="button"
                    tabIndex={0}
                    aria-pressed={isSelected('circuito-trios')}
                    aria-label="Selecionar setor F1: Circuito de Trios Elétricos"
                    onClick={() => setSelectedSectorId('circuito-trios')}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedSectorId('circuito-trios');
                      }
                    }}
                    className="cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0A4D8C] focus-visible:outline-offset-2"
                  >
                    <rect
                      x="64"
                      y="134"
                      width="326"
                      height="200"
                      rx="88"
                      fill={isSelected('circuito-trios') ? '#0A4D8C' : '#FFFFFF'}
                      fillOpacity={isSelected('circuito-trios') ? 0.14 : 0.9}
                      stroke={isSelected('circuito-trios') ? '#0A4D8C' : '#94A3B8'}
                      strokeWidth={isSelected('circuito-trios') ? 2.4 : 1.5}
                      strokeDasharray="6 5"
                    />
                    <text
                      x="227"
                      y="156"
                      textAnchor="middle"
                      fill={isSelected('circuito-trios') ? '#0A4D8C' : '#334155'}
                      fontSize="10.5"
                      fontWeight="700"
                    >
                      F1 · CIRCUITO DE TRIOS (LOOPING 360°)
                    </text>
                  </g>

                  {/* F2 — Palco Principal & Pista Central */}
                  <g
                    role="button"
                    tabIndex={0}
                    aria-pressed={isSelected('palco-pista')}
                    aria-label="Selecionar setor F2: Palco Principal e Pista Central"
                    onClick={() => setSelectedSectorId('palco-pista')}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedSectorId('palco-pista');
                      }
                    }}
                    className="cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0A4D8C] focus-visible:outline-offset-2"
                  >
                    <rect
                      x="104"
                      y="168"
                      width="246"
                      height="132"
                      rx="24"
                      fill={isSelected('palco-pista') ? '#0E7490' : '#FFFFFF'}
                      fillOpacity={isSelected('palco-pista') ? 0.16 : 0.96}
                      stroke={isSelected('palco-pista') ? '#0E7490' : '#CBD5E1'}
                      strokeWidth={isSelected('palco-pista') ? 2.4 : 1.3}
                    />
                    <rect
                      x="118"
                      y="190"
                      width="48"
                      height="88"
                      rx="8"
                      fill={isSelected('palco-pista') ? '#0E7490' : '#0B172A'}
                    />
                    <text
                      x="142"
                      y="238"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="9.5"
                      fontWeight="700"
                    >
                      PALCO
                    </text>
                    <text
                      x="256"
                      y="228"
                      textAnchor="middle"
                      fill={isSelected('palco-pista') ? '#0E7490' : '#0F172A'}
                      fontSize="11.5"
                      fontWeight="700"
                    >
                      F2 · PISTA CENTRAL
                    </text>
                    <text
                      x="256"
                      y="246"
                      textAnchor="middle"
                      fill="#475569"
                      fontSize="9.5"
                    >
                      Arena Aberta · Pista Solidária
                    </text>
                  </g>

                  {/* F4 — Camarote Lokko (~1.000 m²) acompanhando o chanfro diagonal */}
                  <g
                    role="button"
                    tabIndex={0}
                    aria-pressed={isSelected('camarote-lokko')}
                    aria-label="Selecionar setor F4: Camarote Lokko"
                    onClick={() => setSelectedSectorId('camarote-lokko')}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedSectorId('camarote-lokko');
                      }
                    }}
                    className="cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0A4D8C] focus-visible:outline-offset-2"
                  >
                    <polygon
                      points="404,154 514,234 514,264 404,264"
                      fill={isSelected('camarote-lokko') ? '#D97706' : '#FFFFFF'}
                      stroke={isSelected('camarote-lokko') ? '#D97706' : '#CBD5E1'}
                      strokeWidth={isSelected('camarote-lokko') ? 2.2 : 1.2}
                      strokeLinejoin="round"
                    />
                    <text
                      x="454"
                      y="233"
                      textAnchor="middle"
                      fill={isSelected('camarote-lokko') ? '#FFFFFF' : '#0F172A'}
                      fontSize="10.5"
                      fontWeight="700"
                    >
                      F4 · Lokko
                    </text>
                    <text
                      x="454"
                      y="249"
                      textAnchor="middle"
                      fill={isSelected('camarote-lokko') ? '#FEF3C7' : '#64748B'}
                      fontSize="9"
                    >
                      ~1.000 m² · Premium
                    </text>
                  </g>

                  {/* F5 — Camarotes Privativos (~1.000 m²) */}
                  <g
                    role="button"
                    tabIndex={0}
                    aria-pressed={isSelected('camarotes-privativos')}
                    aria-label="Selecionar setor F5: Camarotes Privativos"
                    onClick={() => setSelectedSectorId('camarotes-privativos')}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedSectorId('camarotes-privativos');
                      }
                    }}
                    className="cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0A4D8C] focus-visible:outline-offset-2"
                  >
                    <rect
                      x="404"
                      y="276"
                      width="174"
                      height="58"
                      rx="11"
                      fill={isSelected('camarotes-privativos') ? '#0A4D8C' : '#FFFFFF'}
                      stroke={isSelected('camarotes-privativos') ? '#0A4D8C' : '#CBD5E1'}
                      strokeWidth={isSelected('camarotes-privativos') ? 2.2 : 1.2}
                    />
                    <text
                      x="491"
                      y="301"
                      textAnchor="middle"
                      fill={isSelected('camarotes-privativos') ? '#FFFFFF' : '#0F172A'}
                      fontSize="11"
                      fontWeight="700"
                    >
                      F5 · Privativos
                    </text>
                    <text
                      x="491"
                      y="318"
                      textAnchor="middle"
                      fill={isSelected('camarotes-privativos') ? '#E2E8F0' : '#64748B'}
                      fontSize="9.5"
                    >
                      Lounges até 20 pessoas
                    </text>
                  </g>

                  {/* F6 — Camarote Axé */}
                  <g
                    role="button"
                    tabIndex={0}
                    aria-pressed={isSelected('camarote-axe')}
                    aria-label="Selecionar setor F6: Camarote Axé"
                    onClick={() => setSelectedSectorId('camarote-axe')}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedSectorId('camarote-axe');
                      }
                    }}
                    className="cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0A4D8C] focus-visible:outline-offset-2"
                  >
                    <rect
                      x="64"
                      y="348"
                      width="164"
                      height="60"
                      rx="11"
                      fill={isSelected('camarote-axe') ? '#0E7490' : '#FFFFFF'}
                      stroke={isSelected('camarote-axe') ? '#0E7490' : '#CBD5E1'}
                      strokeWidth={isSelected('camarote-axe') ? 2.2 : 1.2}
                    />
                    <text
                      x="146"
                      y="374"
                      textAnchor="middle"
                      fill={isSelected('camarote-axe') ? '#FFFFFF' : '#0F172A'}
                      fontSize="11"
                      fontWeight="700"
                    >
                      F6 · Camarote Axé
                    </text>
                    <text
                      x="146"
                      y="391"
                      textAnchor="middle"
                      fill={isSelected('camarote-axe') ? '#E0F2FE' : '#64748B'}
                      fontSize="9.5"
                    >
                      Acesso ao Bloco
                    </text>
                  </g>

                  {/* F7 — Área Exclusiva PcD & Saúde */}
                  <g
                    role="button"
                    tabIndex={0}
                    aria-pressed={isSelected('area-pcd-saude')}
                    aria-label="Selecionar setor F7: Área Exclusiva PcD e Saúde"
                    onClick={() => setSelectedSectorId('area-pcd-saude')}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedSectorId('area-pcd-saude');
                      }
                    }}
                    className="cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0A4D8C] focus-visible:outline-offset-2"
                  >
                    <rect
                      x="238"
                      y="348"
                      width="164"
                      height="60"
                      rx="11"
                      fill={isSelected('area-pcd-saude') ? '#059669' : '#FFFFFF'}
                      stroke={isSelected('area-pcd-saude') ? '#059669' : '#CBD5E1'}
                      strokeWidth={isSelected('area-pcd-saude') ? 2.2 : 1.2}
                    />
                    <text
                      x="320"
                      y="374"
                      textAnchor="middle"
                      fill={isSelected('area-pcd-saude') ? '#FFFFFF' : '#0F172A'}
                      fontSize="11"
                      fontWeight="700"
                    >
                      F7 · PcD & Saúde
                    </text>
                    <text
                      x="320"
                      y="391"
                      textAnchor="middle"
                      fill={isSelected('area-pcd-saude') ? '#D1FAE5' : '#64748B'}
                      fontSize="9.5"
                    >
                      Rampa · Libras · Médico
                    </text>
                  </g>

                  {/* F8 — Praça Gastronômica & Acolhimento */}
                  <g
                    role="button"
                    tabIndex={0}
                    aria-pressed={isSelected('praca-acolhimento')}
                    aria-label="Selecionar setor F8: Praça Gastronômica e Acolhimento"
                    onClick={() => setSelectedSectorId('praca-acolhimento')}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedSectorId('praca-acolhimento');
                      }
                    }}
                    className="cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0A4D8C] focus-visible:outline-offset-2"
                  >
                    <rect
                      x="412"
                      y="348"
                      width="166"
                      height="60"
                      rx="11"
                      fill={isSelected('praca-acolhimento') ? '#D97706' : '#FFFFFF'}
                      stroke={isSelected('praca-acolhimento') ? '#D97706' : '#CBD5E1'}
                      strokeWidth={isSelected('praca-acolhimento') ? 2.2 : 1.2}
                    />
                    <text
                      x="495"
                      y="374"
                      textAnchor="middle"
                      fill={isSelected('praca-acolhimento') ? '#FFFFFF' : '#0F172A'}
                      fontSize="11"
                      fontWeight="700"
                    >
                      F8 · Gastronomia
                    </text>
                    <text
                      x="495"
                      y="391"
                      textAnchor="middle"
                      fill={isSelected('praca-acolhimento') ? '#FEF3C7' : '#64748B'}
                      fontSize="9.5"
                    >
                      Apoio · Tenda Não É Não
                    </text>
                  </g>

                  {/* Anotação lateral inferior */}
                  <text
                    x="320"
                    y="446"
                    textAnchor="middle"
                    fill="#94A3B8"
                    fontSize="9.5"
                    fontWeight="600"
                    letterSpacing="0.06em"
                  >
                    RUA LUIZ FELICIANO CARDOSO · PRAIA DO SIQUEIRA
                  </text>
                </svg>
              ) : (
                <svg
                  viewBox="0 0 640 460"
                  role="group"
                  aria-label="Planta interativa do Espaço de Eventos no Modo Feira e Pavilhões sobre o perímetro real do terreno"
                  className="h-auto w-full select-none"
                >
                  <defs>
                    <pattern
                      id="blueprintGridFeira"
                      width="24"
                      height="24"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 24 0 L 0 0 0 24"
                        fill="none"
                        stroke="#E2E8F0"
                        strokeWidth="0.65"
                      />
                    </pattern>
                    <clipPath id="siteClipFeira">
                      <polygon points={SITE_POLYGON_POINTS} />
                    </clipPath>
                  </defs>

                  <text
                    x="165"
                    y="32"
                    textAnchor="middle"
                    fill="#64748B"
                    fontSize="10"
                    fontWeight="600"
                    letterSpacing="0.06em"
                  >
                    PORTARIA VISITANTES · ROD. MÁRCIO CORRÊA (RJ-140)
                  </text>

                  {/* Polígono real do terreno */}
                  <polygon
                    points={SITE_POLYGON_POINTS}
                    fill="#F8FAFC"
                    stroke="#0F172A"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <rect
                    x="46"
                    y="48"
                    width="548"
                    height="376"
                    fill="url(#blueprintGridFeira)"
                    clipPath="url(#siteClipFeira)"
                  />

                  <text
                    x="460"
                    y="156"
                    textAnchor="middle"
                    fill="#94A3B8"
                    fontSize="9.5"
                    fontWeight="600"
                    letterSpacing="0.08em"
                    transform="rotate(35.8 460 156)"
                  >
                    LIMITE DIAGONAL · CARGA E EXPOSITORES
                  </text>

                  {/* N1 — Pavilhões Climatizados (2 x 2.700 m²) adaptados ao perímetro */}
                  <g
                    role="button"
                    tabIndex={0}
                    aria-pressed={isSelected('pavilhoes-climatizados')}
                    aria-label="Selecionar setor N1: Pavilhões Climatizados"
                    onClick={() => setSelectedSectorId('pavilhoes-climatizados')}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedSectorId('pavilhoes-climatizados');
                      }
                    }}
                    className="cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0A4D8C] focus-visible:outline-offset-2"
                  >
                    {/* Pavilhão A (ala esquerda) */}
                    <rect
                      x="64"
                      y="68"
                      width="206"
                      height="236"
                      rx="12"
                      fill={isSelected('pavilhoes-climatizados') ? '#0A4D8C' : '#FFFFFF'}
                      stroke={isSelected('pavilhoes-climatizados') ? '#0A4D8C' : '#CBD5E1'}
                      strokeWidth={isSelected('pavilhoes-climatizados') ? 2.4 : 1.3}
                    />
                    {/* Pavilhão B (ala central-direita acompanhando o chanfro) */}
                    <polygon
                      points="284,68 498,223 498,304 284,304"
                      fill={isSelected('pavilhoes-climatizados') ? '#0A4D8C' : '#FFFFFF'}
                      stroke={isSelected('pavilhoes-climatizados') ? '#0A4D8C' : '#CBD5E1'}
                      strokeWidth={isSelected('pavilhoes-climatizados') ? 2.4 : 1.3}
                      strokeLinejoin="round"
                    />
                    {/* Linhas sutis simulando galerias de estandes */}
                    <line
                      x1="84"
                      y1="126"
                      x2="250"
                      y2="126"
                      stroke={isSelected('pavilhoes-climatizados') ? '#FFFFFF' : '#E2E8F0'}
                      strokeOpacity="0.45"
                      strokeDasharray="4 4"
                    />
                    <line
                      x1="84"
                      y1="248"
                      x2="250"
                      y2="248"
                      stroke={isSelected('pavilhoes-climatizados') ? '#FFFFFF' : '#E2E8F0'}
                      strokeOpacity="0.45"
                      strokeDasharray="4 4"
                    />
                    <line
                      x1="304"
                      y1="248"
                      x2="478"
                      y2="248"
                      stroke={isSelected('pavilhoes-climatizados') ? '#FFFFFF' : '#E2E8F0'}
                      strokeOpacity="0.45"
                      strokeDasharray="4 4"
                    />

                    <text
                      x="167"
                      y="178"
                      textAnchor="middle"
                      fill={isSelected('pavilhoes-climatizados') ? '#FFFFFF' : '#0F172A'}
                      fontSize="11.5"
                      fontWeight="700"
                    >
                      N1 · Pavilhão A
                    </text>
                    <text
                      x="167"
                      y="196"
                      textAnchor="middle"
                      fill={isSelected('pavilhoes-climatizados') ? '#DBEAFE' : '#64748B'}
                      fontSize="9.5"
                    >
                      2.700 m² · Varejo e Moda
                    </text>

                    <text
                      x="380"
                      y="210"
                      textAnchor="middle"
                      fill={isSelected('pavilhoes-climatizados') ? '#FFFFFF' : '#0F172A'}
                      fontSize="11.5"
                      fontWeight="700"
                    >
                      N1 · Pavilhão B
                    </text>
                    <text
                      x="380"
                      y="228"
                      textAnchor="middle"
                      fill={isSelected('pavilhoes-climatizados') ? '#DBEAFE' : '#64748B'}
                      fontSize="9.5"
                    >
                      2.700 m² · Serviços e Negócios
                    </text>

                    <text
                      x="280"
                      y="286"
                      textAnchor="middle"
                      fill={isSelected('pavilhoes-climatizados') ? '#FFFFFF' : '#0A4D8C'}
                      fontSize="10"
                      fontWeight="600"
                    >
                      234 estandes climatizados (5.400 m² totais)
                    </text>
                  </g>

                  {/* N2 — Praça Gastronômica & Palco MPB */}
                  <g
                    role="button"
                    tabIndex={0}
                    aria-pressed={isSelected('gastronomia-mpb')}
                    aria-label="Selecionar setor N2: Praça Gastronômica e Palco MPB"
                    onClick={() => setSelectedSectorId('gastronomia-mpb')}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedSectorId('gastronomia-mpb');
                      }
                    }}
                    className="cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0A4D8C] focus-visible:outline-offset-2"
                  >
                    <rect
                      x="64"
                      y="320"
                      width="174"
                      height="88"
                      rx="12"
                      fill={isSelected('gastronomia-mpb') ? '#D97706' : '#FFFFFF'}
                      stroke={isSelected('gastronomia-mpb') ? '#D97706' : '#CBD5E1'}
                      strokeWidth={isSelected('gastronomia-mpb') ? 2.4 : 1.3}
                    />
                    <text
                      x="151"
                      y="358"
                      textAnchor="middle"
                      fill={isSelected('gastronomia-mpb') ? '#FFFFFF' : '#0F172A'}
                      fontSize="11"
                      fontWeight="700"
                    >
                      N2 · Gastronomia & MPB
                    </text>
                    <text
                      x="151"
                      y="376"
                      textAnchor="middle"
                      fill={isSelected('gastronomia-mpb') ? '#FEF3C7' : '#64748B'}
                      fontSize="9.5"
                    >
                      Sabores e palco ao vivo
                    </text>
                  </g>

                  {/* N3 — Área Kids & Mostra Externa */}
                  <g
                    role="button"
                    tabIndex={0}
                    aria-pressed={isSelected('area-kids-mostra')}
                    aria-label="Selecionar setor N3: Área Kids e Mostra Externa"
                    onClick={() => setSelectedSectorId('area-kids-mostra')}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedSectorId('area-kids-mostra');
                      }
                    }}
                    className="cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0A4D8C] focus-visible:outline-offset-2"
                  >
                    <rect
                      x="250"
                      y="320"
                      width="162"
                      height="88"
                      rx="12"
                      fill={isSelected('area-kids-mostra') ? '#0E7490' : '#FFFFFF'}
                      stroke={isSelected('area-kids-mostra') ? '#0E7490' : '#CBD5E1'}
                      strokeWidth={isSelected('area-kids-mostra') ? 2.4 : 1.3}
                    />
                    <text
                      x="331"
                      y="358"
                      textAnchor="middle"
                      fill={isSelected('area-kids-mostra') ? '#FFFFFF' : '#0F172A'}
                      fontSize="11"
                      fontWeight="700"
                    >
                      N3 · Kids & Mostra
                    </text>
                    <text
                      x="331"
                      y="376"
                      textAnchor="middle"
                      fill={isSelected('area-kids-mostra') ? '#E0F2FE' : '#64748B'}
                      fontSize="9.5"
                    >
                      Lazer familiar e pátio
                    </text>
                  </g>

                  {/* N4 — Espaço Emprego Já & Serviços */}
                  <g
                    role="button"
                    tabIndex={0}
                    aria-pressed={isSelected('emprego-ja')}
                    aria-label="Selecionar setor N4: Espaço Emprego Já e Serviços"
                    onClick={() => setSelectedSectorId('emprego-ja')}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedSectorId('emprego-ja');
                      }
                    }}
                    className="cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0A4D8C] focus-visible:outline-offset-2"
                  >
                    <rect
                      x="424"
                      y="320"
                      width="154"
                      height="88"
                      rx="12"
                      fill={isSelected('emprego-ja') ? '#059669' : '#FFFFFF'}
                      stroke={isSelected('emprego-ja') ? '#059669' : '#CBD5E1'}
                      strokeWidth={isSelected('emprego-ja') ? 2.4 : 1.3}
                    />
                    <text
                      x="501"
                      y="358"
                      textAnchor="middle"
                      fill={isSelected('emprego-ja') ? '#FFFFFF' : '#0F172A'}
                      fontSize="11"
                      fontWeight="700"
                    >
                      N4 · Emprego Já
                    </text>
                    <text
                      x="501"
                      y="376"
                      textAnchor="middle"
                      fill={isSelected('emprego-ja') ? '#D1FAE5' : '#64748B'}
                      fontSize="9.5"
                    >
                      Serviços ao cidadão
                    </text>
                  </g>

                  <text
                    x="320"
                    y="446"
                    textAnchor="middle"
                    fill="#94A3B8"
                    fontSize="9.5"
                    fontWeight="600"
                    letterSpacing="0.06em"
                  >
                    RUA LUIZ FELICIANO CARDOSO · PRAIA DO SIQUEIRA
                  </text>
                </svg>
              )}
            </div>

            <p className="mt-4 text-xs text-[#475569]">
              Planta esquemática desenhada sobre o contorno poligonal do terreno. A disposição interna pode ser ajustada conforme o projeto de cada evento.
            </p>
          </div>

          {/* Coluna Direita: Painel Lateral Explicativo (todos os 12 setores no DOM) + Lista de Setores */}
          <div className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 lg:col-span-5">
            <div>
              {VENUE_SECTORS.map((sector) => (
                <article
                  key={sector.id}
                  hidden={sector.id !== activeSector.id}
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#475569]">
                    <span className="font-display font-bold text-[#0A4D8C] tabular-nums">
                      {`Setor ${sector.code}`}
                    </span>
                    <span>{sector.category}</span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0F172A]">
                    {sector.name}
                  </h3>

                  <p className="mt-1.5 text-sm font-semibold text-[#0E7490] tabular-nums">
                    {sector.areaOrCapacity}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[#475569]">
                    {sector.description}
                  </p>

                  <div className="mt-6 border-t border-slate-100 pt-5">
                    <p className="text-xs font-semibold text-[#0F172A]">
                      Destaques e comodidades do setor
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {sector.amenities.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 text-sm text-[#475569]"
                        >
                          <Check
                            className="h-4 w-4 shrink-0 text-[#059669]"
                            strokeWidth={1.8}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>

            {/* Navegação rápida por todos os setores do modo ativo */}
            <div className="mt-8 border-t border-slate-200/80 pt-5">
              <p className="text-xs font-medium text-[#475569]">
                Selecionar outro setor ({sectors.length} áreas):
              </p>
              <div className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {sectors.map((sector) => {
                  const selected = sector.id === activeSector.id;
                  return (
                    <button
                      key={sector.id}
                      type="button"
                      onClick={() => setSelectedSectorId(sector.id)}
                      aria-pressed={selected}
                      className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D8C] ${
                        selected
                          ? 'border-[#0A4D8C] bg-[#0A4D8C]/5 text-[#0A4D8C]'
                          : 'border-slate-200/80 bg-white text-[#475569] hover:border-slate-300 hover:text-[#0F172A]'
                      }`}
                    >
                      <span className="font-display font-bold tabular-nums">
                        {sector.code}
                      </span>
                      <span className="truncate">{sector.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
