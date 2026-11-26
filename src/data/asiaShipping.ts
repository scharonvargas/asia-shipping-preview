export interface ModalSlide {
  id: string;
  index: string;
  tag: string;
  title: string;
  accentWord: string;
  subtitle: string;
  description: string;
  videoSrc: string;
  posterSrc: string;
  coordinates: string;
  metrics: { label: string; value: string }[];
  capabilities: string[];
  sectors: string[];
}

export interface TechTab {
  id: string;
  label: string;
  eyebrow: string;
  headline: string;
  summary: string;
  kpiValue: string;
  kpiLabel: string;
  imageSrc: string;
  imageAlt: string;
  ctaLabel: string;
  ctaHref: string;
  features: { title: string; detail: string }[];
}

export interface OfficeRegion {
  id: string;
  label: string;
  count: string;
  hubCoordinates: string;
  mapX: number;
  mapY: number;
  cities: { name: string; country: string; detail?: string }[];
}

export interface MaritimeCorridor {
  id: string;
  origin: string;
  originCode: string;
  destination: string;
  destinationCode: string;
  service: string;
  frequency: string;
  transitWindow: string;
  modes: string[];
  highlight: string;
}

export interface MilestoneCard {
  id: string;
  category: string;
  date: string;
  title: string;
  summary: string;
  metric: string;
  imageSrc: string;
  imageAlt: string;
}

export interface CertificationItem {
  code: string;
  title: string;
  scope: string;
  category: 'seguranca' | 'aduana' | 'compliance' | 'ambiental' | 'qualidade';
}

export const HERO_MEDIA = {
  videoSrc: './media/videos/hero-ocean-vessel.mp4',
  posterSrc: './media/images/global-corridor-asia.jpg',
};

export const ALTIMETER_WAYPOINTS = [
  { label: '+12.000m', tag: 'AÉREO GLOBAL' },
  { label: '+3.500m', tag: 'CROSS-BORDER' },
  { label: '0m', tag: 'PORTO DE SANTOS' },
  { label: '18.500 NM', tag: 'ROTA CHINA–BRASIL' },
  { label: '-80°C', tag: 'FRANKFURT PHARMA' },
  { label: '38º', tag: 'TOP GLOBAL' },
  { label: '45', tag: 'ESCRITÓRIOS' },
  { label: '1996', tag: '30 ANOS' },
];

export const STEP_METRICS = [
  {
    index: '01',
    eyebrow: 'DESDE 1996 · TOP 38',
    value: '30 ANOS',
    title: 'A ÚNICA DA AMÉRICA LATINA NO TOP 40 MUNDIAL.',
    description:
      '38ª posição global no ranking Top Ocean Freight Forwarders 2026 da Transport Topics — três décadas guiando operações complexas com presença direta nos maiores polos do comércio exterior.',
  },
  {
    index: '02',
    eyebrow: 'VOLUME AUDITADO 2025',
    value: '501.842 TEUs',
    title: 'ESCALA MARÍTIMA, AÉREA E CONSOLIDADA.',
    description:
      'Mais de meio milhão de TEUs embarcados por ano, somados a 17.431 toneladas no modal aéreo e mais de 167 mil m³ de carga consolidada (LCL) com inteligência de espaço.',
  },
  {
    index: '03',
    eyebrow: 'CAPILARIDADE PRÓPRIA',
    value: '45 ESCRITÓRIOS',
    title: 'PRESENÇA PRÓPRIA EM 12+ PAÍSES.',
    description:
      'Escritórios próprios no Brasil, China, Índia, Alemanha, EUA, Chile, Equador, Vietnã, Coreia do Sul, Taiwan, Hong Kong, Bangladesh e Dubai — um só padrão do embarque à entrega.',
  },
  {
    index: '04',
    eyebrow: 'CULTURA & GOVERNANÇA',
    value: '+1.200 PESSOAS',
    title: 'ESPECIALISTAS COM BLINDAGEM GLOBAL.',
    description:
      'Times locais certificados Great Place to Work (Brasil & Índia), ISO/IEC 27001:2022, OEA, CTPAT e Selo Ouro de Maturidade em Compliance.',
  },
];

export const MULTIMODAL_SLIDES: ModalSlide[] = [
  {
    id: 'maritimo',
    index: '01',
    tag: 'SOLUÇÕES MARÍTIMAS',
    title: 'MARÍTIMO FCL, LCL & CABOTAGEM',
    accentWord: 'MARÍTIMO',
    subtitle: 'OPERAÇÃO GLOBAL COM MÁXIMA SEGURANÇA E CONFORMIDADE ADUANEIRA.',
    description:
      'Liderança absoluta nos corredores Ásia–Brasil (mais de 333 mil TEUs/ano na rota China–Brasil) e Índia–Brasil, combinando FCL, consolidação LCL inteligente e cabotagem costeira.',
    videoSrc: './media/videos/maritime-port-cranes.mp4',
    posterSrc: './media/images/flanked-port-dusk.jpg',
    coordinates: '31.2304° N / 121.4737° E · SHANGHAI → SANTOS',
    metrics: [
      { label: 'VOLUME 2025', value: '501.842 TEUs' },
      { label: 'CARGA LCL', value: '+167 mil m³' },
      { label: 'RANKING GLOBAL', value: '38º Mundial' },
    ],
    capabilities: [
      'Importação e Exportação Marítima FCL com contratos globais com os principais armadores',
      'Consolidação de Carga (LCL) própria otimizando espaço e previsibilidade de custos',
      'Cabotagem brasileira integrando portos nacionais com redução de emissões',
      'Gestão documental digital integrada ao BL Digital (eHBL / WaveBL)',
    ],
    sectors: ['Automotivo & EVs', 'Químicos', 'Bens de Capital', 'Varejo & Sazonal'],
  },
  {
    id: 'aereo',
    index: '02',
    tag: 'SOLUÇÕES AÉREAS',
    title: 'AÉREO EXPRESSO & PART CHARTER',
    accentWord: 'AÉREO',
    subtitle: 'CONECTIVIDADE DE ALTA PERFORMANCE PARA LEAD TIMES CRÍTICOS.',
    description:
      'Operações IATA em 7 mercados estratégicos (China, Hong Kong, Brasil, EUA, Vietnã, Índia e Equador), priorizando velocidade, integridade de carga e fretamentos sob demanda.',
    videoSrc: './media/videos/air-freight-cargo.mp4',
    posterSrc: './media/images/air-cargo-tarmac.jpg',
    coordinates: '50.0379° N / 8.5622° E · FRA ↔ GRU',
    metrics: [
      { label: 'VOLUME AÉREO 2025', value: '17.431 t' },
      { label: 'CREDENCIAL IATA', value: '7 Mercados' },
      { label: 'OPERAÇÃO CRÍTICA', value: 'Part Charter' },
    ],
    capabilities: [
      'Importação e Exportação Aérea com alocação prioritária em rotas intercontinentais',
      'Aéreo Doméstico cobrindo polos industriais e aeroportos brasileiros',
      'Carga Consolidada aérea equilibrando velocidade e eficiência tarifária',
      'Part Charter e soluções de urgência para linhas de produção e semicondutores',
    ],
    sectors: ['Semicondutores & Data Centers', 'Farma', 'Aeroespacial', 'Alta Tecnologia'],
  },
  {
    id: 'rodoviario',
    index: '03',
    tag: 'RODOVIÁRIO & TERMINAIS',
    title: 'ESTRADAS, CROSS-BORDER & TERMINAIS',
    accentWord: 'ESTRADAS',
    subtitle: 'INTEGRAÇÃO PORTA A PORTA ENTRE PORTOS, AEROPORTOS E FRONTEIRAS.',
    description:
      'Operador de Transporte Multimodal (ANTT OTM) com frota homologada para rotas nacionais e internacionais, cross-docking, DTA e serviços dedicados de terminal.',
    videoSrc: './media/videos/road-intermodal-corridor.mp4',
    posterSrc: './media/images/global-corridor-asia.jpg',
    coordinates: '22.9056° S / 47.0608° W · HUB CAMPINAS / SÃO PAULO',
    metrics: [
      { label: 'HABILITAÇÃO', value: 'ANTT OTM' },
      { label: 'TRÂNSITO ADUANEIRO', value: 'DTA Receita' },
      { label: 'UNIDADES BRASIL', value: '10 Escritórios' },
    ],
    capabilities: [
      'Rodoviário Nacional e Internacional (Cross-border) com rastreamento integral',
      'Serviços de Terminal, movimentação inbound/outbound e armazenagem estratégica',
      'Consolidação Rodoviária (LTL) para fluxos fracionados competitivos',
      'Integração direta com Hórus Logística para cross-docking e gestão de inventário',
    ],
    sectors: ['Alimentos & Bebidas', 'Indústria Geral', 'Bens de Consumo', 'Manufatura'],
  },
  {
    id: 'carga-projeto',
    index: '04',
    tag: 'ENGENHARIA LOGÍSTICA',
    title: 'CARGA PROJETO & HEAVY-LIFT',
    accentWord: 'CARGA PROJETO',
    subtitle: 'PRECISÃO TÉCNICA PARA CARGAS INDIVISÍVEIS E SUPERDIMENSIONADAS.',
    description:
      'Engenharia sob medida integrando navios heavy-lift, fretamentos aéreos especiais, estudos de rota, licenças extraordinárias e escoltas rodoviárias de alta complexidade.',
    videoSrc: './media/videos/project-cargo-heavylift.mp4',
    posterSrc: './media/images/cargo-project-deck.jpg',
    coordinates: '25.5163° S / 48.5225° W · PARANAGUÁ / ITAJAÍ',
    metrics: [
      { label: 'ESCOPO', value: 'Turnkey Door-to-Site' },
      { label: 'MODAIS', value: 'Mar · Ar · Rodoviário' },
      { label: 'LICENCIAMENTO', value: 'Cargas Especiais' },
    ],
    capabilities: [
      'Estudos técnicos de viabilidade, amarração, içamento e engenharia de rigging',
      'Breakbulk, Ro-Ro, Flat Rack e Open Top em rotas oceânicas dedicadas',
      'Escolta especializada e permissões especiais para cargas indivisíveis',
      'Controle rigoroso para produtos controlados (Exército, Polícia Federal e Civil)',
    ],
    sectors: ['Transição Energética', 'Maquinário Industrial', 'Siderurgia', 'Infraestrutura'],
  },
  {
    id: 'pharma-hub',
    index: '05',
    tag: 'COLD CHAIN · GDP & ANVISA',
    title: 'FRANKFURT PHARMA HUB · -80°C',
    accentWord: 'PHARMA HUB',
    subtitle: 'CADEIA FRIA EUROPEIA A MENOS DE 10 MINUTOS DE FRA CARGOCITY SOUTH.',
    description:
      'Inaugurado em 2026 com 1.000 m² e mais de 1.000 posições palete, oferecendo controle térmico contínuo de 15°C–25°C até -80°C para mRNA, vacinas e medicamentos críticos.',
    videoSrc: './media/videos/pharma-coldchain-lab.mp4',
    posterSrc: './media/images/pharma-hub-frankfurt.jpg',
    coordinates: '50.0379° N / 8.5622° E · FRANKFURT AM MAIN, DE',
    metrics: [
      { label: 'FAIXA TÉRMICA', value: '25°C até -80°C' },
      { label: 'CAPACIDADE', value: '+1.000 Paletes' },
      { label: 'CONFORMIDADE', value: 'GDP · AEO · ANVISA' },
    ],
    capabilities: [
      'Localização estratégica a menos de 10 minutos do Aeroporto de Frankfurt (FRA)',
      'Data loggers calibrados, gel packs, gelo seco e monitoramento 24/7',
      'Conformidade integral GDP, AEO e padrões regulatórios da ANVISA',
      'Emissão dedicada de certificado EUR.1 e integração com Hórus Logística no Brasil',
    ],
    sectors: ['Farmacêutica', 'Biotecnologia & mRNA', 'Saúde & Diagnósticos', 'Cold Chain'],
  },
  {
    id: 'aduaneiro',
    index: '06',
    tag: 'SOLUÇÕES ESPECIALIZADAS',
    title: 'DESEMBARAÇO, DUIMP & SEGURO',
    accentWord: 'DESEMBARAÇO',
    subtitle: 'CONFORMIDADE REGULATÓRIA, PROTEÇÃO INTEGRAL E DOCUMENTAÇÃO DIGITAL.',
    description:
      'Despacho aduaneiro técnico preparado para o Portal Único (DUIMP), automação documental com IA via Dati (até 93%), BL Digital via WaveBL e seguro internacional completo.',
    videoSrc: './media/videos/hero-ocean-vessel.mp4',
    posterSrc: './media/images/tech-control-tower.jpg',
    coordinates: '23.9608° S / 46.3336° W · PORTAL ÚNICO · DUIMP',
    metrics: [
      { label: 'AUTOMAÇÃO IA', value: 'Até 93% Docs' },
      { label: 'BL DIGITAL', value: '1ª no Brasil (eHBL)' },
      { label: 'SEGURO', value: 'All-Risk Multimodal' },
    ],
    capabilities: [
      'Desembaraço Aduaneiro técnico com governança OEA e prontidão total para DUIMP',
      'Seguro Internacional de Carga com cobertura abrangente em todos os modais',
      'Emissão de Conhecimento de Embarque Eletrônico (eHBL / WaveBL)',
      'Integração direta via API de Rastreio eliminando retrabalho manual',
    ],
    sectors: ['Comércio Exterior', 'Importadores OEA', 'Indústria Química', 'Multinacionais'],
  },
];

export const TECH_TABS: TechTab[] = [
  {
    id: 'astracking',
    label: 'AS TRACKING 2.0',
    eyebrow: 'TRANSPARÊNCIA · RASTREABILIDADE EM TEMPO REAL',
    headline: 'VISIBILIDADE TOTAL DE CADA EMBARQUE, DA FÁBRICA AO DESTINO.',
    summary:
      'Plataforma proprietária da Asia Shipping para acompanhamento em tempo real de cargas marítimas, aéreas e rodoviárias, centralizando dados financeiros, fiscais e aduaneiros em um só ambiente.',
    kpiValue: '24/7',
    kpiLabel: 'Telemetria + API de Rastreio',
    imageSrc: './media/images/tech-control-tower.jpg',
    imageAlt: 'Torre de controle logística com rotas marítimas globais em tempo real',
    ctaLabel: 'ACESSAR AS TRACKING 2.0',
    ctaHref: 'https://www.astracking.co/login',
    features: [
      {
        title: 'Rastreamento & CE Mercante',
        detail: 'Consulta imediata de marcos operacionais, status aduaneiro e número do CE Mercante.',
      },
      {
        title: 'Autoatendimento Fiscal & Financeiro',
        detail: 'Emissão direta de Nota Fiscal, boletos e consulta de saldo em aberto sem e-mails.',
      },
      {
        title: 'API de Rastreio Integrada',
        detail: 'Conexão direta ao ERP do cliente (tb@br-asgroup.com), eliminando planilhas manuais.',
      },
    ],
  },
  {
    id: 'dati',
    label: 'DATI IA (93%)',
    eyebrow: 'CONHECIMENTO · AUTOMAÇÃO COM INTELIGÊNCIA ARTIFICIAL',
    headline: 'ATÉ 93% DOS DOCUMENTOS DE COMEX AUTOMATIZADOS POR IA.',
    summary:
      'Ecossistema digital Dati integrado à Asia Shipping que extrai automaticamente dados de invoices, packing lists e conhecimentos, alimentando o fluxo Kanban e o Portal Único (DUIMP).',
    kpiValue: '93%',
    kpiLabel: 'Automação documental em Comex',
    imageSrc: './media/images/flanked-bridge-ops.jpg',
    imageAlt: 'Especialistas analisando dados operacionais e automação em comércio exterior',
    ctaLabel: 'CONHECER ECOSSISTEMA DATI',
    ctaHref: 'https://www.dati.com.br/',
    features: [
      {
        title: 'Leitura Cognitiva de Documentos',
        detail: 'Redução de até 90–93% na digitação manual e eliminação de divergências documentais.',
      },
      {
        title: 'Integração Nativa Portal Único (DUIMP)',
        detail: 'Fluxo estruturado para o Novo Processo de Importação com rastreabilidade completa.',
      },
      {
        title: 'Gestão Visual em Kanban',
        detail: 'Controle colaborativo de etapas críticas de pré-embarque, embarque e desembaraço.',
      },
    ],
  },
  {
    id: 'wavebl',
    label: 'WAVEBL · eHBL',
    eyebrow: 'AGILIDADE · CONHECIMENTO DE EMBARQUE DIGITAL',
    headline: 'A PRIMEIRA LOGÍSTICA BRASILEIRA COM BL DIGITAL (eHBL).',
    summary:
      'Em parceria com a WaveBL, a Asia Shipping pioneiramente eliminou o risco de extravio, custos de courier e atrasos de liberação documental por meio do Bill of Lading eletrônico criptografado.',
    kpiValue: '1ª BR',
    kpiLabel: 'Pioneira em eHBL digital no Brasil',
    imageSrc: './media/images/flanked-port-dusk.jpg',
    imageAlt: 'Terminal portuário de águas profundas iluminado ao entardecer',
    ctaLabel: 'EXPLORAR BL DIGITAL',
    ctaHref: 'https://www.asiashipping.co/inovacoes',
    features: [
      {
        title: 'Transferência Instantânea e Segura',
        detail: 'Emissão, endosso e entrega eletrônica do conhecimento de embarque em minutos.',
      },
      {
        title: 'Zero Courier & Zero Extravio',
        detail: 'Redução drástica de custos de demurrage causados por atraso de documentos físicos.',
      },
      {
        title: 'Operação Paperless & ESG',
        detail: 'Alinhado à jornada de redução de papel e compensação de CO2 certificada.',
      },
    ],
  },
  {
    id: 'horus',
    label: 'HÓRUS LOGÍSTICA',
    eyebrow: 'CUIDADO · ARMAZENAGEM & CROSS-DOCKING',
    headline: 'GESTÃO ESTRATÉGICA DE ESTOQUES PARA SETORES CRÍTICOS.',
    summary:
      'Operador logístico estratégico integrado ao grupo para armazenagem, cross-docking e controle rigoroso de inventário — especializado em segmentos regulados como farmacêutico e alimentos.',
    kpiValue: 'POWER BI',
    kpiLabel: 'Monitoramento analítico contínuo',
    imageSrc: './media/images/pharma-hub-frankfurt.jpg',
    imageAlt: 'Ambiente controlado de armazenagem de alta precisão para cadeia farmacêutica',
    ctaLabel: 'CONHECER HÓRUS LOGÍSTICA',
    ctaHref: 'https://horuslogistica.com.br',
    features: [
      {
        title: 'Conformidade Sanitária & Farma',
        detail: 'Estrutura preparada para exigências de temperatura, rastreabilidade de lote e validade.',
      },
      {
        title: 'Cross-Docking & Fulfillment Ágil',
        detail: 'Redução de tempo em doca com sistemas automatizados de recebimento e expedição.',
      },
      {
        title: 'Dashboards Executivos em Power BI',
        detail: 'KPIs de acuracidade de inventário, SLA e giro disponíveis em tempo real.',
      },
    ],
  },
];

export const OFFICE_REGIONS: OfficeRegion[] = [
  {
    id: 'brasil',
    label: 'Brasil',
    count: '10 Escritórios',
    hubCoordinates: '23.9608° S / 46.3336° W',
    mapX: 33,
    mapY: 72,
    cities: [
      { name: 'Campinas (HQ)', country: 'Brasil', detail: 'Rua José Pires Neto, 314 — 15º andar, Cambuí · +55 19 2122-5500' },
      { name: 'São Paulo', country: 'Brasil', detail: 'Av. Paulista, 453, cj 51-54 · +55 11 2179-1799' },
      { name: 'Santos', country: 'Brasil', detail: 'Rua Alexandre Herculano, 197, 13º andar · +55 13 2101-7770' },
      { name: 'Curitiba', country: 'Brasil', detail: '+55 41 3595-4200' },
      { name: 'Paranaguá', country: 'Brasil', detail: '+55 41 3038-8740' },
      { name: 'Itajaí', country: 'Brasil', detail: '+55 47 3405-2850' },
      { name: 'Porto Alegre', country: 'Brasil', detail: '+55 51 2101-7070' },
      { name: 'Manaus', country: 'Brasil', detail: '+55 92 3028-5878' },
      { name: 'Recife', country: 'Brasil', detail: '+55 81 3204-4170' },
      { name: 'Salvador', country: 'Brasil', detail: '+55 71 3417-6940' },
    ],
  },
  {
    id: 'china',
    label: 'China & Greater China',
    count: '10 Escritórios',
    hubCoordinates: '31.2304° N / 121.4737° E',
    mapX: 81,
    mapY: 42,
    cities: [
      { name: 'Shanghai', country: 'China', detail: 'Principal hub marítimo & aéreo — Corredor China–Brasil (+333 mil TEUs/ano)' },
      { name: 'Shenzhen', country: 'China', detail: 'Polo tecnológico e exportação sul-chinesa' },
      { name: 'Guangzhou', country: 'China', detail: 'Delta do Rio das Pérolas' },
      { name: 'Ningbo', country: 'China', detail: 'Terminal portuário de águas profundas' },
      { name: 'Qingdao', country: 'China', detail: 'Norte da China · FCL & LCL' },
      { name: 'Tianjin', country: 'China', detail: 'Corredor industrial Pequim–Tianjin' },
      { name: 'Xiamen', country: 'China', detail: 'Costa sudeste chinesa' },
      { name: 'Chongqing', country: 'China', detail: 'Hub multimodal oeste chinês' },
      { name: 'Hong Kong', country: 'Hong Kong', detail: 'Centro aéreo IATA e consolidação asiática' },
      { name: 'Taipei', country: 'Taiwan', detail: 'Certificação AEO · Semicondutores & Tech' },
    ],
  },
  {
    id: 'india',
    label: 'Índia',
    count: '14 Unidades',
    hubCoordinates: '28.6139° N / 77.2090° E',
    mapX: 69,
    mapY: 48,
    cities: [
      { name: 'New Delhi (Corporate)', country: 'Índia', detail: 'Nova sede inaugurada em 2025 · +91 11 4528 4000 · GPTW & OEA' },
      { name: 'Mumbai', country: 'Índia', detail: 'Corredor Nhava Sheva · Farma GDP & Químicos' },
      { name: 'Chennai', country: 'Índia', detail: 'Hub automotivo e costa leste' },
      { name: 'Kolkata', country: 'Índia', detail: 'Portal leste indiano' },
      { name: 'Bangalore (2 unidades)', country: 'Índia', detail: 'Polo de tecnologia e cargas sensíveis' },
      { name: 'Ahmedabad', country: 'Índia', detail: 'Polo farmacêutico e químico de Gujarat' },
      { name: 'Pune', country: 'Índia', detail: 'Manufatura e autopeças' },
      { name: 'Hyderabad', country: 'Índia', detail: 'Hub Pharma & Life Sciences' },
      { name: 'Mundra & Gandhidham', country: 'Índia', detail: 'Acesso direto ao maior porto privado da Índia' },
      { name: 'Ludhiana · Jaipur · Agra · Jamshedpur', country: 'Índia', detail: 'Cobertura industrial interiorana' },
    ],
  },
  {
    id: 'europa-americas',
    label: 'Europa & Américas',
    count: '6 Escritórios',
    hubCoordinates: '50.0379° N / 8.5622° E',
    mapX: 50,
    mapY: 31,
    cities: [
      { name: 'Frankfurt (Pharma Hub)', country: 'Alemanha', detail: '1.000 m² · <10 min FRA · 15°C até -80°C · GDP, AEO & EUR.1' },
      { name: 'Hamburgo', country: 'Alemanha', detail: 'Gateway marítimo do Norte da Europa' },
      { name: 'Miami (Doral, FL)', country: 'Estados Unidos', detail: 'Certificado CTPAT & IATA · Conexão Américas' },
      { name: 'Santiago', country: 'Chile', detail: 'Cone Sul & corredor Pacífico' },
      { name: 'Guayaquil', country: 'Equador', detail: 'Certificação BASC & operação portuária' },
      { name: 'Quito', country: 'Equador', detail: 'Operações aéreas IATA & perecíveis' },
    ],
  },
  {
    id: 'asia-oriente',
    label: 'Sudeste Asiático & Dubai',
    count: '6 Escritórios',
    hubCoordinates: '25.2048° N / 55.2708° E',
    mapX: 76,
    mapY: 54,
    cities: [
      { name: 'Ho Chi Minh', country: 'Vietnã', detail: 'IATA · Manufatura, têxtil e eletrônicos' },
      { name: 'Hanoi', country: 'Vietnã', detail: 'Polo industrial norte-vietnamita' },
      { name: 'Seoul', country: 'Coreia do Sul', detail: 'Tecnologia, automotivo e química fina' },
      { name: 'Dhaka', country: 'Bangladesh', detail: 'Consolidação têxtil e aéreo' },
      { name: 'Chittagong', country: 'Bangladesh', detail: 'Gateway portuário principal' },
      { name: 'Dubai (DIP 1)', country: 'Emirados Árabes', detail: 'Hub intercontinental Oriente Médio–África–Ásia' },
    ],
  },
];

export const MARITIME_CORRIDORS: MaritimeCorridor[] = [
  {
    id: 'sha-ssz',
    origin: 'Shanghai / Ningbo',
    originCode: 'CNSHA',
    destination: 'Santos / Paranaguá',
    destinationCode: 'BRSSZ',
    service: 'Corredor Principal China–Brasil',
    frequency: 'Saídas semanais FCL & LCL próprio',
    transitWindow: '32–38 dias (referência de rota)',
    modes: ['FCL', 'LCL Próprio', 'eHBL'],
    highlight: 'Rota líder da Asia Shipping com +333 mil TEUs movimentados ao ano.',
  },
  {
    id: 'szx-itj',
    origin: 'Shenzhen / Hong Kong',
    originCode: 'CNSZX',
    destination: 'Itajaí / Navegantes',
    destinationCode: 'BRITJ',
    service: 'Sul da China → Sul do Brasil',
    frequency: 'Saídas semanais diretas e transbordo otimizado',
    transitWindow: '30–36 dias (referência de rota)',
    modes: ['FCL', 'LCL', 'Eletrônicos'],
    highlight: 'Operação própria nas duas pontas com consolidação semanal dedicada.',
  },
  {
    id: 'nsa-ssz',
    origin: 'Nhava Sheva / Mundra',
    originCode: 'INNSA',
    destination: 'Santos / Suape',
    destinationCode: 'BRSSZ',
    service: 'Corredor Estratégico Índia–Brasil',
    frequency: 'Saídas semanais · 14 unidades na Índia',
    transitWindow: '28–35 dias (referência de rota)',
    modes: ['FCL', 'Farma GDP', 'Químicos'],
    highlight: 'Segundo maior corredor da companhia, com estrutura AEO nas duas pontas.',
  },
  {
    id: 'ham-ssz',
    origin: 'Hamburgo / Frankfurt',
    originCode: 'DEHAM',
    destination: 'Santos / Guarulhos',
    destinationCode: 'BRGRU',
    service: 'Corredor Europa–Brasil & Pharma Hub',
    frequency: 'Saídas marítimas semanais + voos diários FRA',
    transitWindow: 'Mar 18–23d · Aéreo 24–48h',
    modes: ['Pharma -80°C', 'EUR.1', 'FCL/Aéreo'],
    highlight: 'Integração direta com o Frankfurt Pharma Hub (<10 min de FRA CargoCity).',
  },
  {
    id: 'mia-mao',
    origin: 'Miami / EUA',
    originCode: 'USMIA',
    destination: 'Manaus / Santos',
    destinationCode: 'BRMAO',
    service: 'Corredor América do Norte–Brasil',
    frequency: 'Voos frequentes & consolidação semanal',
    transitWindow: 'Aéreo 24–72h · Mar 16–22d',
    modes: ['CTPAT', 'IATA', 'Part Charter'],
    highlight: 'Operação certificada CTPAT e IATA para cargas de alto valor agregado.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    code: 'ISO 27001',
    title: 'ISO/IEC 27001:2022',
    scope: 'Segurança da Informação certificada no Brasil',
    category: 'seguranca',
  },
  {
    code: 'OEA · AEO',
    title: 'Operador Econômico Autorizado',
    scope: 'Certificação ativa no Brasil, Taiwan e Índia',
    category: 'aduana',
  },
  {
    code: 'CTPAT',
    title: 'U.S. Customs CTPAT',
    scope: 'Segurança na cadeia de suprimentos renovada em Miami',
    category: 'aduana',
  },
  {
    code: 'SELO OURO',
    title: 'Maturidade Compliance (beCompliance)',
    scope: 'Pacto Brasil CGU · Empresa Limpa ONU/OCDE · Ibracem',
    category: 'compliance',
  },
  {
    code: 'GDP PHARMA',
    title: 'Good Distribution Practice',
    scope: 'Frankfurt Pharma Hub (-80°C) e Índia · Alinhado ANVISA',
    category: 'qualidade',
  },
  {
    code: 'IATA',
    title: 'Agente Credenciado IATA',
    scope: 'China, Hong Kong, Brasil, EUA, Vietnã, Índia e Equador',
    category: 'qualidade',
  },
  {
    code: 'CARBON FREE',
    title: 'Compensação & Redução CO2',
    scope: '1.000 árvores nativas SOS Mata Atlântica · -400kg CO2 Certify',
    category: 'ambiental',
  },
  {
    code: 'GPTW 2026',
    title: 'Great Place to Work',
    scope: 'Certificada no Brasil e na Índia · Selo Gupy Transparência',
    category: 'compliance',
  },
  {
    code: 'WCA & D&B',
    title: 'WCAworld & Dun & Bradstreet',
    scope: 'Proteção financeira global e solidez corporativa auditada',
    category: 'seguranca',
  },
  {
    code: 'ANTT · DTA',
    title: 'OTM Multimodal & DTA Receita',
    scope: 'Habilitação multimodal e trânsito aduaneiro nacional',
    category: 'aduana',
  },
  {
    code: 'BASC',
    title: 'Coalizão Anticontrabando BASC',
    scope: 'Conformidade e segurança operacional no Equador',
    category: 'seguranca',
  },
  {
    code: 'CONTROLADOS',
    title: 'Exército, Polícia Federal & Civil',
    scope: 'CR nº 998949 · Alvará nº 0067-2026 para cargas químicas controladas',
    category: 'aduana',
  },
];

export const MILESTONE_CARDS: MilestoneCard[] = [
  {
    id: 'top-38',
    category: 'RANKING GLOBAL · 2026',
    date: 'MAI 2026',
    title: '38ª Maior Ocean Freight Forwarder do Mundo',
    summary:
      'Pela Transport Topics, a Asia Shipping mantém-se como a única multinacional brasileira e latino-americana no Top 40 mundial, com 501.842 TEUs embarcados.',
    metric: '501.842 TEUs · TOP 38',
    imageSrc: './media/images/global-corridor-asia.jpg',
    imageAlt: 'Navio porta-contêineres navegando no corredor Ásia–Brasil ao entardecer',
  },
  {
    id: 'pharma-hub',
    category: 'EXPANSÃO EUROPEIA · 2026',
    date: 'ABR 2026',
    title: 'Frankfurt Pharma Hub com Cadeia Fria até -80°C',
    summary:
      'Estrutura de 1.000 m² e mais de 1.000 posições palete a menos de 10 minutos de FRA CargoCity South, unindo GDP, AEO, ANVISA e emissão de EUR.1.',
    metric: '15°C A -80°C · GDP',
    imageSrc: './media/images/pharma-hub-frankfurt.jpg',
    imageAlt: 'Corredor refrigerado de alta precisão no Frankfurt Pharma Hub',
  },
  {
    id: 'mata-atlantica',
    category: 'ESG & DESCARBONIZAÇÃO',
    date: 'RELATÓRIO ESG',
    title: 'Carbon Free & 1.000 Árvores na Mata Atlântica',
    summary:
      'Compensação ambiental com a SOS Mata Atlântica, operações paperless via eHBL e Certify (-400 kg CO2) e relatórios anuais ESG auditáveis de 2024 e 2025.',
    metric: '1.000 ÁRVORES · CO2',
    imageSrc: './media/images/esg-mata-atlantica.jpg',
    imageAlt: 'Vista aérea da Mata Atlântica encontrando o oceano ao amanhecer',
  },
  {
    id: 'ia-comex',
    category: 'INOVAÇÃO & IA',
    date: 'DEZ 2025',
    title: 'IA Automatiza até 93% dos Documentos de Comex',
    summary:
      'A sinergia entre Asia Shipping e Dati elimina gargalos manuais de digitação, prepara operações para a DUIMP e entrega previsibilidade em tempo real.',
    metric: '93% AUTOMAÇÃO IA',
    imageSrc: './media/images/tech-control-tower.jpg',
    imageAlt: 'Torre de controle com painéis de dados e rotas marítimas globais',
  },
  {
    id: '30-anos',
    category: 'LEGADO · 1996–2026',
    date: 'ABR 2026',
    title: '30 Anos — Na Voz de Quem Constrói',
    summary:
      'Três décadas lideradas por gente de verdade: +1.200 colaboradores, GPTW Brasil & Índia, nova sede em Nova Délhi e 1,6 mil participantes no Perxpectivas Comex.',
    metric: '30 ANOS · +1.200 PESSOAS',
    imageSrc: './media/images/flanked-bridge-ops.jpg',
    imageAlt: 'Especialistas de logística marítima na ponte de comando ao entardecer',
  },
  {
    id: 'carga-projeto-card',
    category: 'ENGENHARIA ESPECIAL',
    date: 'SETORES CRÍTICOS',
    title: 'Carga Projeto, Transição Energética & EVs',
    summary:
      'Do transporte de maquinário superdimensionado e energia limpa à importação de veículos elétricos, semicondutores e produtos controlados.',
    metric: 'ENGENHARIA TURNKEY',
    imageSrc: './media/images/cargo-project-deck.jpg',
    imageAlt: 'Guindaste marítimo de carga pesada contra céu azul profundo',
  },
];

export const CONTACT_REGIONS = [
  'Brasil',
  'China',
  'Índia',
  'Alemanha',
  'Estados Unidos',
  'Hong Kong',
  'Taiwan',
  'Vietnã',
  'Coreia do Sul',
  'Bangladesh',
  'Chile',
  'Equador',
];

export const OFFICIAL_LANGUAGES = [
  'Português',
  'English',
  'Español',
  'Deutsch',
  'Tiếng Việt',
  'বাংলা',
  '한국인',
  '中文 (繁體)',
  '中文 (简体)',
];

export const MENU_SECTIONS = [
  {
    num: '01',
    title: 'Soluções',
    previewImage: './media/images/flanked-port-dusk.jpg',
    previewCaption: 'MAR · AR · ESTRADAS · CARGA PROJETO · ADUANEIRO',
    href: '#solucoes',
    children: [
      { label: 'Marítimo (FCL, LCL & Cabotagem)', href: '#solucoes', slideId: 'maritimo' },
      { label: 'Aéreo & Part Charter', href: '#solucoes', slideId: 'aereo' },
      { label: 'Rodoviário & Terminais', href: '#solucoes', slideId: 'rodoviario' },
      { label: 'Carga Projeto & Engenharia', href: '#solucoes', slideId: 'carga-projeto' },
      { label: 'Frankfurt Pharma Hub (-80°C)', href: '#pharma-hub', slideId: 'pharma-hub' },
      { label: 'Desembaraço Aduaneiro & Seguro', href: '#solucoes', slideId: 'aduaneiro' },
    ],
  },
  {
    num: '02',
    title: 'Tecnologia & Plataformas',
    previewImage: './media/images/tech-control-tower.jpg',
    previewCaption: 'AS TRACKING 2.0 · DATI IA · WAVEBL eHBL · HÓRUS',
    href: '#tecnologia',
    children: [
      { label: 'AS Tracking 2.0 & API de Rastreio', href: '#tecnologia', techId: 'astracking' },
      { label: 'Dati — IA em Comex (93%) & DUIMP', href: '#tecnologia', techId: 'dati' },
      { label: 'WaveBL — BL Digital (eHBL)', href: '#tecnologia', techId: 'wavebl' },
      { label: 'Hórus Logística & Armazenagem', href: '#tecnologia', techId: 'horus' },
    ],
  },
  {
    num: '03',
    title: 'Rotas & Programação',
    previewImage: './media/images/global-corridor-asia.jpg',
    previewCaption: '45 ESCRITÓRIOS · CORREDOR CHINA–BRASIL · NAVIOS',
    href: '#corredores',
  },
  {
    num: '04',
    title: 'A Empresa',
    previewImage: './media/images/esg-mata-atlantica.jpg',
    previewCaption: '30 ANOS · CERTIFICAÇÕES · COMPLIANCE · ESG',
    href: '#certificacoes',
    children: [
      { label: 'Sobre Nós · 30 Anos de História', href: '#posicionamento' },
      { label: 'Certificações & Habilitações', href: '#certificacoes' },
      { label: 'Compliance & Canal de Ética', href: '#certificacoes' },
      { label: 'ESG & Relatórios Anuais', href: '#esg-imprensa' },
    ],
  },
  {
    num: '05',
    title: 'Imprensa & Marcos',
    previewImage: './media/images/air-cargo-tarmac.jpg',
    previewCaption: 'TOP 38 MUNDIAL · PHARMA HUB · PERXPECTIVAS COMEX',
    href: '#esg-imprensa',
  },
];
