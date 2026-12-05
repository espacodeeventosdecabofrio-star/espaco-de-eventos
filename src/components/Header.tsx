import React, { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/venueContent';
import { BrandLogo } from '../data/media';

const SECTION_IDS = [
  'inicio',
  'historia',
  'eventos',
  'espaco',
  'como-chegar',
  'duvidas',
];

export const Header: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState<string>('');
  const menuTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeDrawerRef = useRef<HTMLButtonElement | null>(null);
  const wasMobileOpenRef = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id;
          setActiveHref(id === 'inicio' ? '' : `#${id}`);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      wasMobileOpenRef.current = true;
      closeDrawerRef.current?.focus();
    } else {
      document.body.style.overflow = '';
      if (wasMobileOpenRef.current) {
        wasMobileOpenRef.current = false;
        menuTriggerRef.current?.focus();
      }
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full border-b transition-colors duration-200 backdrop-blur-md ${
          scrolled
            ? 'border-slate-200/80 bg-white/90'
            : 'border-slate-200/50 bg-white/85'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
          {/* Zona 1: Logomarca oficial horizontal (/public/icone.png) */}
          <a
            href="#inicio"
            aria-label="Espaço de Eventos de Cabo Frio — Início"
            className="inline-flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D8C] focus-visible:ring-offset-4 rounded-sm"
          >
            <BrandLogo className="h-9 w-auto sm:h-10" />
          </a>

          {/* Zona 2: Links de ancoragem suave em uma linha com scroll-spy */}
          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-6 lg:gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative py-1 text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-left after:bg-[#0A4D8C] after:transition-transform after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D8C] focus-visible:ring-offset-4 rounded-sm ${
                    isActive
                      ? 'text-[#0A4D8C] after:scale-x-100'
                      : 'text-[#475569] hover:text-[#0F172A] after:scale-x-0 hover:after:scale-x-100'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zona 3: Ação principal discreta + gatilho mobile */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#eventos"
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#0A4D8C] px-4 py-2 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#083C6E] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D8C] focus-visible:ring-offset-2"
            >
              Programação
            </a>

            <button
              ref={menuTriggerRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Abrir menu de navegação"
              aria-expanded={mobileOpen}
              aria-controls="menu-mobile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-[#0F172A] transition-colors hover:bg-slate-50 md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D8C]"
            >
              <Menu className="h-5 w-5" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>

      {/* Drawer responsivo para mobile */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
          id="menu-mobile"
        >
          <div
            className="fixed inset-0 bg-[#0B172A]/40 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col bg-white px-6 py-5 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200/80 pb-4">
              <BrandLogo className="h-9 w-auto" />
              <button
                ref={closeDrawerRef}
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Fechar menu de navegação"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-[#0F172A] transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D8C]"
              >
                <X className="h-5 w-5" strokeWidth={1.6} />
              </button>
            </div>

            <nav aria-label="Navegação mobile" className="mt-6 flex flex-col divide-y divide-slate-100">
              {NAV_ITEMS.map((item) => {
                const isActive = activeHref === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`py-4 font-display text-lg font-semibold transition-colors ${
                      isActive ? 'text-[#0A4D8C]' : 'text-[#0F172A] hover:text-[#0A4D8C]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            <div className="mt-auto border-t border-slate-200/80 pt-5">
              <a
                href="#eventos"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center rounded-full bg-[#0A4D8C] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#083C6E]"
              >
                Ver Eventos & Participar
              </a>
              <p className="mt-3 text-center text-xs text-[#475569]">
                Rodovia Márcio Corrêa, 980 · Cabo Frio, RJ
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
