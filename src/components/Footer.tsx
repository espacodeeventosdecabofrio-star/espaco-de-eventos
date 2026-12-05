import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  CONTENT_LAST_UPDATED_LABEL,
  FOOTER_COLUMNS,
  NAV_ITEMS,
  VENUE_ADDRESS,
} from '../data/venueContent';
import { BrandLogo } from '../data/media';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-800 bg-[#0B172A] text-slate-300">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        {/* Resumo institucional enxuto */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-12 md:flex-row md:items-end">
          <div className="max-w-xl">
            <a
              href="#inicio"
              aria-label="Espaço de Eventos de Cabo Frio — Voltar ao topo"
              className="inline-flex items-center rounded-xl bg-white px-4 py-2.5 transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B172A]"
            >
              <BrandLogo className="h-10 w-auto" />
            </a>
            <p className="mt-3 text-sm leading-relaxed tracking-[0.01em] text-slate-300">
              Portal editorial e guia prático dedicado ao principal complexo aberto de festivais, feiras e cultura da Região dos Lagos — celebrando duas décadas de encontros positivos em Cabo Frio (RJ).
            </p>
          </div>

          <p className="text-xs leading-relaxed text-slate-400 md:text-right">
            {VENUE_ADDRESS.street}
            <br />
            {VENUE_ADDRESS.neighborhood}
          </p>
        </div>

        {/* 3 colunas enxutas de fontes oficiais, imprensa e bilheterias */}
        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3">
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.heading}>
              <h3 className="font-display text-sm font-semibold tracking-wide text-white">
                {column.heading}
              </h3>

              <ul className="mt-4 space-y-3.5">
                {column.links.map((link) => (
                  <li key={link.url}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
                    >
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-200 transition-colors group-hover:text-white">
                        <span>{link.label}</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                      </span>
                      <span className="mt-0.5 text-xs text-slate-400">
                        {link.source}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Linha final minimalista */}
        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <p>
              Guia informativo independente baseado em fontes oficiais e imprensa regional · Cabo Frio, RJ.
            </p>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span>Atualizado em {CONTENT_LAST_UPDATED_LABEL}</span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <a href="/llms.txt" className="underline decoration-slate-600 underline-offset-4 transition-colors hover:text-white">
              llms.txt
            </a>
            <a href="/entity-graph.json" className="underline decoration-slate-600 underline-offset-4 transition-colors hover:text-white">
              Grafo JSON-LD
            </a>
          </div>

          <nav aria-label="Links rápidos do rodapé" className="flex flex-wrap items-center gap-5">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-white whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
};
