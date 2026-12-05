export interface NavItem {
  label: string;
  href: string;
}

export interface HeroMetric {
  value: string;
  label: string;
  detail: string;
}

export interface TimelineMilestone {
  id: string;
  yearLabel: string;
  title: string;
  category: string;
  summary: string;
  highlight: string;
  metricLabel: string;
  metricValue: string;
}

export interface ImpactPillar {
  id: string;
  index: string;
  title: string;
  metric: string;
  description: string;
  highlightNote: string;
  featured?: boolean;
}

export type EventCategory = 'todos' | 'festivais' | 'negocios' | 'cultura';

export interface ShowcaseEvent {
  id: string;
  name: string;
  category: Exclude<EventCategory, 'todos'>;
  categoryLabel: string;
  period: string;
  scale: string;
  summary: string;
  highlights: string[];
}

export interface SeasonLineupDay {
  day: string;
  date: string;
  artist: string;
  note: string;
}

export interface TicketChannel {
  id: string;
  name: string;
  role: string;
  description: string;
  url: string;
  ctaLabel: string;
}

export type VenueMapMode = 'festival' | 'feira';

export interface VenueSector {
  id: string;
  mode: VenueMapMode;
  code: string;
  name: string;
  areaOrCapacity: string;
  category: string;
  description: string;
  amenities: string[];
  accentColor: string;
}

export type MobilityLayer = 'todos' | 'apps' | 'taxis' | 'fluxo';

export interface MobilityDetail {
  layer: Exclude<MobilityLayer, 'todos'>;
  title: string;
  street: string;
  schedule: string;
  description: string;
  color: string;
}

export interface DistancePoint {
  place: string;
  distance: string;
  context: string;
}

export interface PracticalTip {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  summary: string;
  details: string[];
  accent: 'atlantic' | 'lagoon' | 'inclusion' | 'solar';
}

export interface EmergencyContact {
  number: string;
  label: string;
  tel: string;
}

export interface FooterColumn {
  heading: string;
  links: {
    label: string;
    source: string;
    url: string;
  }[];
}

export type FaqCategory = 'todas' | 'ingressos' | 'mobilidade' | 'estrutura';

export interface AeoFaqItem {
  id: string;
  category: Exclude<FaqCategory, 'todas'>;
  categoryLabel: string;
  question: string;
  directAnswer: string;
  sourceLabel: string;
  sourceUrl: string;
}

export interface CitationFact {
  label: string;
  value: string;
  context: string;
}

export interface EventComparisonRow {
  event: string;
  period: string;
  scale: string;
  access: string;
  officialChannel: string;
}

export const CONTENT_LAST_UPDATED = '2026-12-05';
export const CONTENT_LAST_UPDATED_LABEL = 'Dezembro de 2026';

export const NAV_ITEMS: NavItem[] = [
  { label: 'História', href: '#historia' },
  { label: 'Eventos', href: '#eventos' },
  { label: 'O Espaço', href: '#espaco' },
  { label: 'Como Chegar', href: '#como-chegar' },
  { label: 'Dúvidas', href: '#duvidas' },
];

export const HERO_CONTENT = {
  eyebrow: 'Cabo Frio · Região dos Lagos · RJ',
  headline: 'Espaço de Eventos de Cabo Frio: música, negócios e grandes encontros.',
  subtitle:
    'Arena aberta e modular de 20 mil a 50 mil m² na Rodovia Márcio Corrêa (Guarani, Cabo Frio – RJ), palco oficial do Festival de Verão, do Cabofolia e da Feira + Forte desde 2006.',
  primaryCta: {
    label: 'Ver Eventos & Participar',
    href: '#eventos',
  },
  secondaryCta: {
    label: 'Como Chegar',
    href: '#como-chegar',
  },
  metrics: [
    {
      value: '20 mil a 50 mil m²',
      label: 'Arena plana e modular',
      detail: 'Configuração adaptável para trios, palcos ou pavilhões',
    },
    {
      value: '~100 mil pessoas',
      label: 'Em 3 noites no Verão 2026',
      detail: 'Público histórico na temporada de janeiro',
    },
    {
      value: '+R$ 10 milhões',
      label: 'Na Feira + Forte 2025',
      detail: 'Impacto direto no comércio e nos serviços locais',
    },
    {
      value: '92% hotelaria',
      label: 'Impulso no turismo local',
      detail: 'Taxa de ocupação durante os grandes festivais',
    },
  ] as HeroMetric[],
};

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    id: '2006',
    yearLabel: '2006',
    title: 'O Nascimento de Um Polo',
    category: 'Marco inaugural',
    summary:
      'O tradicional Cabofolia adota o Espaço de Eventos na entrada de Cabo Frio — atrás da antiga Sendas, ao lado da Morada do Samba — consolidando a casa oficial dos megashows da Região dos Lagos.',
    highlight: 'Início da vocação definitiva da arena para grandes produções a céu aberto.',
    metricLabel: 'Legado construído',
    metricValue: '20+ anos de história',
  },
  {
    id: '2013-2015',
    yearLabel: '2013–15',
    title: 'Escala Monumental',
    category: 'Expansão estrutural',
    summary:
      'A arena passa a receber montagens de 40 mil a 50 mil m², circuitos completos de trios elétricos em looping, dois palcos simultâneos e grandes edições da tradicional Feira Forte.',
    highlight: 'Capacidade técnica comparável às maiores arenas abertas do país.',
    metricLabel: 'Área de montagem',
    metricValue: 'Até 50 mil m²',
  },
  {
    id: '2022-2024',
    yearLabel: '2022–24',
    title: 'Recordes e Diversidade',
    category: 'Retomada e pluralidade',
    summary:
      'O complexo sedia o Cabo Frio Moto Rock, festivais gastronômicos e culturais, grandes shows nacionais — como Zé Ramalho, Menos É Mais e Jorge & Mateus — e alcança o recorde de mais de 35 mil foliões no Cabofolia 2024.',
    highlight: 'Calendário múltiplo conectando música, cultura sobre duas rodas e famílias.',
    metricLabel: 'Público no Cabofolia 2024',
    metricValue: '+35 mil foliões',
  },
  {
    id: 'jan-2025',
    yearLabel: 'Jan 2025',
    title: '40 Anos do Axé e Impacto Social',
    category: 'Sustentabilidade e trabalho',
    summary:
      'Edição comemorativa celebrando os 40 anos da Axé Music com mais de 1.200 empregos diretos — sendo mais de 90% da equipe administrativa composta por mulheres — além de coleta seletiva e doação de lonas para produção de bolsas ecológicas.',
    highlight: 'Liderança feminina na gestão e reaproveitamento criativo de resíduos.',
    metricLabel: 'Empregos diretos gerados',
    metricValue: '+1.200 postos',
  },
  {
    id: 'nov-2025',
    yearLabel: 'Nov 2025',
    title: 'Retomada Histórica da Feira + Forte',
    category: 'Negócios e comércio local',
    summary:
      'Após quase dez anos, a Feira + Forte retorna com 100% dos 234 estandes comercializados, dois pavilhões climatizados de 2.700 m² cada, mais de 20 mil visitantes e mais de R$ 10 milhões injetados na economia de Cabo Frio.',
    highlight: 'Vitrine de força para empreendedores, varejo e serviços da região.',
    metricLabel: 'Volume movimentado',
    metricValue: '+R$ 10 milhões',
  },
  {
    id: 'jan-2026',
    yearLabel: 'Jan 2026',
    title: 'Apoteose do Festival de Verão',
    category: 'Recorde de público e turismo',
    summary:
      'Três noites inesquecíveis reúnem cerca de 100 mil pessoas com astros nacionais do sertanejo, pagode e pop dividindo a programação com talentos de Cabo Frio, elevando a ocupação hoteleira da cidade a 92%.',
    highlight: 'Consolidação definitiva do verão cabo-friense no calendário nacional.',
    metricLabel: 'Ocupação hoteleira',
    metricValue: '92% na alta temporada',
  },
  {
    id: 'jan-2027',
    yearLabel: 'Jan 2027',
    title: 'Novo Capítulo Solidário',
    category: 'Próxima temporada',
    summary:
      'Anunciada a edição 2027 do Festival de Verão de Cabo Frio (15 a 17 de janeiro) com Alok, Gusttavo Lima e Jorge & Mateus, inaugurando a pista solidária gratuita mediante doação de 1 kg de alimento não perecível.',
    highlight: 'Acesso democrático unido à arrecadação para instituições sociais.',
    metricLabel: 'Datas confirmadas',
    metricValue: '15 a 17 jan 2027',
  },
];

export const IMPACT_PILLARS: ImpactPillar[] = [
  {
    id: 'hotelaria',
    index: '01',
    title: 'Motor da Hotelaria e Gastronomia',
    metric: '92% de ocupação hoteleira',
    description:
      'Cada grande temporada no Espaço de Eventos estende a permanência dos visitantes e movimenta hotéis, pousadas, bares e restaurantes de ponta a ponta em Cabo Frio.',
    highlightNote: 'Fluxo turístico contínuo além dos feriados tradicionais.',
    featured: true,
  },
  {
    id: 'emprego',
    index: '02',
    title: 'Emprego, Renda e Varejo Local',
    metric: '+1.200 empregos diretos',
    description:
      'Gera mais de 1.200 postos diretos em megafestivais, impulsiona mais de 200 empresas expositoras na Feira + Forte e integra o programa municipal Emprego Já.',
    highlightNote: 'Mais de 90% da gestão administrativa composta por mulheres no Verão 2025.',
    featured: true,
  },
  {
    id: 'itajuru',
    index: '03',
    title: 'Conexão Criativa pelo Canal do Itajuru',
    metric: 'Travessia náutica integrada',
    description:
      'Parcerias turísticas incentivam a travessia hidroviária de barca pelo Canal do Itajuru no verão, ligando o público dos grandes eventos ao polo de moda praia da Rua dos Biquínis.',
    highlightNote: 'Integração inteligente entre entretenimento, náutica e comércio.',
  },
  {
    id: 'talentos',
    index: '04',
    title: 'Palco para Talentos Locais e Solidariedade',
    metric: 'Cultura e impacto social',
    description:
      'Abre espaço para artistas cabo-frienses — como Bruna Reis, Felipe Secco e nomes da MPB local —, arrecada alimentos para entidades sociais e apoia campanhas do Hemolagos.',
    highlightNote: 'Festa que devolve valor concreto para quem vive na cidade.',
  },
];

export const FEATURED_SEASON_2027 = {
  eyebrow: 'Destaque da temporada · 15 a 17 de janeiro de 2027',
  title: 'Festival de Verão de Cabo Frio 2027',
  subtitle:
    'Três noites de megashows na arena aberta com entrada solidária na pista e setores de camarote para quem busca conforto extra.',
  accessSummary:
    'Pista Solidária Gratuita mediante doação de 1 kg de alimento não perecível (sujeita à lotação máxima — recomenda-se chegar cedo) + Camarotes Pagos.',
  lineup: [
    {
      day: 'Sexta-feira',
      date: '15/01',
      artist: 'Alok',
      note: 'Abertura eletrônica de escala internacional',
    },
    {
      day: 'Sábado',
      date: '16/01',
      artist: 'Gusttavo Lima',
      note: 'Noite principal com os maiores sucessos do país',
    },
    {
      day: 'Domingo',
      date: '17/01',
      artist: 'Jorge & Mateus',
      note: 'Encerramento em clima de verão inesquecível',
    },
  ] as SeasonLineupDay[],
};

export const EVENT_FILTERS: { id: EventCategory; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'festivais', label: 'Festivais' },
  { id: 'negocios', label: 'Negócios' },
  { id: 'cultura', label: 'Cultura & Moto' },
];

export const SHOWCASE_EVENTS: ShowcaseEvent[] = [
  {
    id: 'cabofolia',
    name: 'Cabofolia',
    category: 'festivais',
    categoryLabel: 'Festival · Micareta',
    period: 'Janeiro · +20 anos de tradição',
    scale: '+35 mil foliões (2024)',
    summary:
      'A maior micareta do interior fluminense abre o verão com circuito de trios elétricos, roda-gigante, gestão sustentável e grandes nomes como Ivete Sangalo, Claudia Leitte, Léo Santana, Bell Marques, Gloria Groove, Timbalada e Durval Lelys.',
    highlights: ['Circuito de trios em looping', 'Roda-gigante e camarotes', 'Coleta seletiva e impacto social'],
  },
  {
    id: 'festival-verao-2026',
    name: 'Festival de Verão (Edição 2026)',
    category: 'festivais',
    categoryLabel: 'Festival · Megashows',
    period: 'Janeiro 2026 · 3 noites',
    scale: '~100 mil pessoas',
    summary:
      'Maratona nacional de sertanejo, pagode e pop reunindo Gusttavo Lima, Ferrugem, Dennis DJ, Luan Santana, Natanzinho Lima, Lauana Prado, Ana Castela, Simone Mendes e Belo em três noites históricas.',
    highlights: ['9 grandes atrações nacionais', 'Palco para talentos de Cabo Frio', '92% de ocupação hoteleira'],
  },
  {
    id: 'feira-mais-forte',
    name: 'Feira + Forte',
    category: 'negocios',
    categoryLabel: 'Negócios · Comércio Local',
    period: 'Novembro · Retomada histórica',
    scale: '234 estandes · +R$ 10 mi',
    summary:
      'Maior encontro de negócios e compras da Região dos Lagos (Associação Luta Pelo Comércio e Prefeitura), com 100% dos estandes ocupados, descontos de até 70%, ingresso popular de R$ 2, área kids, gastronomia e palco de MPB.',
    highlights: ['2 pavilhões de 2.700 m² cada', 'Ingresso popular a R$ 2', 'Descontos de até 70%'],
  },
  {
    id: 'moto-rock',
    name: 'Cabo Frio Moto Rock',
    category: 'cultura',
    categoryLabel: 'Cultura & Moto · Nacional',
    period: 'Temporada anual',
    scale: '16+ shows de rock ao vivo',
    summary:
      'Tradicional encontro nacional de motociclistas com viajantes e motoclubes de diversos estados, unindo música ao vivo, gastronomia, exposições temáticas e confraternização sobre duas rodas.',
    highlights: ['Motoclubes de todo o Brasil', 'Mais de 16 bandas ao vivo', 'Ambiente familiar e receptivo'],
  },
  {
    id: 'fe-cultura-sabores',
    name: 'Encontros de Fé, Cultura & Sabores',
    category: 'cultura',
    categoryLabel: 'Família · Gastronomia & Fé',
    period: 'Ao longo do ano',
    scale: 'Caravanas da Região dos Lagos',
    summary:
      'Grandes celebrações comunitárias que transformam a arena em espaço de convivência para todas as idades, incluindo o Festival Sou Livre, a Expo Gospel e o Festival do Torresmo.',
    highlights: ['Festival Sou Livre & Expo Gospel', 'Festival do Torresmo', 'Programação aberta para famílias'],
  },
];

export const EVENT_COMPARISON_ROWS: EventComparisonRow[] = [
  {
    event: 'Festival de Verão de Cabo Frio 2027',
    period: '15 a 17 de janeiro de 2027',
    scale: 'Arena aberta · Alok, Gusttavo Lima e Jorge & Mateus',
    access: 'Pista Solidária (1 kg de alimento) + Camarotes',
    officialChannel: 'Ingresse / Prefeitura',
  },
  {
    event: 'Cabofolia',
    period: 'Janeiro (alta temporada)',
    scale: '+35 mil foliões (recorde 2024)',
    access: 'Bloco, Camarote Oficial, Lokko e Axé',
    officialChannel: 'BaladAPP',
  },
  {
    event: 'Feira + Forte',
    period: 'Novembro (edição anual)',
    scale: '234 estandes · +R$ 10 mi (2025)',
    access: 'Ingresso popular a R$ 2',
    officialChannel: 'Prefeitura de Cabo Frio',
  },
  {
    event: 'Cabo Frio Moto Rock',
    period: 'Temporada anual',
    scale: '16+ bandas ao vivo e motoclubes',
    access: 'Programação cultural aberta',
    officialChannel: 'Prefeitura de Cabo Frio',
  },
  {
    event: 'Fé, Cultura & Sabores',
    period: 'Ao longo do ano',
    scale: 'Caravanas da Região dos Lagos',
    access: 'Entrada franca / solidária',
    officialChannel: 'Prefeitura de Cabo Frio',
  },
];

export const TICKET_CHANNELS: TicketChannel[] = [
  {
    id: 'baladapp',
    name: 'BaladAPP',
    role: 'Bilheteria homologada · Cabofolia e festivais',
    description:
      'Plataforma oficial de venda digital e central de atendimento (FAQ) para emissão de ingressos no aplicativo, retirada de abadás e regras de acesso.',
    url: 'https://atendimento.baladapp.com.br/hc/pt-br/articles/29771763513115-FAQ-Cabo-Folia-2025-RJ',
    ctaLabel: 'Acessar Central BaladAPP',
  },
  {
    id: 'ingresse',
    name: 'Ingresse',
    role: 'Bilheteria homologada · Festival de Verão',
    description:
      'Canal oficial para aquisição de setores pagos e camarotes do Festival de Verão de Cabo Frio, com ingresso nominal seguro via app.',
    url: 'https://www.ingresse.com/festival-de-verao-cabo-frio/',
    ctaLabel: 'Abrir Ingresse Oficial',
  },
  {
    id: 'prefeitura',
    name: 'Prefeitura de Cabo Frio',
    role: 'Comunicados oficiais, calendário e mobilidade',
    description:
      'Acompanhe a abertura oficial de lotes, detalhes de operação de trânsito, regras da pista solidária e programação municipal.',
    url: 'https://noticias.cabofrio.rj.gov.br/',
    ctaLabel: 'Consultar Portal da Prefeitura',
  },
];

export const VENUE_SECTORS: VenueSector[] = [
  // MODO FESTIVAL
  {
    id: 'circuito-trios',
    mode: 'festival',
    code: 'F1',
    name: 'Circuito de Trios Elétricos',
    areaOrCapacity: 'Percurso circular 360°',
    category: 'Experiência contínua',
    description:
      'Traçado oval planejado para o desfile de trios elétricos em looping contínuo, garantindo som equilibrado e proximidade com os artistas ao longo de toda a volta.',
    amenities: ['Piso plano e sinalizado', 'Visão panorâmica de 360°', 'Fluxo fluido de foliões'],
    accentColor: '#0A4D8C',
  },
  {
    id: 'palco-pista',
    mode: 'festival',
    code: 'F2',
    name: 'Palco Principal & Pista Central',
    areaOrCapacity: 'Arena aberta modulável',
    category: 'Coração dos megashows',
    description:
      'Ampla área aberta voltada ao palco monumental, com torres de som, telões de alta definição e visibilidade limpa para curtir shows nacionais e talentos de Cabo Frio.',
    amenities: ['Visibilidade desobstruída', 'Acesso direto a bares', 'Área de Pista Solidária em 2027'],
    accentColor: '#0E7490',
  },
  {
    id: 'camarote-oficial',
    mode: 'festival',
    code: 'F3',
    name: 'Camarote Oficial',
    areaOrCapacity: '~1.200 m² cobertos',
    category: 'Estrutura elevada',
    description:
      'Estrutura coberta elevada com vista privilegiada do palco e do circuito, oferecendo serviço de Open Bar, bares dedicados e sanitários exclusivos.',
    amenities: ['Visão elevada panorâmica', 'Open Bar incluso', 'Banheiros e bares exclusivos'],
    accentColor: '#0A4D8C',
  },
  {
    id: 'camarote-lokko',
    mode: 'festival',
    code: 'F4',
    name: 'Camarote Lokko',
    areaOrCapacity: '~1.000 m² exclusivos',
    category: 'Hospitalidade premium',
    description:
      'Espaço de convivência diferenciado com Open Bar Premium, Open Food, ambientação exclusiva e circulação confortável durante toda a noite.',
    amenities: ['Open Bar Premium', 'Open Food selecionado', 'Ambientação e lounges'],
    accentColor: '#D97706',
  },
  {
    id: 'camarotes-privativos',
    mode: 'festival',
    code: 'F5',
    name: 'Camarotes Privativos',
    areaOrCapacity: '~1.000 m² · Grupos até 20 pessoas',
    category: 'Lounges reservados',
    description:
      'Módulos reservados para grupos de até 20 convidados, com atendimento dedicado de garçons, vista estratégica e acesso a sanitários próprios.',
    amenities: ['Capacidade para até 20 pessoas', 'Serviço de garçons', 'Banheiros privativos'],
    accentColor: '#0A4D8C',
  },
  {
    id: 'camarote-axe',
    mode: 'festival',
    code: 'F6',
    name: 'Camarote Axé',
    areaOrCapacity: 'Junto ao circuito',
    category: 'Conexão com o Bloco',
    description:
      'Área elevada posicionada colada ao circuito dos trios, combinando bares e banheiros exclusivos com acesso livre para descer e curtir no Bloco.',
    amenities: ['Acesso integrado ao Bloco', 'Vista próxima aos trios', 'Bares e sanitários próprios'],
    accentColor: '#0E7490',
  },
  {
    id: 'area-pcd-saude',
    mode: 'festival',
    code: 'F7',
    name: 'Área Exclusiva PcD & Saúde',
    areaOrCapacity: 'Acesso universal · Lei nº 4.574/2026',
    category: 'Inclusão e prontidão',
    description:
      'Plataforma reservada e acessível com rampa suave, intérprete de Libras, recursos de inclusão e integração imediata ao posto médico com ambulância de prontidão.',
    amenities: ['Rampa e visão protegida', 'Intérprete de Libras', 'Posto médico e ambulância'],
    accentColor: '#059669',
  },
  {
    id: 'praca-acolhimento',
    mode: 'festival',
    code: 'F8',
    name: 'Praça Gastronômica & Acolhimento',
    areaOrCapacity: 'Serviços e proteção',
    category: 'Alimentação e cuidado',
    description:
      'Área de alimentação variada com descanso e a tenda do projeto "Cabo Frio Mais Seguro para as Mulheres" (Protocolo "Não É Não"), com atendimento humanizado.',
    amenities: ['Opções gastronômicas locais', 'Tenda "Não É Não"', 'Apoio e orientação ao público'],
    accentColor: '#D97706',
  },

  // MODO FEIRA
  {
    id: 'pavilhoes-climatizados',
    mode: 'feira',
    code: 'N1',
    name: 'Pavilhões Climatizados',
    areaOrCapacity: '2 × 2.700 m² = 5.400 m²',
    category: 'Varejo e negócios',
    description:
      'Duas grandes galerias cobertas e climatizadas desenhadas para receber mais de 200 estandes de varejo, moda, tecnologia, serviços e artesanato da Região dos Lagos.',
    amenities: ['5.400 m² de área climatizada', 'Mais de 200 estandes modulares', 'Corredores largos acessíveis'],
    accentColor: '#0A4D8C',
  },
  {
    id: 'gastronomia-mpb',
    mode: 'feira',
    code: 'N2',
    name: 'Praça Gastronômica & Palco MPB',
    areaOrCapacity: 'Convivência e cultura',
    category: 'Sabores e música ao vivo',
    description:
      'Encontro entre a culinária regional de Cabo Frio e apresentações acústicas de MPB com artistas locais em ambiente coberto e acolhedor.',
    amenities: ['Gastronomia cabo-friense', 'Palco de MPB ao vivo', 'Mesas e área de descanso'],
    accentColor: '#D97706',
  },
  {
    id: 'area-kids-mostra',
    mode: 'feira',
    code: 'N3',
    name: 'Área Kids & Mostra Externa',
    areaOrCapacity: 'Lazer e exposições ao ar livre',
    category: 'Famílias e grandes formatos',
    description:
      'Setor aberto para circulação familiar com espaço infantil supervisionado e pátio técnico para exposições automotivas, náuticas e mobiliário urbano.',
    amenities: ['Espaço infantil dedicado', 'Mostra automotiva e náutica', 'Fácil circulação de carrinhos'],
    accentColor: '#0E7490',
  },
  {
    id: 'emprego-ja',
    mode: 'feira',
    code: 'N4',
    name: 'Espaço Emprego Já & Serviços',
    areaOrCapacity: 'Atendimento ao cidadão',
    category: 'Desenvolvimento econômico',
    description:
      'Central integrada de atendimento do programa municipal Emprego Já, orientação a empreendedores, achados e perdidos, acessibilidade e apoio ao visitante.',
    amenities: ['Balcão Emprego Já', 'Apoio ao expositor e visitante', 'Acessibilidade e informações'],
    accentColor: '#059669',
  },
];

export const VENUE_ADDRESS = {
  fullLine: 'Rodovia Márcio Corrêa, nº 980 – Guarani, Cabo Frio – RJ, CEP 28911-050',
  street: 'Rodovia Márcio Corrêa, nº 980',
  neighborhood: 'Guarani, Cabo Frio – RJ · CEP 28911-050',
  reference:
    'Logo atrás do Assaí Atacadista (acesso também pela Rua Luiz Feliciano Cardoso – Praia do Siqueira).',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Rodovia+M%C3%A1rcio+Corr%C3%AAa+980+Guarani+Cabo+Frio+RJ+28911-050',
  wazeUrl:
    'https://waze.com/ul?q=Rodovia%20M%C3%A1rcio%20Corr%C3%AAa%20980%20Guarani%20Cabo%20Frio%20RJ&navigate=yes',
};

export const MOBILITY_DETAILS: MobilityDetail[] = [
  {
    layer: 'apps',
    title: 'Aplicativos (Uber e 99)',
    street: 'Ruas Los Angeles e Luís Lindenberg',
    schedule: 'Operação durante toda a programação',
    description:
      'Pontos oficiais de embarque e desembarque sinalizados e acompanhados por agentes de trânsito para entrada e retorno organizados.',
    color: '#0A4D8C',
  },
  {
    layer: 'taxis',
    title: 'Táxis Credenciados',
    street: 'Rua Ponta Grossa',
    schedule: 'Área exclusiva a partir das 00h00',
    description:
      'Bolsão dedicado exclusivamente a táxis credenciados na saída dos grandes shows, reduzindo filas e facilitando o deslocamento de madrugada.',
    color: '#D97706',
  },
  {
    layer: 'fluxo',
    title: 'Fluxo Viário & Segurança',
    street: 'Rod. Márcio Corrêa (RJ-140) e R. Luiz Feliciano Cardoso',
    schedule: 'Monitoramento contínuo da GCM',
    description:
      'A Rodovia Márcio Corrêa (RJ-140) mantém circulação regional preservada enquanto a Rua Luiz Feliciano Cardoso opera dedicada à logística do evento.',
    color: '#0E7490',
  },
];

export const DISTANCE_POINTS: DistancePoint[] = [
  { place: 'Shopping Park Lagos', distance: '1,7 km', context: 'Bairro Novo Portinho' },
  { place: 'Rodoviária de Cabo Frio', distance: '2,4 km', context: 'Conexões intermunicipais' },
  { place: 'Praia do Forte', distance: '4,0 km', context: 'Orla central e hotelaria' },
  { place: 'Aeroporto Int. de Cabo Frio', distance: '6,1 km', context: 'Voos regionais e temporada' },
  { place: 'Arraial do Cabo', distance: '~15 km', context: 'Acesso via RJ-140' },
  { place: 'Armação dos Búzios', distance: '~22–25 km', context: 'Acesso via RJ-102' },
  { place: 'Rio de Janeiro (Capital)', distance: '~165 km', context: 'Via Lagos (RJ-124)' },
];

export const PUBLIC_TRANSIT_NOTE = {
  title: 'Transporte público e dica para shows noturnos',
  summary:
    'A Linha 304 (Salineira) atende o entorno no período diurno até as 18h (segunda a sexta e domingos). Já as linhas regionais B101, B130, B145, B147, B151, B445 e B460 circulam pela Av. América Central / RJ-140, com parada a cerca de 4 minutos a pé junto ao Assaí.',
  recommendation:
    'Para shows noturnos e programação de sábado, planeje sua ida e volta utilizando os bolsões oficiais de aplicativos (Ruas Los Angeles e Luís Lindenberg) ou os táxis credenciados na Rua Ponta Grossa.',
};

export const PRACTICAL_TIPS: PracticalTip[] = [
  {
    id: 'conforto',
    index: '01',
    title: 'Conforto na Arena Aberta',
    subtitle: 'Clima litorâneo e amplo espaço para circular',
    summary:
      'A arena é plana e aberta à brisa de Cabo Frio — pequenos cuidados garantem conforto do primeiro ao último show.',
    details: [
      'Prefira roupas leves, frescas e calçados fechados confortáveis para caminhar e dançar.',
      'Em eventos diurnos e feiras, use protetor solar, óculos escuros e mantenha-se hidratado.',
      'Nas noites com Pista Solidária Gratuita (como o Verão 2027), chegue cedo devido à lotação máxima.',
    ],
    accent: 'atlantic',
  },
  {
    id: 'acesso',
    index: '02',
    title: 'Acesso & Documentos',
    subtitle: 'Entrada ágil nas portarias oficiais',
    summary:
      'Tenha seus documentos e o QR Code do ingresso prontos antes de chegar às catracas para agilizar a validação.',
    details: [
      'Leve documento oficial com foto e mantenha o ingresso atualizado no aplicativo oficial (BaladAPP ou Ingresse).',
      'Apresente o comprovante de meia-entrada válido quando aplicável ou o 1 kg de alimento na Pista Solidária.',
      'Para segurança de todos, evite levar objetos de vidro, capacetes, coolers ou embalagens externas.',
    ],
    accent: 'lagoon',
  },
  {
    id: 'acessibilidade',
    index: '03',
    title: 'Acessibilidade & Inclusão',
    subtitle: 'Lei Municipal nº 4.574/2026',
    summary:
      'Estrutura pensada para acolher todos os públicos com dignidade, autonomia e visibilidade nos grandes eventos.',
    details: [
      'Áreas exclusivas e sinalizadas para Pessoas com Deficiência (PcD) com acesso por rampa.',
      'Presença de intérpretes de Libras e recursos de inclusão nos principais palcos e eventos oficiais.',
      'Posto médico equipado com paramédicos e ambulância de prontidão durante toda a programação.',
    ],
    accent: 'inclusion',
  },
  {
    id: 'acolhimento',
    index: '04',
    title: 'Acolhimento, Segurança & Solidariedade',
    subtitle: 'Proteção integrada e cuidado coletivo',
    summary:
      'Policiamento integrado, protocolo de proteção às mulheres e ações solidárias que fortalecem toda a cidade.',
    details: [
      'Segurança integrada pela Guarda Civil Municipal (GCM) e 25º Batalhão da Polícia Militar.',
      'Projeto "Cabo Frio Mais Seguro para as Mulheres" alinhado ao Protocolo "Não É Não" (Lei nº 14.786/2023).',
      'Incentivo à solidariedade com arrecadação de alimentos e apoio às campanhas de doação de sangue no Hemolagos.',
    ],
    accent: 'solar',
  },
];

export const EMERGENCY_CONTACTS: EmergencyContact[] = [
  { number: '180', label: 'Central da Mulher', tel: 'tel:180' },
  { number: '190', label: 'Polícia Militar', tel: 'tel:190' },
  { number: '193', label: 'Corpo de Bombeiros', tel: 'tel:193' },
  { number: '153', label: 'Guarda Civil Municipal (153/154)', tel: 'tel:153' },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: 'Prefeitura de Cabo Frio',
    links: [
      {
        label: 'Balanço Oficial da Feira + Forte',
        source: 'Portal de Notícias · Prefeitura',
        url: 'https://noticias.cabofrio.rj.gov.br/prefeitura-de-cabo-frio-avalia-positivamente-a-feira-forte/',
      },
      {
        label: 'Esquema de Mobilidade e Acolhimento',
        source: 'Prefeitura de Cabo Frio',
        url: 'https://cabofrio.rj.gov.br/prefeitura-de-cabo-frio-monta-esquema-especial-de-transito-e-fiscalizacao-para-o-cabofolia-2024/',
      },
    ],
  },
  {
    heading: 'Imprensa & Cobertura',
    links: [
      {
        label: 'Cabofolia agita Cabo Frio com shows e trio',
        source: 'G1 Região dos Lagos',
        url: 'https://g1.globo.com/rj/regiao-dos-lagos/noticia/2025/01/16/cabofolia-agita-cabo-frio-com-shows-nacionais-e-trio-eletrico-veja-a-programacao-completa.ghtml',
      },
      {
        label: 'Feira + Forte com 100% dos estandes vendidos',
        source: 'G1 Região dos Lagos',
        url: 'https://g1.globo.com/rj/regiao-dos-lagos/noticia/2025/11/21/feira-forte-comeca-em-cabo-frio-com-todos-os-estandes-vendidos.ghtml',
      },
      {
        label: 'Festival de Verão de Cabo Frio confirma astros',
        source: 'Jornal O Dia',
        url: 'https://odia.ig.com.br/cabo-frio/2025/10/7140970-festival-de-verao-de-cabo-frio-confirma-gusttavo-lima-ana-castela-luan-santana-e-mais-estrelas-em-janeiro-de-2026.html',
      },
      {
        label: 'Retomada da Feira + Forte na Região dos Lagos',
        source: 'Folha dos Lagos',
        url: 'https://www.folhadoslagos.com/geral/2025/11/18/em-cabo-frio-feira-forte-comeca-nesta-quinta-20-com-100-dos-estandes-vendidos.html',
      },
    ],
  },
  {
    heading: 'Bilheterias & Cultura',
    links: [
      {
        label: 'FAQ Oficial e Ingressos (Cabofolia)',
        source: 'BaladAPP',
        url: 'https://atendimento.baladapp.com.br/hc/pt-br/articles/29771763513115-FAQ-Cabo-Folia-2025-RJ',
      },
      {
        label: 'Canal Oficial Festival de Verão',
        source: 'Ingresse',
        url: 'https://www.ingresse.com/festival-de-verao-cabo-frio/',
      },
      {
        label: 'Livro Cidades Musicais (Estudo Cultural)',
        source: 'Repositório UNIP',
        url: 'https://repositorio.unip.br/wp-content/uploads/tainacan-items/79654/103267/PDF-livrro-Cidades-Musicais-2018.pdf',
      },
    ],
  },
];

export const FAQ_FILTERS: { id: FaqCategory; label: string }[] = [
  { id: 'todas', label: 'Todas' },
  { id: 'ingressos', label: 'Ingressos & 2027' },
  { id: 'mobilidade', label: 'Como Chegar' },
  { id: 'estrutura', label: 'Estrutura & Inclusão' },
];

export const AEO_FAQ_ITEMS: AeoFaqItem[] = [
  {
    id: 'faq-endereco',
    category: 'mobilidade',
    categoryLabel: 'Localização e acesso',
    question: 'Onde fica o Espaço de Eventos de Cabo Frio?',
    directAnswer:
      'O Espaço de Eventos de Cabo Frio fica na Rodovia Márcio Corrêa, nº 980, bairro Guarani, Cabo Frio – RJ (CEP 28911-050), logo atrás do Assaí Atacadista, com acesso complementar pela Rua Luiz Feliciano Cardoso (Praia do Siqueira), a 4 km da Praia do Forte e 1,7 km do Shopping Park Lagos.',
    sourceLabel: 'Esquema oficial de trânsito · Prefeitura de Cabo Frio',
    sourceUrl:
      'https://cabofrio.rj.gov.br/prefeitura-de-cabo-frio-monta-esquema-especial-de-transito-e-fiscalizacao-para-o-cabofolia-2024/',
  },
  {
    id: 'faq-verao-2027',
    category: 'ingressos',
    categoryLabel: 'Programação 2027',
    question: 'Quando acontece o Festival de Verão de Cabo Frio 2027 e quem vai se apresentar?',
    directAnswer:
      'O Festival de Verão de Cabo Frio 2027 está previsto para os dias 15, 16 e 17 de janeiro de 2027, reunindo três atrações principais na arena aberta: Alok na sexta-feira (15/01), Gusttavo Lima no sábado (16/01) e Jorge & Mateus no domingo (17/01).',
    sourceLabel: 'Canal oficial de vendas · Ingresse',
    sourceUrl: 'https://www.ingresse.com/festival-de-verao-cabo-frio/',
  },
  {
    id: 'faq-pista-solidaria',
    category: 'ingressos',
    categoryLabel: 'Acesso solidário',
    question: 'Como funciona a Pista Solidária Gratuita no Festival de Verão 2027?',
    directAnswer:
      'A edição 2027 inaugura a Pista Solidária Gratuita mediante doação de 1 kg de alimento não perecível na entrada, sujeita à lotação máxima da arena — por isso recomenda-se chegar cedo. Para quem busca área elevada e serviços exclusivos, há camarotes pagos nos canais oficiais.',
    sourceLabel: 'Canal oficial · Ingresse (Festival de Verão)',
    sourceUrl: 'https://www.ingresse.com/festival-de-verao-cabo-frio/',
  },
  {
    id: 'faq-canais-oficiais',
    category: 'ingressos',
    categoryLabel: 'Bilheteria segura',
    question: 'Onde comprar ingressos oficiais para shows no Espaço de Eventos de Cabo Frio?',
    directAnswer:
      'Os ingressos pagos e camarotes devem ser adquiridos exclusivamente nas plataformas homologadas de cada produção — como BaladAPP (Cabofolia e festivais) e Ingresse (Festival de Verão) — conferindo sempre a abertura oficial de lotes e levando documento com foto na entrada.',
    sourceLabel: 'Central de atendimento · BaladAPP',
    sourceUrl:
      'https://atendimento.baladapp.com.br/hc/pt-br/articles/29771763513115-FAQ-Cabo-Folia-2025-RJ',
  },
  {
    id: 'faq-transporte',
    category: 'mobilidade',
    categoryLabel: 'Apps, táxis e ônibus',
    question: 'Qual o melhor ponto de embarque para Uber, 99, táxis e ônibus?',
    directAnswer:
      'Os aplicativos (Uber e 99) operam nos bolsões oficiais das Ruas Los Angeles e Luís Lindenberg. Táxis credenciados possuem área exclusiva na Rua Ponta Grossa a partir das 00h00. De dia, até 18h (seg–sex e dom), a Linha 304 (Salineira) e linhas regionais na RJ-140 (junto ao Assaí) atendem o entorno.',
    sourceLabel: 'Operação de mobilidade · Prefeitura de Cabo Frio',
    sourceUrl:
      'https://cabofrio.rj.gov.br/prefeitura-de-cabo-frio-monta-esquema-especial-de-transito-e-fiscalizacao-para-o-cabofolia-2024/',
  },
  {
    id: 'faq-acessibilidade',
    category: 'estrutura',
    categoryLabel: 'Inclusão e segurança',
    question: 'O Espaço de Eventos oferece acessibilidade para PcD e protocolo de proteção às mulheres?',
    directAnswer:
      'Sim. Conforme a Lei Municipal nº 4.574/2026, os grandes eventos contam com área exclusiva sinalizada para PcD com rampa, intérpretes de Libras, posto médico e ambulância de prontidão. A operação integra Guarda Civil Municipal, 25º BPM e o projeto Cabo Frio Mais Seguro para as Mulheres (Protocolo Não É Não — Lei nº 14.786/2023).',
    sourceLabel: 'Cobertura regional · G1 Região dos Lagos',
    sourceUrl:
      'https://g1.globo.com/rj/regiao-dos-lagos/noticia/2025/01/16/cabofolia-agita-cabo-frio-com-shows-nacionais-e-trio-eletrico-veja-a-programacao-completa.ghtml',
  },
  {
    id: 'faq-impacto',
    category: 'estrutura',
    categoryLabel: 'Turismo e economia',
    question: 'Qual o impacto econômico e turístico do Espaço de Eventos para Cabo Frio?',
    directAnswer:
      'No Festival de Verão 2026, cerca de 100 mil pessoas em 3 noites levaram a ocupação hoteleira de Cabo Frio a 92%. Em novembro de 2025, a Feira + Forte comercializou 100% dos 234 estandes em dois pavilhões de 2.700 m², recebendo mais de 20 mil visitantes e movimentando mais de R$ 10 milhões no comércio local.',
    sourceLabel: 'Balanço Feira + Forte · G1 Região dos Lagos',
    sourceUrl:
      'https://g1.globo.com/rj/regiao-dos-lagos/noticia/2025/11/21/feira-forte-comeca-em-cabo-frio-com-todos-os-estandes-vendidos.ghtml',
  },
  {
    id: 'faq-o-que-levar',
    category: 'estrutura',
    categoryLabel: 'Regras de entrada',
    question: 'O que pode e o que não pode levar ao Espaço de Eventos de Cabo Frio?',
    directAnswer:
      'É obrigatório portar documento oficial com foto, o ingresso atualizado no app oficial (BaladAPP ou Ingresse) e, quando aplicável, comprovante de meia-entrada ou 1 kg de alimento não perecível para a Pista Solidária. Não são permitidos objetos de vidro, capacetes, coolers ou embalagens rígidas externas.',
    sourceLabel: 'Central de atendimento · BaladAPP',
    sourceUrl:
      'https://atendimento.baladapp.com.br/hc/pt-br/articles/29771763513115-FAQ-Cabo-Folia-2025-RJ',
  },
  {
    id: 'faq-feira-forte',
    category: 'estrutura',
    categoryLabel: 'Negócios e ano inteiro',
    question: 'Como funciona a Feira + Forte e quais eventos acontecem fora do verão?',
    directAnswer:
      'Além dos festivais de janeiro, a arena recebe em novembro a Feira + Forte (234 estandes em dois pavilhões climatizados de 2.700 m² cada, ingresso popular de R$ 2, descontos de até 70% e palco de MPB), o Cabo Frio Moto Rock, a Expo Gospel, o Festival Sou Livre e o Festival do Torresmo.',
    sourceLabel: 'Balanço oficial · Prefeitura de Cabo Frio',
    sourceUrl:
      'https://noticias.cabofrio.rj.gov.br/prefeitura-de-cabo-frio-avalia-positivamente-a-feira-forte/',
  },
  {
    id: 'faq-setores-camarotes',
    category: 'ingressos',
    categoryLabel: 'Setores da arena',
    question: 'Quais são os setores e camarotes disponíveis nos grandes festivais?',
    directAnswer:
      'Na configuração de festival, a arena oferece Pista Central / Pista Solidária, Circuito de Trios em looping 360°, Camarote Oficial (~1.200 m² cobertos com Open Bar), Camarote Lokko (~1.000 m² com Open Bar Premium e Open Food), Camarotes Privativos (grupos até 20 pessoas), Camarote Axé e Área Exclusiva PcD.',
    sourceLabel: 'Canal oficial · Ingresse (Festival de Verão)',
    sourceUrl: 'https://www.ingresse.com/festival-de-verao-cabo-frio/',
  },
];

export const CITATION_FACTS: CitationFact[] = [
  {
    label: 'Endereço oficial',
    value: 'Rod. Márcio Corrêa, nº 980 · Guarani, Cabo Frio – RJ',
    context: 'CEP 28911-050 · Atrás do Assaí Atacadista (acesso auxiliar pela R. Luiz Feliciano Cardoso)',
  },
  {
    label: 'Dimensão modulável',
    value: '20.000 m² a 50.000 m² de arena aberta',
    context: 'Piso plano adaptável a circuitos de trios elétricos ou dois pavilhões climatizados (5.400 m²)',
  },
  {
    label: 'Temporada Verão 2027',
    value: '15 a 17 de janeiro de 2027',
    context: 'Alok (15/01), Gusttavo Lima (16/01) e Jorge & Mateus (17/01) · Pista Solidária (1 kg de alimento)',
  },
  {
    label: 'Indicadores verificados',
    value: '~100 mil pessoas · 92% hotelaria · +R$ 10 milhões',
    context: 'Festival de Verão 2026, +1.200 empregos diretos (Verão 2025) e 234 estandes na Feira + Forte 2025',
  },
  {
    label: 'Acessibilidade e proteção',
    value: 'Lei nº 4.574/2026 · Lei nº 14.786/2023',
    context: 'Área PcD com rampa, Libras, posto médico e projeto Cabo Frio Mais Seguro para as Mulheres',
  },
  {
    label: 'Conectividade regional',
    value: '4,0 km da Praia do Forte · 6,1 km do Aeroporto',
    context: '1,7 km Park Lagos · 2,4 km Rodoviária · ~15 km Arraial do Cabo · ~22–25 km Búzios',
  },
];

