import {
  AEO_FAQ_ITEMS,
  CONTENT_LAST_UPDATED,
  VENUE_ADDRESS,
  VENUE_SECTORS,
} from './venueContent';

const OFFICIAL_CITATIONS = [
  'https://noticias.cabofrio.rj.gov.br/prefeitura-de-cabo-frio-avalia-positivamente-a-feira-forte/',
  'https://cabofrio.rj.gov.br/prefeitura-de-cabo-frio-monta-esquema-especial-de-transito-e-fiscalizacao-para-o-cabofolia-2024/',
  'https://g1.globo.com/rj/regiao-dos-lagos/noticia/2025/01/16/cabofolia-agita-cabo-frio-com-shows-nacionais-e-trio-eletrico-veja-a-programacao-completa.ghtml',
  'https://g1.globo.com/rj/regiao-dos-lagos/noticia/2025/11/21/feira-forte-comeca-em-cabo-frio-com-todos-os-estandes-vendidos.ghtml',
  'https://odia.ig.com.br/cabo-frio/2025/10/7140970-festival-de-verao-de-cabo-frio-confirma-gusttavo-lima-ana-castela-luan-santana-e-mais-estrelas-em-janeiro-de-2026.html',
  'https://www.folhadoslagos.com/geral/2025/11/18/em-cabo-frio-feira-forte-comeca-nesta-quinta-20-com-100-dos-estandes-vendidos.html',
  'https://repositorio.unip.br/wp-content/uploads/tainacan-items/79654/103267/PDF-livrro-Cidades-Musicais-2018.pdf',
];

const FESTIVAL_OFFER = {
  '@type': 'Offer',
  name: 'Pista Solidária Gratuita (1 kg de alimento não perecível, sujeita à lotação máxima)',
  price: '0',
  priceCurrency: 'BRL',
  availability: 'https://schema.org/LimitedAvailability',
  url: 'https://www.ingresse.com/festival-de-verao-cabo-frio/',
};

export function buildEntityGraph(siteUrl?: string) {
  const base = siteUrl ? siteUrl.replace(/\/+$/, '') : '';
  const abs = (path: string) => (base ? `${base}${path}` : path);

  const pageUrl = abs('/');
  const ogImageUrl = abs('/og-image.jpg');
  const heroImageUrl = abs('/images/hero-cabo-frio.jpg');
  const logoUrl = abs('/icone.png');

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${pageUrl}#website`,
        name: 'Espaço de Eventos de Cabo Frio',
        alternateName: 'Guia Oficial do Espaço de Eventos de Cabo Frio',
        url: pageUrl,
        inLanguage: 'pt-BR',
        description:
          'Portal editorial e guia prático do Espaço de Eventos de Cabo Frio (RJ): Festival de Verão 2027, Cabofolia, Feira + Forte, planta dos setores, rotas e acessibilidade.',
      },
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Espaço de Eventos de Cabo Frio – Programação, Mapa e Guia',
        description:
          'Guia editorial e prático do Espaço de Eventos de Cabo Frio (RJ): história 2006–2027, Festival de Verão 2027, Feira + Forte, planta interativa, rotas e acessibilidade.',
        inLanguage: 'pt-BR',
        datePublished: '2026-12-04',
        dateModified: CONTENT_LAST_UPDATED,
        isPartOf: { '@id': `${pageUrl}#website` },
        about: { '@id': `${pageUrl}#venue` },
        mainEntity: { '@id': `${pageUrl}#venue` },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: ogImageUrl,
          width: 1200,
          height: 630,
        },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['h1', "[data-speakable='true']"],
        },
        citation: OFFICIAL_CITATIONS,
      },
      {
        '@type': ['EventVenue', 'CivicStructure'],
        '@id': `${pageUrl}#venue`,
        name: 'Espaço de Eventos de Cabo Frio',
        alternateName: [
          'Espaço de Eventos Cabo Frio',
          'Arena de Eventos de Cabo Frio',
        ],
        description:
          'Arena aberta plana e modular de 20 mil a 50 mil m² em Cabo Frio (RJ), casa oficial do Cabofolia, Festival de Verão, Feira + Forte e Cabo Frio Moto Rock desde 2006.',
        url: pageUrl,
        image: heroImageUrl,
        logo: logoUrl,
        hasMap: VENUE_ADDRESS.googleMapsUrl,
        publicAccess: true,
        maximumAttendeeCapacity: 35000,
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Rodovia Márcio Corrêa, nº 980',
          addressLocality: 'Cabo Frio',
          addressRegion: 'RJ',
          postalCode: '28911-050',
          addressCountry: 'BR',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: -22.8789,
          longitude: -42.0378,
        },
        areaServed: {
          '@type': 'AdministrativeArea',
          name: 'Região dos Lagos, Rio de Janeiro',
        },
        containedInPlace: {
          '@type': 'City',
          name: 'Cabo Frio',
          sameAs: [
            'https://pt.wikipedia.org/wiki/Cabo_Frio',
            'https://www.wikidata.org/wiki/Q657434',
          ],
        },
        amenityFeature: [
          {
            '@type': 'LocationFeatureSpecification',
            name: 'Arena plana e modular (20 mil a 50 mil m²)',
            value: true,
          },
          {
            '@type': 'LocationFeatureSpecification',
            name: 'Área Exclusiva PcD com Rampa e Intérprete de Libras (Lei nº 4.574/2026)',
            value: true,
          },
          {
            '@type': 'LocationFeatureSpecification',
            name: 'Projeto Cabo Frio Mais Seguro para as Mulheres (Protocolo Não É Não — Lei nº 14.786/2023)',
            value: true,
          },
          {
            '@type': 'LocationFeatureSpecification',
            name: 'Posto Médico com Paramédicos e Ambulância de Prontidão',
            value: true,
          },
          {
            '@type': 'LocationFeatureSpecification',
            name: 'Bolsões Oficiais para Aplicativos (Ruas Los Angeles e Luís Lindenberg)',
            value: true,
          },
          {
            '@type': 'LocationFeatureSpecification',
            name: 'Área Exclusiva de Táxis Credenciados após 00h00 (Rua Ponta Grossa)',
            value: true,
          },
        ],
        keywords:
          'Espaço de Eventos de Cabo Frio, Festival de Verão Cabo Frio 2027, Cabofolia, Feira + Forte, Cabo Frio Moto Rock, Região dos Lagos, Rodovia Márcio Corrêa 980',
        subjectOf: OFFICIAL_CITATIONS.map((url) => ({
          '@type': 'WebPage',
          url,
        })),
      },
      {
        '@type': 'Festival',
        '@id': `${pageUrl}#festival-verao-2027`,
        name: 'Festival de Verão de Cabo Frio 2027',
        description:
          'Edição 2027 do Festival de Verão de Cabo Frio (15 a 17 de janeiro) com Alok, Gusttavo Lima e Jorge & Mateus, oferecendo Pista Solidária Gratuita mediante doação de 1 kg de alimento não perecível e camarotes pagos.',
        startDate: '2027-01-15',
        endDate: '2027-01-17',
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        isAccessibleForFree: true,
        image: ogImageUrl,
        location: { '@id': `${pageUrl}#venue` },
        organizer: {
          '@type': 'Organization',
          name: 'Festival de Verão de Cabo Frio / Produção Oficial',
          url: 'https://www.ingresse.com/festival-de-verao-cabo-frio/',
        },
        performer: [
          { '@type': 'Person', name: 'Alok' },
          { '@type': 'Person', name: 'Gusttavo Lima' },
          { '@type': 'MusicGroup', name: 'Jorge & Mateus' },
        ],
        subEvent: [
          {
            '@type': 'MusicEvent',
            name: 'Festival de Verão de Cabo Frio 2027 — Noite 1: Alok',
            startDate: '2027-01-15',
            endDate: '2027-01-15',
            eventStatus: 'https://schema.org/EventScheduled',
            eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
            image: ogImageUrl,
            location: { '@id': `${pageUrl}#venue` },
            performer: { '@type': 'Person', name: 'Alok' },
            offers: FESTIVAL_OFFER,
          },
          {
            '@type': 'MusicEvent',
            name: 'Festival de Verão de Cabo Frio 2027 — Noite 2: Gusttavo Lima',
            startDate: '2027-01-16',
            endDate: '2027-01-16',
            eventStatus: 'https://schema.org/EventScheduled',
            eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
            image: ogImageUrl,
            location: { '@id': `${pageUrl}#venue` },
            performer: { '@type': 'Person', name: 'Gusttavo Lima' },
            offers: FESTIVAL_OFFER,
          },
          {
            '@type': 'MusicEvent',
            name: 'Festival de Verão de Cabo Frio 2027 — Noite 3: Jorge & Mateus',
            startDate: '2027-01-17',
            endDate: '2027-01-17',
            eventStatus: 'https://schema.org/EventScheduled',
            eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
            image: ogImageUrl,
            location: { '@id': `${pageUrl}#venue` },
            performer: { '@type': 'MusicGroup', name: 'Jorge & Mateus' },
            offers: FESTIVAL_OFFER,
          },
        ],
        offers: FESTIVAL_OFFER,
      },
      {
        '@type': 'EventSeries',
        '@id': `${pageUrl}#cabofolia`,
        name: 'Cabofolia',
        description:
          'Maior micareta do interior fluminense, há mais de 20 anos abrindo o verão de Cabo Frio com circuito de trios elétricos, roda-gigante e recorde de mais de 35 mil foliões em 2024.',
        location: { '@id': `${pageUrl}#venue` },
      },
      {
        '@type': 'EventSeries',
        '@id': `${pageUrl}#feira-mais-forte`,
        name: 'Feira + Forte Cabo Frio',
        description:
          'Maior encontro de negócios e varejo da Região dos Lagos com 234 estandes em dois pavilhões climatizados de 2.700 m², ingresso popular de R$ 2 e mais de R$ 10 milhões movimentados em novembro de 2025.',
        location: { '@id': `${pageUrl}#venue` },
      },
      {
        '@type': 'EventSeries',
        '@id': `${pageUrl}#cabo-frio-moto-rock`,
        name: 'Cabo Frio Moto Rock',
        description:
          'Encontro nacional anual de motociclistas no Espaço de Eventos de Cabo Frio com mais de 16 shows de rock ao vivo, exposições temáticas e motoclubes de todo o Brasil.',
        location: { '@id': `${pageUrl}#venue` },
      },
      {
        '@type': 'HowTo',
        '@id': `${pageUrl}#como-chegar-howto`,
        name: 'Como chegar ao Espaço de Eventos de Cabo Frio',
        description:
          'Rotas recomendadas de carro, aplicativo, táxi credenciado e transporte público até a Rodovia Márcio Corrêa, nº 980, Guarani, Cabo Frio (RJ).',
        step: [
          {
            '@type': 'HowToStep',
            position: 1,
            name: 'Definir o endereço no GPS',
            text: 'Informe Rodovia Márcio Corrêa, nº 980 – Guarani, Cabo Frio – RJ (CEP 28911-050), logo atrás do Assaí Atacadista, com acesso auxiliar pela Rua Luiz Feliciano Cardoso.',
          },
          {
            '@type': 'HowToStep',
            position: 2,
            name: 'Chegada por aplicativos (Uber e 99)',
            text: 'Utilize os bolsões oficiais de embarque e desembarque nas Ruas Los Angeles e Luís Lindenberg, acompanhados por agentes de trânsito.',
          },
          {
            '@type': 'HowToStep',
            position: 3,
            name: 'Saída por táxis credenciados',
            text: 'A partir das 00h00, utilize a área exclusiva para táxis credenciados localizada na Rua Ponta Grossa.',
          },
          {
            '@type': 'HowToStep',
            position: 4,
            name: 'Transporte público diurno',
            text: 'Durante o dia até 18h (seg–sex e dom), utilize a Linha 304 (Salineira) ou as linhas regionais B101, B130, B145, B147, B151, B445 e B460 na Av. América Central / RJ-140 (4 minutos a pé junto ao Assaí).',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: AEO_FAQ_ITEMS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.directAnswer,
          },
        })),
      },
      {
        '@type': 'ItemList',
        '@id': `${pageUrl}#setores-arena`,
        name: 'Setores da planta do Espaço de Eventos de Cabo Frio',
        numberOfItems: VENUE_SECTORS.length,
        itemListElement: VENUE_SECTORS.map((sector, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'Place',
            name: `${sector.code} · ${sector.name}`,
            description: `${sector.areaOrCapacity} (${sector.category}): ${sector.description}`,
          },
        })),
      },
    ],
  };
}
