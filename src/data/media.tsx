import React, { useState } from 'react';

/**
 * Caminho da logomarca oficial localizada na pasta /public.
 */
export const BRAND_LOGO_SRC = '/icone.png';

interface BrandLogoProps {
  className?: string;
  fallbackLabel?: string;
  fallbackClassName?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = 'h-9 w-auto',
  fallbackLabel = 'Espaço de Eventos de Cabo Frio',
  fallbackClassName = 'font-display text-base font-bold tracking-tight text-[#0F172A]',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <span className={fallbackClassName}>{fallbackLabel}</span>;
  }

  return (
    <img
      src={BRAND_LOGO_SRC}
      alt={fallbackLabel}
      width={800}
      height={267}
      decoding="async"
      onError={() => setFailed(true)}
      className={`shrink-0 object-contain ${className}`}
    />
  );
};

export interface MediaAsset {
  id: string;
  webpSrc: string;
  jpgSrc: string;
  width: number;
  height: number;
  alt: string;
  fallbackTitle: string;
}

export const CABO_FRIO_MEDIA = {
  heroPraiaDoForte: {
    id: 'heroPraiaDoForte',
    webpSrc: '/images/hero-cabo-frio.webp',
    jpgSrc: '/images/hero-cabo-frio.jpg',
    width: 1376,
    height: 768,
    alt: 'Vista panorâmica da Praia do Forte e Forte São Mateus em Cabo Frio, com mar azul-turquesa e areias brancas ao entardecer',
    fallbackTitle: 'Praia do Forte · Cabo Frio',
  },
  forteSaoMateus: {
    id: 'forteSaoMateus',
    webpSrc: '/images/forte-sao-mateus.webp',
    jpgSrc: '/images/forte-sao-mateus.jpg',
    width: 1200,
    height: 896,
    alt: 'Forte São Mateus sobre o costão rochoso e a orla de areia branca da Praia do Forte em Cabo Frio',
    fallbackTitle: 'Forte São Mateus',
  },
  canalItajuru: {
    id: 'canalItajuru',
    webpSrc: '/images/canal-itajuru.webp',
    jpgSrc: '/images/canal-itajuru.jpg',
    width: 1200,
    height: 896,
    alt: 'Águas cristalinas do Canal do Itajuru com embarcações ligando o centro ao litoral de Cabo Frio',
    fallbackTitle: 'Canal do Itajuru',
  },
  bairroPassagem: {
    id: 'bairroPassagem',
    webpSrc: '/images/bairro-passagem.webp',
    jpgSrc: '/images/bairro-passagem.jpg',
    width: 1200,
    height: 896,
    alt: 'Casario colonial, ruas de pedra e igreja histórica no Bairro da Passagem em Cabo Frio',
    fallbackTitle: 'Bairro da Passagem',
  },
  lagoaPerosiqueira: {
    id: 'lagoaPerosiqueira',
    webpSrc: '/images/lagoa-araruama-sunset.webp',
    jpgSrc: '/images/lagoa-araruama-sunset.jpg',
    width: 1200,
    height: 896,
    alt: 'Entardecer dourado e águas calmas às margens da Lagoa de Araruama em Cabo Frio',
    fallbackTitle: 'Dunas e Lagoa de Araruama',
  },
} as const satisfies Record<string, MediaAsset>;

export type CaboFrioMediaKey = keyof typeof CABO_FRIO_MEDIA;

interface SafeImageProps {
  media: MediaAsset;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

/**
 * Componente de imagem otimizado para Core Web Vitals (LCP) e SSR:
 * - Serve ativos locais otimizados em WebP com fallback JPEG via <picture>;
 * - Renderiza visível desde o primeiro byte (sem opacity-0 bloqueando LCP ou crawlers);
 * - Mantém fallback vetorial minimalista caso o carregamento falhe.
 */
export const SafeImage: React.FC<SafeImageProps> = ({
  media,
  className = '',
  imgClassName = '',
  priority = false,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={media.alt}
        className={`relative overflow-hidden bg-gradient-to-br from-[#0A4D8C] via-[#0E7490] to-[#0B172A] ${className}`}
      >
        <svg
          className="absolute inset-0 h-full w-full opacity-25"
          viewBox="0 0 800 500"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M0 340 C 160 280, 320 400, 480 340 C 620 290, 720 350, 800 320 L 800 500 L 0 500 Z"
            fill="white"
            fillOpacity="0.18"
          />
          <path
            d="M0 390 C 200 340, 380 430, 580 370 C 690 340, 760 370, 800 360"
            stroke="white"
            strokeWidth="1.5"
            strokeOpacity="0.45"
          />
          <circle cx="650" cy="120" r="46" stroke="#FDE68A" strokeWidth="1.5" strokeOpacity="0.55" />
        </svg>
        <div className="absolute inset-x-6 bottom-6 text-white/90">
          <p className="font-display text-sm font-semibold tracking-tight">{media.fallbackTitle}</p>
          <p className="mt-0.5 text-xs text-white/70">Cabo Frio · Região dos Lagos</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#E8EFF5] ${className}`}>
      <picture>
        <source srcSet={media.webpSrc} type="image/webp" />
        <img
          src={media.jpgSrc}
          alt={media.alt}
          width={media.width}
          height={media.height}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : 'auto'}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover opacity-100 ${imgClassName}`}
        />
      </picture>
    </div>
  );
};
