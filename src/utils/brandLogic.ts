export interface WhatsAppChannel {
  id: string;
  label: string;
  displayPhone: string;
  phoneRaw: string;
  waDirectUrl: string;
  waBioShortUrl: string;
  channelType: 'whatsapp_official';
}

export type LookbookFilterKey =
  | 'todos'
  | 'realismo'
  | 'femininas'
  | 'colorido'
  | 'coberturas'
  | 'fe';

export type StudioModalId =
  | 'realismo'
  | 'coberturas'
  | 'femininas-colorido'
  | 'studio';

export type QuoteServiceType = 'tattoo' | 'cobertura' | 'fechamento';

export interface LookbookFilterTab {
  key: LookbookFilterKey;
  label: string;
}

export interface CuratedHighlightItem {
  id: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  categoryTag: string;
  filterTags: LookbookFilterKey[];
  imageSrc: string;
  imageObjectPosition?: string;
  guideModalTarget: StudioModalId;
  whatsappPrompt: string;
}

export interface ReelVideoItem {
  id: string;
  shortcode: string;
  title: string;
  shortTitle: string;
  category: string;
  captionSummary: string;
  videoSrc: string;
  thumbnailSrc: string;
  thumbnailPosition?: string;
  instagramReelUrl: string;
  whatsappPrompt: string;
  isEvergreen: boolean;
}

export interface StudioModalGalleryImage {
  src: string;
  label: string;
  objectPosition?: string;
}

export interface StudioModalStep {
  step: string;
  title: string;
  detail: string;
}

export interface StudioModalContent {
  id: StudioModalId;
  shortLabel: string;
  badgeText: string;
  title: string;
  subtitle: string;
  galleryImages: StudioModalGalleryImage[];
  beforeAfterPair?: {
    beforeSrc: string;
    afterSrc: string;
    beforeLabel: string;
    afterLabel: string;
    caption: string;
  };
  linkedReelShortcode?: string;
  stepsTitle?: string;
  steps?: StudioModalStep[];
  cards: {
    title: string;
    detail: string;
  }[];
  importantNote?: string;
  whatsappPrompt: string;
  whatsappCtaLabel: string;
}

export interface GoogleReviewItem {
  id: string;
  author: string;
  badge: string;
  stars: 5;
  timeAgo: string;
  text: string;
  avatarSrc: string | null;
}

export interface StudioFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface QuoteServiceOption {
  id: QuoteServiceType;
  label: string;
  artistLabel: string;
  helperText: string;
}

export interface QuoteDraftInput {
  service: QuoteServiceType;
  styleLabel: string;
  bodyRegion: string;
  sizeLabel: string;
  hasReferencePhoto: boolean;
  customNotes?: string;
}

export interface StudioOpenStatus {
  isOpen: boolean;
  dayOfWeek: number;
  statusLabel: string;
  shortBadge: string;
}

export const BRAND_PROFILE = {
  brandName: 'André Lima Tattoo',
  tagline: 'Tatuador premiado em 1º lugar · Bertioga',
  awardLabel: '1º Lugar · Melhores do Ano 2026',
  awardSource: 'Alfa Pesquisas · Bertioga/SP',
  stylesSummary: 'Realismo · Black & Grey · Colorido · Coberturas',
  cityState: 'Bertioga - SP',
  neighborhood: 'Centro',
  addressFull: 'R. Luiz Pereira de Campos, 281 A - Centro, Bertioga - SP, 11250-117',
  addressShort: 'R. Luiz Pereira de Campos, 281 A · Centro',
  plusCode: '5V46+2F Centro, Bertioga - SP',
  instagramHandle: '@andre_lima_tattoo',
  instagramFollowersLabel: '9,5 mil seguidores · 1.417 posts',
  instagramUrl: 'https://www.instagram.com/andre_lima_tattoo/',
  threadsUrl: 'https://www.threads.net/@andre_lima_tattoo',
  googleMapsUrl:
    'https://www.google.com/maps/place/Andr%C3%A9+Lima+Tattoo/@-23.8449611,-46.1387586,17z/data=!3m1!4b1!4m6!3m5!1s0x94cdfdf8074aa397:0xb66d3507a9151af7!8m2!3d-23.8449611!4d-46.1387586!16s%2Fg%2F11gjxkw833?hl=pt-BR',
  rating: '4,9',
  reviewsCount: 72,
  reviewsSummaryLabel: '72 avaliações verificadas no Google',
  heroPortraitUrl: '/images/andre-lima-portrait.jpg',
  profileAvatarUrl: '/images/logo-perfil-andre.jpg',
  awardPhotoUrl: '/images/premio-melhores-2026.webp',
  sessionPhotoUrl: '/images/sessao-pb-estudio.webp',
  stencilProcessUrl: '/images/processo-decalque-rosas.webp',
  coverupBeforeUrl: '/images/cobertura-espartano-antes.webp',
  coverupAfterUrl: '/images/destaque-19-espartano-cobertura.webp',
} as const;

export const WHATSAPP_CHANNELS: WhatsAppChannel[] = [
  {
    id: 'whatsapp-principal',
    label: 'Agendamentos & Orçamentos',
    displayPhone: '(13) 99755-3946',
    phoneRaw: '5513997553946',
    waDirectUrl: 'https://wa.me/5513997553946',
    waBioShortUrl: 'https://wa.me/message/DLNMNABAHNR3F1',
    channelType: 'whatsapp_official',
  },
];

export const STORE_HOURS = {
  compactSchedule: 'Seg–Sex 9h–20h · Sáb 9h–17h · Dom fechado',
  holidayNote: 'Feriados podem ter horário diferenciado — confirme no WhatsApp.',
  weekdayOpenMin: 9 * 60,
  weekdayCloseMin: 20 * 60,
  saturdayOpenMin: 9 * 60,
  saturdayCloseMin: 17 * 60,
} as const;

export const LOOKBOOK_FILTERS: LookbookFilterTab[] = [
  { key: 'todos', label: 'Todos' },
  { key: 'realismo', label: 'Realismo & P&B' },
  { key: 'femininas', label: 'Femininas' },
  { key: 'colorido', label: 'Colorido' },
  { key: 'coberturas', label: 'Coberturas' },
  { key: 'fe', label: 'Fé & Religiosas' },
];

export const CURATED_HIGHLIGHTS: CuratedHighlightItem[] = [
  {
    id: 'cristo-olho-azul-mao',
    title: 'Cristo Olho Azul, Calvário & Sagrado Coração',
    shortTitle: 'Cristo & Coração',
    subtitle: 'Fechamento de antebraço até a mão com olhar azul intenso, três cruzes e Sagrado Coração em Black & Grey.',
    categoryTag: 'Religiosa P&B',
    filterTags: ['fe', 'realismo'],
    imageSrc: '/images/destaque-56-cristo-olho-azul-mao.webp',
    imageObjectPosition: '50% 42%',
    guideModalTarget: 'realismo',
    whatsappPrompt:
      'Olá André! Vi a tattoo de Cristo com Olho Azul, Cruzes e Sagrado Coração na mão e gostaria de pedir um orçamento.',
  },
  {
    id: 'onca-realismo-ombro',
    title: 'Onça Realismo Black & Grey no Ombro',
    shortTitle: 'Onça Realismo',
    subtitle: 'Textura de pelagem, contraste profundo e olhar realista em Preto & Cinza.',
    categoryTag: 'Realismo P&B',
    filterTags: ['realismo'],
    imageSrc: '/images/destaque-01-onca-realismo.webp',
    imageObjectPosition: '50% 34%',
    guideModalTarget: 'realismo',
    whatsappPrompt:
      'Olá André! Vi a tattoo da Onça em Realismo Preto & Cinza no seu catálogo e gostaria de pedir um orçamento.',
  },
  {
    id: 'espartano-cobertura-brasa',
    title: 'Cobertura Guerreiro Espartano com Brasa',
    shortTitle: 'Cobertura Espartano',
    subtitle: 'Cover-up completo em perna unindo Preto & Cinza metálico e destaque em vermelho brasa.',
    categoryTag: 'Cover-up',
    filterTags: ['coberturas', 'colorido'],
    imageSrc: '/images/destaque-19-espartano-cobertura.webp',
    imageObjectPosition: '50% 38%',
    guideModalTarget: 'coberturas',
    whatsappPrompt:
      'Olá André! Vi a cobertura do Guerreiro Espartano no seu catálogo e queria avaliar uma cobertura (cover-up).',
  },
  {
    id: 'rosas-braco-feminina',
    title: 'Rosas Sombreadas no Braço',
    shortTitle: 'Rosas Sombreadas',
    subtitle: 'Composição floral feminina em Black & Grey acompanhando a anatomia do ombro e braço.',
    categoryTag: 'Feminina Floral',
    filterTags: ['femininas'],
    imageSrc: '/images/destaque-10-rosas-braco.webp',
    imageObjectPosition: '50% 34%',
    guideModalTarget: 'femininas-colorido',
    whatsappPrompt:
      'Olá André! Gostei muito das Rosas Sombreadas no braço e quero orçar uma tattoo floral parecida.',
  },
  {
    id: 'oriental-foo-dog-colorido',
    title: 'Foo Dog Oriental Colorido no Peito',
    shortTitle: 'Oriental Colorido',
    subtitle: 'Saturação sólida em turquesa, dourado e brasa laranja com contornos firmes.',
    categoryTag: 'Colorido',
    filterTags: ['colorido'],
    imageSrc: '/images/destaque-16-oriental-colorido.webp',
    imageObjectPosition: '50% 42%',
    guideModalTarget: 'femininas-colorido',
    whatsappPrompt:
      'Olá André! Vi o trabalho Oriental Colorido no seu catálogo e quero pedir um orçamento em cores.',
  },
  {
    id: 'lobo-realismo-antebraco',
    title: 'Lobo Realismo & Floresta no Antebraço',
    shortTitle: 'Lobo Realismo',
    subtitle: 'Composição dupla com olhar dourado sutil e paisagem sombreada até o punho.',
    categoryTag: 'Realismo P&B',
    filterTags: ['realismo'],
    imageSrc: '/images/destaque-02-lobo-realismo.webp',
    imageObjectPosition: '50% 38%',
    guideModalTarget: 'realismo',
    whatsappPrompt:
      'Olá André! Vi a tattoo do Lobo Realismo no antebraço e gostaria de fazer um orçamento.',
  },
  {
    id: 'floral-caligrafia-costas',
    title: 'Floral Orgânico & Caligrafia nas Costas',
    shortTitle: 'Floral nas Costas',
    subtitle: 'Projeto delicado acompanhando o movimento natural da coluna com frase central.',
    categoryTag: 'Feminina Delicada',
    filterTags: ['femininas'],
    imageSrc: '/images/destaque-15-floral-costas.webp',
    imageObjectPosition: '50% 40%',
    guideModalTarget: 'femininas-colorido',
    whatsappPrompt:
      'Olá André! Amei o projeto floral com caligrafia nas costas e quero orçar uma tattoo feminina.',
  },
  {
    id: 'ceifador-caveira-azul',
    title: 'Ceifador & Caveira Olhos Azuis',
    shortTitle: 'Ceifador & Caveira',
    subtitle: 'Black & Grey sombrio com destaque elétrico em azul gelo no antebraço.',
    categoryTag: 'Colorido & P&B',
    filterTags: ['realismo', 'colorido'],
    imageSrc: '/images/destaque-53-ceifador-caveira-azul.webp',
    imageObjectPosition: '50% 40%',
    guideModalTarget: 'realismo',
    whatsappPrompt:
      'Olá André! Vi a tattoo do Ceifador com Caveira e olhos azuis e quero pedir um orçamento.',
  },
  {
    id: 'pomba-oracao-fe',
    title: 'Pomba, Mãos em Oração & Cruz',
    shortTitle: 'Fé & Oração',
    subtitle: 'Fechamento de antebraço em Black & Grey com raios de luz e sombreado limpo.',
    categoryTag: 'Religiosa P&B',
    filterTags: ['fe', 'realismo'],
    imageSrc: '/images/destaque-20-pomba-oracao-fe.webp',
    imageObjectPosition: '50% 45%',
    guideModalTarget: 'realismo',
    whatsappPrompt:
      'Olá André! Vi a tattoo de Pomba, Mãos em Oração e Cruz no antebraço e quero pedir um orçamento.',
  },
  {
    id: 'surrealismo-peito-pb',
    title: 'Surrealismo & Caveira no Peito',
    shortTitle: 'Surrealismo Peito',
    subtitle: 'Sombreamento denso e camadas realistas integradas ao peitoral em Black & Grey.',
    categoryTag: 'Realismo P&B',
    filterTags: ['realismo'],
    imageSrc: '/images/destaque-03-surrealismo-peito.webp',
    imageObjectPosition: '50% 40%',
    guideModalTarget: 'realismo',
    whatsappPrompt:
      'Olá André! Vi a tattoo de Realismo Surrealista no peito e gostaria de saber sobre orçamento.',
  },
  {
    id: 'lobo-floral-feminino-braco',
    title: 'Lobo & Flores Sombreadas no Braço',
    shortTitle: 'Lobo & Flores',
    subtitle: 'Fusão delicada entre força do lobo realista e folhagens florais femininas.',
    categoryTag: 'Feminina & Realismo',
    filterTags: ['femininas', 'realismo'],
    imageSrc: '/images/destaque-50-lobo-floral-feminino.webp',
    imageObjectPosition: '50% 38%',
    guideModalTarget: 'femininas-colorido',
    whatsappPrompt:
      'Olá André! Vi a tattoo de Lobo com Flores no braço e quero pedir um orçamento.',
  },
  {
    id: 'fenix-colorida-fogo',
    title: 'Fênix Colorida em Chamas',
    shortTitle: 'Fênix Colorida',
    subtitle: 'Vermelho, laranja, amarelo e detalhes esmeralda em composição vertical vibrante.',
    categoryTag: 'Colorido',
    filterTags: ['colorido'],
    imageSrc: '/images/destaque-41-fenix-colorida-fogo.webp',
    imageObjectPosition: '50% 45%',
    guideModalTarget: 'femininas-colorido',
    whatsappPrompt:
      'Olá André! Vi a Fênix Colorida no seu catálogo e gostaria de orçar uma arte em cores.',
  },
  {
    id: 'polvo-costela-blackwork',
    title: 'Polvo Blackwork Sombreado na Costela',
    shortTitle: 'Polvo na Costela',
    subtitle: 'Movimento fluido de tentáculos desenhados sob medida para a silhueta lateral.',
    categoryTag: 'Feminina P&B',
    filterTags: ['femininas'],
    imageSrc: '/images/destaque-11-polvo-costela.webp',
    imageObjectPosition: '50% 48%',
    guideModalTarget: 'femininas-colorido',
    whatsappPrompt:
      'Olá André! Vi o Polvo sombreado na costela e gostaria de fazer um orçamento.',
  },
  {
    id: 'cristo-leao-fe-perna',
    title: 'Cristo & Leão — Fé em Deus na Perna',
    shortTitle: 'Cristo & Leão',
    subtitle: 'Composição religiosa marcante com lettering clássico e sombreado em Black & Grey.',
    categoryTag: 'Religiosa P&B',
    filterTags: ['fe', 'realismo'],
    imageSrc: '/images/destaque-32-cristo-leao-fe.webp',
    imageObjectPosition: '50% 42%',
    guideModalTarget: 'realismo',
    whatsappPrompt:
      'Olá André! Vi a tattoo de Cristo e Leão na perna e quero pedir um orçamento.',
  },
  {
    id: 'andorinha-flores-cobertura',
    title: 'Cobertura Andorinha & Flores no Ombro',
    shortTitle: 'Cover-up Andorinha',
    subtitle: 'Cobertura delicada com plumagem sombreada e pétalas suaves integradas ao ombro.',
    categoryTag: 'Cover-up Feminino',
    filterTags: ['coberturas', 'femininas'],
    imageSrc: '/images/destaque-23-andorinha-cobertura.webp',
    imageObjectPosition: '52% 46%',
    guideModalTarget: 'coberturas',
    whatsappPrompt:
      'Olá André! Vi a cobertura feminina com andorinha e flores no ombro e gostaria de avaliar minha tattoo antiga.',
  },
  {
    id: 'aguia-pb-braco',
    title: 'Águia Realismo em Fechamento de Braço',
    shortTitle: 'Águia Black & Grey',
    subtitle: 'Penas em contraste alto e leitura firme acompanhando toda a curva do ombro.',
    categoryTag: 'Realismo P&B',
    filterTags: ['realismo'],
    imageSrc: '/images/destaque-51-aguia-pb-braco.webp',
    imageObjectPosition: '50% 35%',
    guideModalTarget: 'realismo',
    whatsappPrompt:
      'Olá André! Vi a Águia em Black & Grey no braço e gostaria de pedir um orçamento.',
  },
  {
    id: 'mandala-ornamental-antebraco',
    title: 'Mandala Ornamental no Antebraço',
    shortTitle: 'Mandala Ornamental',
    subtitle: 'Simetria precisa com rendado, pontilhismo e acabamento fino até o pulso.',
    categoryTag: 'Ornamental',
    filterTags: ['femininas'],
    imageSrc: '/images/destaque-12-mandala-ornamental.webp',
    imageObjectPosition: '50% 46%',
    guideModalTarget: 'femininas-colorido',
    whatsappPrompt:
      'Olá André! Amei a Mandala Ornamental no antebraço e quero saber valores para um projeto parecido.',
  },
  {
    id: 'caveira-vermelha-canela',
    title: 'Caveira Olhos Vermelhos na Canela',
    shortTitle: 'Caveira na Canela',
    subtitle: 'Realismo sombrio com aura profunda e toque intenso de vermelho nas órbitas.',
    categoryTag: 'Colorido & P&B',
    filterTags: ['colorido', 'realismo'],
    imageSrc: '/images/destaque-29-caveira-vermelha-canela.webp',
    imageObjectPosition: '50% 45%',
    guideModalTarget: 'realismo',
    whatsappPrompt:
      'Olá André! Vi a tattoo da Caveira com olhos vermelhos na canela e queria pedir orçamento.',
  },
  {
    id: 'tres-faces-antebraco',
    title: 'Três Faces em Realismo Black & Grey',
    shortTitle: 'Três Faces P&B',
    subtitle: 'Expressão dramática com contrastes suaves e destaque de luz branca no antebraço.',
    categoryTag: 'Realismo P&B',
    filterTags: ['realismo'],
    imageSrc: '/images/destaque-04-tres-faces-pb.webp',
    imageObjectPosition: '50% 34%',
    guideModalTarget: 'realismo',
    whatsappPrompt:
      'Olá André! Gostei da tattoo das Três Faces em Preto & Cinza e quero pedir um orçamento.',
  },
  {
    id: 'goku-ssj-blue-colorido',
    title: 'Goku Super Saiyajin Blue Colorido',
    shortTitle: 'Goku Colorido',
    subtitle: 'Degradê ciano e aura carmim em arte geek/anime com preenchimento vibrante.',
    categoryTag: 'Colorido & Geek',
    filterTags: ['colorido'],
    imageSrc: '/images/destaque-17-goku-colorido.webp',
    imageObjectPosition: '50% 42%',
    guideModalTarget: 'femininas-colorido',
    whatsappPrompt:
      'Olá André! Vi a tattoo colorida do Goku no seu catálogo e queria orçar uma arte colorida.',
  },
  {
    id: 'poseidon-polvo-fechamento',
    title: 'Fechamento de Perna — Poseidon & Polvo',
    shortTitle: 'Poseidon & Polvo',
    subtitle: 'Mitologia marítima em fechamento de perna com textura de pedra e profundidade.',
    categoryTag: 'Fechamento',
    filterTags: ['realismo'],
    imageSrc: '/images/destaque-05-poseidon-polvo.webp',
    imageObjectPosition: '50% 42%',
    guideModalTarget: 'realismo',
    whatsappPrompt:
      'Olá André! Vi o fechamento de perna com Poseidon e Polvo e quero conversar sobre um projeto de fechamento.',
  },
  {
    id: 'floral-fineline-costela',
    title: 'Floral Fineline Delicado na Costela',
    shortTitle: 'Floral Fineline',
    subtitle: 'Traços leves, folhagem fluida e rastelado delicado acompanhando o contorno.',
    categoryTag: 'Fineline',
    filterTags: ['femininas'],
    imageSrc: '/images/destaque-13-floral-fineline.webp',
    imageObjectPosition: '50% 48%',
    guideModalTarget: 'femininas-colorido',
    whatsappPrompt:
      'Olá André! Vi o Floral Fineline na costela e quero orçar uma tatuagem delicada.',
  },
  {
    id: 'lobo-canela-cobertura',
    title: 'Cobertura Lobo & Lua na Perna',
    shortTitle: 'Cover-up Lobo',
    subtitle: 'Transformação de tatuagem antiga em lobo realista com floresta e lua cheia.',
    categoryTag: 'Cover-up',
    filterTags: ['coberturas'],
    imageSrc: '/images/destaque-24-lobo-cobertura.webp',
    imageObjectPosition: '50% 42%',
    guideModalTarget: 'coberturas',
    whatsappPrompt:
      'Olá André! Vi a cobertura com Lobo na perna e quero enviar foto da minha tattoo para orçamento de cobertura.',
  },
  {
    id: 'oni-geometrica-perna',
    title: 'Máscara Oni & Geometria Sagrada',
    shortTitle: 'Oni Geométrica',
    subtitle: 'Blackwork oriental com mandala superior e flor da vida em canela completa.',
    categoryTag: 'Oriental & P&B',
    filterTags: ['realismo', 'colorido'],
    imageSrc: '/images/destaque-31-oni-geometrica-perna.webp',
    imageObjectPosition: '50% 42%',
    guideModalTarget: 'realismo',
    whatsappPrompt:
      'Olá André! Vi a Máscara Oni com geometria na canela e quero pedir um orçamento.',
  },
  {
    id: 'leoa-rosa-relogio-fechamento',
    title: 'Fechamento Braço — Leoa, Rosa & Relógio',
    shortTitle: 'Fechamento Braço',
    subtitle: 'Harmonia contínua do ombro ao punho em Black & Grey com retratos e flores.',
    categoryTag: 'Fechamento',
    filterTags: ['realismo'],
    imageSrc: '/images/destaque-06-leoa-rosa-relogio.webp',
    imageObjectPosition: '50% 42%',
    guideModalTarget: 'realismo',
    whatsappPrompt:
      'Olá André! Vi o fechamento de braço com rosto, leoa, rosa e relógio e quero pedir orçamento.',
  },
  {
    id: 'mandala-costas-completa',
    title: 'Mandala & Lótus Ornamental nas Costas',
    shortTitle: 'Mandala nas Costas',
    subtitle: 'Peça de grande formato nas costas com simetria, lótus central e rendado fino.',
    categoryTag: 'Ornamental',
    filterTags: ['femininas'],
    imageSrc: '/images/destaque-39-mandala-costas-completa.webp',
    imageObjectPosition: '50% 42%',
    guideModalTarget: 'femininas-colorido',
    whatsappPrompt:
      'Olá André! Vi a Mandala com Lótus nas costas e quero pedir um orçamento.',
  },
  {
    id: 'leao-coroa-cobertura',
    title: 'Cobertura Leão com Coroa no Braço',
    shortTitle: 'Cover-up Leão',
    subtitle: 'Cobertura limpa em Black & Grey usando juba e contraste estrutural no braço.',
    categoryTag: 'Cover-up',
    filterTags: ['coberturas'],
    imageSrc: '/images/destaque-25-leao-cobertura.webp',
    imageObjectPosition: '48% 42%',
    guideModalTarget: 'coberturas',
    whatsappPrompt:
      'Olá André! Vi a cobertura com Leão e Coroa no braço e quero avaliar uma cobertura.',
  },
  {
    id: 'nossa-senhora-aparecida',
    title: 'Nossa Senhora Aparecida com Raios',
    shortTitle: 'N. Sra. Aparecida',
    subtitle: 'Arte sacra em Black & Grey com manto detalhado, coroa e contraste luminoso.',
    categoryTag: 'Religiosa P&B',
    filterTags: ['fe'],
    imageSrc: '/images/destaque-21-nossa-senhora.webp',
    imageObjectPosition: '50% 42%',
    guideModalTarget: 'realismo',
    whatsappPrompt:
      'Olá André! Vi a tattoo de Nossa Senhora Aparecida no seu catálogo e quero pedir um orçamento.',
  },
  {
    id: 'mariposa-peonias-coxa',
    title: 'Mariposa & Peônias na Coxa',
    shortTitle: 'Mariposa & Peônias',
    subtitle: 'Botânica feminina em Preto & Cinza com asas detalhadas e flores abertas.',
    categoryTag: 'Feminina Floral',
    filterTags: ['femininas'],
    imageSrc: '/images/destaque-46-mariposa-peonias-coxa.webp',
    imageObjectPosition: '50% 42%',
    guideModalTarget: 'femininas-colorido',
    whatsappPrompt:
      'Olá André! Adorei a Mariposa com Peônias na coxa e quero orçar uma tattoo floral.',
  },
  {
    id: 'elmo-espartano-braco',
    title: 'Elmo Espartano & Meandro Grego',
    shortTitle: 'Elmo Espartano',
    subtitle: 'Acabamento metálico no elmo e padrão geométrico grego em fechamento de braço.',
    categoryTag: 'Fechamento',
    filterTags: ['realismo'],
    imageSrc: '/images/destaque-33-elmo-espartano-braco.webp',
    imageObjectPosition: '50% 38%',
    guideModalTarget: 'realismo',
    whatsappPrompt:
      'Olá André! Vi o Elmo Espartano no braço e quero pedir um orçamento.',
  },
  {
    id: 'dory-colorida-antebraco',
    title: 'Dory Colorida no Antebraço',
    shortTitle: 'Dory Colorida',
    subtitle: 'Azul vibrante, brilho suave e expressão fiel feita etapa por etapa em cores.',
    categoryTag: 'Colorido',
    filterTags: ['colorido'],
    imageSrc: '/images/destaque-18-dory-colorida.webp',
    imageObjectPosition: '50% 45%',
    guideModalTarget: 'femininas-colorido',
    whatsappPrompt:
      'Olá André! Adorei a tattoo colorida da Dory e gostaria de orçar um personagem colorido.',
  },
  {
    id: 'indigena-cocar-perna',
    title: 'Guerreira Indígena com Cocar',
    shortTitle: 'Guerreira Indígena',
    subtitle: 'Retrato realista de perfil com cocar detalhado em Black & Grey na canela.',
    categoryTag: 'Realismo P&B',
    filterTags: ['realismo'],
    imageSrc: '/images/destaque-36-indigena-cocar-perna.webp',
    imageObjectPosition: '50% 44%',
    guideModalTarget: 'realismo',
    whatsappPrompt:
      'Olá André! Vi a tattoo da Guerreira Indígena com cocar na perna e quero orçar.',
  },
  {
    id: 'espartano-escudo-cruzado',
    title: 'Guerreiro Espartano & Escudo Cruzado',
    shortTitle: 'Guerreiro & Escudo',
    subtitle: 'Fechamento de braço com elmo, capa sombreada e símbolos clássicos.',
    categoryTag: 'Black & Grey',
    filterTags: ['realismo', 'fe'],
    imageSrc: '/images/destaque-26-espartano-escudo.webp',
    imageObjectPosition: '50% 38%',
    guideModalTarget: 'realismo',
    whatsappPrompt:
      'Olá André! Vi o Guerreiro Espartano com Escudo no braço e quero pedir orçamento.',
  },
  {
    id: 'aguia-cobertura-ombro',
    title: 'Cobertura Águia Olho Azul no Ombro',
    shortTitle: 'Cover-up Águia',
    subtitle: 'Cobertura limpa com plumagem densa e foco realista no olhar azul.',
    categoryTag: 'Cover-up',
    filterTags: ['coberturas', 'colorido'],
    imageSrc: '/images/destaque-45-aguia-cobertura.webp',
    imageObjectPosition: '50% 45%',
    guideModalTarget: 'coberturas',
    whatsappPrompt:
      'Olá André! Vi a cobertura com Águia no ombro e quero enviar foto da minha tattoo para avaliação.',
  },
  {
    id: 'cristo-espinhos-braco',
    title: 'Cristo com Coroa de Espinhos',
    shortTitle: 'Cristo Espinhos',
    subtitle: 'Retrato sacro realista em braço completo com cena bíblica ao fundo.',
    categoryTag: 'Religiosa P&B',
    filterTags: ['fe', 'realismo'],
    imageSrc: '/images/destaque-34-cristo-espinhos-braco.webp',
    imageObjectPosition: '50% 38%',
    guideModalTarget: 'realismo',
    whatsappPrompt:
      'Olá André! Vi a tattoo de Cristo com Coroa de Espinhos no braço e quero orçar.',
  },
  {
    id: 'floral-joelho-perna',
    title: 'Composição Floral na Perna',
    shortTitle: 'Floral na Perna',
    subtitle: 'Rosas sombreadas subindo pela canela até o joelho com movimento leve.',
    categoryTag: 'Feminina Floral',
    filterTags: ['femininas'],
    imageSrc: '/images/destaque-28-floral-joelho-perna.webp',
    imageObjectPosition: '50% 45%',
    guideModalTarget: 'femininas-colorido',
    whatsappPrompt:
      'Olá André! Vi a composição floral na perna e quero pedir um orçamento.',
  },
  {
    id: 'fenix-pb-floral',
    title: 'Fênix & Florais em Preto e Cinza',
    shortTitle: 'Fênix Black & Grey',
    subtitle: 'Contraste refinado nas asas e lua suave integrada a flores delicadas.',
    categoryTag: 'Realismo P&B',
    filterTags: ['realismo', 'femininas'],
    imageSrc: '/images/destaque-44-fenix-pb-floral.webp',
    imageObjectPosition: '50% 38%',
    guideModalTarget: 'realismo',
    whatsappPrompt:
      'Olá André! Vi a Fênix em Preto e Cinza com flores e quero pedir orçamento.',
  },
  {
    id: 'leao-tres-cruzes-fe',
    title: 'Leão & Três Cruzes no Braço',
    shortTitle: 'Leão & Cruzes',
    subtitle: 'Homenagem de fé unindo leão realista, calvário e relógio no braço.',
    categoryTag: 'Religiosa P&B',
    filterTags: ['fe', 'realismo'],
    imageSrc: '/images/destaque-54-leao-tres-cruzes-fe.webp',
    imageObjectPosition: '50% 40%',
    guideModalTarget: 'realismo',
    whatsappPrompt:
      'Olá André! Vi a tattoo de Leão com Três Cruzes e gostaria de pedir um orçamento.',
  },
  {
    id: 'lobo-montanhas-braco',
    title: 'Lobo & Montanhas em Fechamento',
    shortTitle: 'Lobo & Montanhas',
    subtitle: 'Fechamento completo de antebraço conectando paisagem alpina e pinheiros.',
    categoryTag: 'Fechamento',
    filterTags: ['realismo'],
    imageSrc: '/images/destaque-55-lobo-montanhas-braco.webp',
    imageObjectPosition: '50% 45%',
    guideModalTarget: 'realismo',
    whatsappPrompt:
      'Olá André! Vi o fechamento com Lobo e Montanhas no braço e quero orçar.',
  },
  {
    id: 'tubarao-realismo-tartaruga',
    title: 'Tubarão & Tartaruga Marinha Realista',
    shortTitle: 'Tubarão Realismo',
    subtitle: 'Cena oceânica dramática em Black & Grey com profundidade e luz solar.',
    categoryTag: 'Realismo P&B',
    filterTags: ['realismo'],
    imageSrc: '/images/destaque-42-tubarao-realismo.webp',
    imageObjectPosition: '50% 42%',
    guideModalTarget: 'realismo',
    whatsappPrompt:
      'Olá André! Vi a tattoo realista de Tubarão e Tartaruga e gostaria de pedir um orçamento.',
  },
  {
    id: 'cristo-redentor-holanda',
    title: 'Cristo Redentor — Arte Sem Fronteiras',
    shortTitle: 'Cristo Redentor',
    subtitle: 'Visitantes da Holanda eternizando o Brasil na pele no estúdio em Bertioga.',
    categoryTag: 'Religiosa & Viagem',
    filterTags: ['fe'],
    imageSrc: '/images/destaque-22-cristo-redentor.webp',
    imageObjectPosition: '50% 45%',
    guideModalTarget: 'realismo',
    whatsappPrompt:
      'Olá André! Vi a tattoo do Cristo Redentor e gostaria de fazer um orçamento no seu estúdio.',
  },
  {
    id: 'mandala-panturrilha',
    title: 'Mandala & Lótus na Panturrilha',
    shortTitle: 'Mandala Panturrilha',
    subtitle: 'Ornamental delicada com traços limpos e pontilhismo simétrico.',
    categoryTag: 'Ornamental',
    filterTags: ['femininas'],
    imageSrc: '/images/destaque-47-mandala-panturrilha.webp',
    imageObjectPosition: '50% 45%',
    guideModalTarget: 'femininas-colorido',
    whatsappPrompt:
      'Olá André! Vi a Mandala na panturrilha e gostaria de fazer um orçamento.',
  },
  {
    id: 'fechamento-perna-grega',
    title: 'Fechamento de Perna — Mitologia Grega',
    shortTitle: 'Fechamento Grego',
    subtitle: 'Projeto completo conectando escultura clássica, gregas e sombreado contínuo.',
    categoryTag: 'Fechamento',
    filterTags: ['realismo'],
    imageSrc: '/images/destaque-40-fechamento-perna-grega.webp',
    imageObjectPosition: '50% 45%',
    guideModalTarget: 'realismo',
    whatsappPrompt:
      'Olá André! Vi o fechamento completo de perna com tema grego e quero conversar sobre projeto.',
  },
  {
    id: 'mandala-coluna-costas',
    title: 'Mandala Vertical na Coluna',
    shortTitle: 'Mandala Coluna',
    subtitle: 'Projeto feminino centralizado em traço fino acompanhando toda a linha das costas.',
    categoryTag: 'Fineline',
    filterTags: ['femininas'],
    imageSrc: '/images/destaque-30-mandala-coluna-costas.webp',
    imageObjectPosition: '50% 44%',
    guideModalTarget: 'femininas-colorido',
    whatsappPrompt:
      'Olá André! Amei a Mandala vertical nas costas e quero orçar uma tatuagem delicada.',
  },
  {
    id: 'mitologia-ombro-pb',
    title: 'Mitologia & Relíquias no Ombro',
    shortTitle: 'Mitologia Ombro',
    subtitle: 'Peça autoral em Black & Grey com traços geométricos e sombreamento marcante.',
    categoryTag: 'Black & Grey',
    filterTags: ['realismo'],
    imageSrc: '/images/destaque-07-mitologia-ombro.webp',
    imageObjectPosition: '50% 34%',
    guideModalTarget: 'realismo',
    whatsappPrompt:
      'Olá André! Vi a tattoo mitológica no ombro e quero pedir um orçamento.',
  },
  {
    id: 'rosas-girassol-ombro',
    title: 'Rosas & Girassol Sombreado no Ombro',
    shortTitle: 'Rosas & Girassol',
    subtitle: 'Buquê floral feminino sombreado com contraste equilibrado e folhas fluidas.',
    categoryTag: 'Feminina Floral',
    filterTags: ['femininas'],
    imageSrc: '/images/destaque-37-caveira-rosas-ombro.webp',
    imageObjectPosition: '50% 38%',
    guideModalTarget: 'femininas-colorido',
    whatsappPrompt:
      'Olá André! Vi as Rosas com Girassol no ombro e quero pedir um orçamento.',
  },
  {
    id: 'lobo-lua-panturrilha',
    title: 'Lobo & Floresta na Panturrilha',
    shortTitle: 'Lobo Panturrilha',
    subtitle: 'Composição sombreada de alto impacto em Preto & Cinza com texturas naturais.',
    categoryTag: 'Realismo P&B',
    filterTags: ['realismo'],
    imageSrc: '/images/destaque-27-lobo-lua-panturrilha.webp',
    imageObjectPosition: '50% 42%',
    guideModalTarget: 'realismo',
    whatsappPrompt:
      'Olá André! Vi a tattoo do Lobo na panturrilha e gostaria de pedir orçamento.',
  },
  {
    id: 'lua-floral-costas',
    title: 'Lua Crescente Floral nas Costas',
    shortTitle: 'Lua Floral',
    subtitle: 'Rosas e folhas em composição delicada formando meia-lua na parte alta das costas.',
    categoryTag: 'Feminina Delicada',
    filterTags: ['femininas'],
    imageSrc: '/images/destaque-14-lua-floral.webp',
    imageObjectPosition: '50% 46%',
    guideModalTarget: 'femininas-colorido',
    whatsappPrompt:
      'Olá André! Vi a Lua Floral nas costas e gostaria de pedir um orçamento.',
  },
  {
    id: 'guerreiro-rosas-braco',
    title: 'Escultura Clássica & Rosas no Braço',
    shortTitle: 'Escultura & Rosas',
    subtitle: 'Volume de mármore e pétalas sombreadas em fechamento de braço Black & Grey.',
    categoryTag: 'Realismo P&B',
    filterTags: ['realismo'],
    imageSrc: '/images/destaque-08-guerreiro-rosas.webp',
    imageObjectPosition: '50% 38%',
    guideModalTarget: 'realismo',
    whatsappPrompt:
      'Olá André! Vi o trabalho de Escultura Clássica e Rosas no braço e quero orçar.',
  },
  {
    id: 'bussola-relogio-estrada',
    title: 'Bússola, Relógio & Estrada no Braço',
    shortTitle: 'Bússola & Relógio',
    subtitle: 'Composição temática de tempo, direção e proteção em Preto & Cinza.',
    categoryTag: 'Realismo P&B',
    filterTags: ['realismo'],
    imageSrc: '/images/destaque-09-bussola-relogio.webp',
    imageObjectPosition: '50% 40%',
    guideModalTarget: 'realismo',
    whatsappPrompt:
      'Olá André! Vi a tattoo com Bússola e Relógio no braço e gostaria de pedir um orçamento.',
  },
  {
    id: 'caduceu-realismo',
    title: 'Caduceu com Asas em Realismo',
    shortTitle: 'Caduceu Realismo',
    subtitle: 'Simetria limpa, texturas metálicas e serpentes em Black & Grey no antebraço.',
    categoryTag: 'Black & Grey',
    filterTags: ['realismo'],
    imageSrc: '/images/destaque-43-caduceu-realismo.webp',
    imageObjectPosition: '50% 45%',
    guideModalTarget: 'realismo',
    whatsappPrompt:
      'Olá André! Vi o Caduceu realista no antebraço e quero pedir um orçamento.',
  },
  {
    id: 'guerreiro-asas-antebraco',
    title: 'Asas & Guerreiro em Fechamento',
    shortTitle: 'Asas & Guerreiro',
    subtitle: 'Fechamento vertical no antebraço com penas sombreadas e contraste forte.',
    categoryTag: 'Religiosa P&B',
    filterTags: ['fe', 'realismo'],
    imageSrc: '/images/destaque-35-guerreiro-asas-antebraco.webp',
    imageObjectPosition: '50% 44%',
    guideModalTarget: 'realismo',
    whatsappPrompt:
      'Olá André! Vi o fechamento de antebraço com Asas e Guerreiro e quero orçar.',
  },
  {
    id: 'ramos-tornozelo-fineline',
    title: 'Ramos Delicados no Tornozelo',
    shortTitle: 'Ramos Tornozelo',
    subtitle: 'Folhagem minimalista fineline desenhada acompanhando a linha do tornozelo.',
    categoryTag: 'Fineline',
    filterTags: ['femininas'],
    imageSrc: '/images/destaque-48-ramos-tornozelo.webp',
    imageObjectPosition: '50% 50%',
    guideModalTarget: 'femininas-colorido',
    whatsappPrompt:
      'Olá André! Vi a tattoo delicada de ramos no tornozelo e quero pedir orçamento.',
  },
  {
    id: 'arabesco-floral-braco',
    title: 'Arabesco & Flores no Ombro e Braço',
    shortTitle: 'Arabesco Floral',
    subtitle: 'Ornamentos suaves com pontos delicados e traços fluidos femininos.',
    categoryTag: 'Ornamental',
    filterTags: ['femininas'],
    imageSrc: '/images/destaque-49-arabesco-floral-braco.webp',
    imageObjectPosition: '50% 42%',
    guideModalTarget: 'femininas-colorido',
    whatsappPrompt:
      'Olá André! Vi o Arabesco Floral no braço e gostaria de pedir um orçamento.',
  },
  {
    id: 'realismo-perna-floral',
    title: 'Realismo & Pomba na Perna',
    shortTitle: 'Pomba & Realismo',
    subtitle: 'Composição vertical com texturas suaves, pétalas e movimento contínuo.',
    categoryTag: 'Religiosa P&B',
    filterTags: ['fe', 'realismo'],
    imageSrc: '/images/destaque-38-realismo-perna-floral.webp',
    imageObjectPosition: '50% 45%',
    guideModalTarget: 'realismo',
    whatsappPrompt:
      'Olá André! Vi o trabalho na perna com Realismo e Pomba e quero pedir orçamento.',
  },
];

export const REELS_SHOWCASE: ReelVideoItem[] = [
  {
    id: 'reel-primeira-tattoo',
    shortcode: 'Dco2m34NCKe',
    title: 'Primeira Tattoo — Do Decalque à Arte Final',
    shortTitle: 'Primeira Tattoo',
    category: 'Sessão ao Vivo',
    captionSummary:
      'Do posicionamento cuidadoso do decalque até a revelação final da Pomba, Mãos em Oração e Cruz no antebraço.',
    videoSrc: '/videos/01_Dco2m34NCKe.mp4',
    thumbnailSrc: '/images/reel-cover-01-primeira-tattoo.webp',
    thumbnailPosition: '50% 42%',
    instagramReelUrl: 'https://www.instagram.com/andre_lima_tattoo/reel/Dco2m34NCKe/',
    whatsappPrompt:
      'Olá André! Assisti ao vídeo da Primeira Tattoo (decalque até a finalização) e quero agendar minha sessão.',
    isEvergreen: true,
  },
  {
    id: 'reel-cobertura-espartano',
    shortcode: 'DeNqwdVtPt1',
    title: 'Será que Cobriu? Espartano Caveira',
    shortTitle: 'Cobertura Espartano',
    category: 'Coberturas',
    captionSummary:
      'Antes e depois real em vídeo: tatuagem antiga transformada em Guerreiro Espartano Caveira com brasa vermelha.',
    videoSrc: '/videos/02_DeNqwdVtPt1.mp4',
    thumbnailSrc: '/images/reel-cover-02-cobertura-espartano.webp',
    thumbnailPosition: '50% 38%',
    instagramReelUrl: 'https://www.instagram.com/andre_lima_tattoo/reel/DeNqwdVtPt1/',
    whatsappPrompt:
      'Olá André! Vi o vídeo "Será que cobriu?" do Guerreiro Espartano e queria enviar foto da minha tattoo para avaliar cobertura.',
    isEvergreen: true,
  },
  {
    id: 'reel-delicadeza-costas',
    shortcode: 'DcUbqcYNAsu',
    title: 'Delicadeza que Marca — Flores nas Costas',
    shortTitle: 'Floral nas Costas',
    category: 'Femininas',
    captionSummary:
      'Flores desenhadas sob medida para acompanhar o movimento das costas em harmonia com a caligrafia central.',
    videoSrc: '/videos/03_DcUbqcYNAsu.mp4',
    thumbnailSrc: '/images/reel-cover-03-floral-costas.webp',
    thumbnailPosition: '50% 38%',
    instagramReelUrl: 'https://www.instagram.com/andre_lima_tattoo/reel/DcUbqcYNAsu/',
    whatsappPrompt:
      'Olá André! Vi o vídeo da tattoo floral delicada nas costas e quero pedir um orçamento.',
    isEvergreen: true,
  },
  {
    id: 'reel-holanda-bertioga',
    shortcode: 'Df7UoFcNKVk',
    title: 'Arte Sem Fronteiras — Holanda ➔ Bertioga',
    shortTitle: 'Holanda ➔ Bertioga',
    category: 'Clientes',
    captionSummary:
      'Visitantes vindos diretamente da Holanda para eternizar o Brasil na pele no estúdio em Bertioga.',
    videoSrc: '/videos/06_Df7UoFcNKVk.mp4',
    thumbnailSrc: '/images/reel-cover-06-holanda-brasil.webp',
    thumbnailPosition: '50% 42%',
    instagramReelUrl: 'https://www.instagram.com/andre_lima_tattoo/reel/Df7UoFcNKVk/',
    whatsappPrompt:
      'Olá André! Vi o vídeo dos clientes da Holanda no seu estúdio e quero agendar minha tatuagem.',
    isEvergreen: false,
  },
  {
    id: 'reel-cada-tattoo-historia',
    shortcode: 'DgyRLlItLcg',
    title: 'Cada Tattoo, Uma História',
    shortTitle: 'Portfólio Recente',
    category: 'Portfólio',
    captionSummary:
      'Seleção de trabalhos recentes no estúdio: Polvo na costela, homenagens e composições em Black & Grey.',
    videoSrc: '/videos/04_DgyRLlItLcg.mp4',
    thumbnailSrc: '/images/reel-cover-04-portfolio-historia.webp',
    thumbnailPosition: '50% 42%',
    instagramReelUrl: 'https://www.instagram.com/andre_lima_tattoo/reel/DgyRLlItLcg/',
    whatsappPrompt:
      'Olá André! Assisti ao vídeo de trabalhos recentes do estúdio e gostaria de fazer um orçamento.',
    isEvergreen: false,
  },
  {
    id: 'reel-padrao-excelencia',
    shortcode: 'Df_HsHgtkVR',
    title: 'Padrão de Excelência — Realismo & Detalhe',
    shortTitle: 'Padrão Realismo',
    category: 'Realismo',
    captionSummary:
      'Dedicação, técnica e acabamento de alto padrão em peças de realismo, florais e Black & Grey.',
    videoSrc: '/videos/05_Df_HsHgtkVR.mp4',
    thumbnailSrc: '/images/reel-cover-05-padrao-excelencia.webp',
    thumbnailPosition: '50% 35%',
    instagramReelUrl: 'https://www.instagram.com/andre_lima_tattoo/reel/Df_HsHgtkVR/',
    whatsappPrompt:
      'Olá André! Vi o vídeo de Realismo do estúdio e quero conversar sobre meu próximo projeto.',
    isEvergreen: false,
  },
];

export const STUDIO_MODALS: StudioModalContent[] = [
  {
    id: 'realismo',
    shortLabel: 'Realismo & P&B',
    badgeText: '1º Lugar · Melhores do Ano 2026',
    title: 'Realismo, Black & Grey e Fechamentos',
    subtitle:
      'Projetos desenvolvidos sob medida para a anatomia do seu corpo, unindo profundidade de sombra, contraste limpo e durabilidade na cicatrização.',
    galleryImages: [
      {
        src: '/images/destaque-01-onca-realismo.webp',
        label: 'Onça Realismo Black & Grey',
        objectPosition: '50% 34%',
      },
      {
        src: '/images/destaque-02-lobo-realismo.webp',
        label: 'Lobo & Floresta no Antebraço',
        objectPosition: '50% 36%',
      },
    ],
    linkedReelShortcode: 'Dco2m34NCKe',
    stepsTitle: 'Como funciona seu orçamento',
    steps: [
      {
        step: '01',
        title: 'Envie sua ideia ou referência',
        detail: 'Pode mandar 1 ou 2 imagens de inspiração no WhatsApp explicando o que quer transmitir.',
      },
      {
        step: '02',
        title: 'Informe região e tamanho aproximado',
        detail: 'Sem tabela fixa: o valor varia conforme dimensão em centímetros, nível de detalhe e área do corpo.',
      },
      {
        step: '03',
        title: 'Ajuste de desenho e decalque na hora',
        detail: 'No dia da sessão você aprova o tamanho, pode alterar o desenho e testar o local exato antes de começar.',
      },
    ],
    cards: [
      {
        title: 'Realismo & Retratos',
        detail: 'Animais, mitologia, esculturas e peças autorais com gradiente suave e leitura nítida.',
      },
      {
        title: 'Fechamentos de Braço e Perna',
        detail: 'Planejamento de continuidade entre sessões para conectar elementos com fluidez natural.',
      },
    ],
    importantNote:
      'Não trabalhamos com tabela fixa de preços: cada arte recebe orçamento personalizado pelo WhatsApp.',
    whatsappPrompt:
      'Olá André! Vi o guia de Realismo & Black & Grey e gostaria de pedir um orçamento personalizado.',
    whatsappCtaLabel: 'Orçar Realismo no WhatsApp',
  },
  {
    id: 'coberturas',
    shortLabel: 'Coberturas',
    badgeText: 'Especialidade · Cover-up Real',
    title: 'Coberturas & Reformas com Planejamento',
    subtitle:
      'Arraste o controle abaixo para ver a transformação real feita no estúdio: de uma tattoo antiga para um Guerreiro Espartano completo.',
    galleryImages: [],
    beforeAfterPair: {
      beforeSrc: BRAND_PROFILE.coverupBeforeUrl,
      afterSrc: BRAND_PROFILE.coverupAfterUrl,
      beforeLabel: 'Antes',
      afterLabel: 'Depois · Cover-up',
      caption: 'Arraste para comparar o Antes e Depois real feito por André Lima.',
    },
    linkedReelShortcode: 'DeNqwdVtPt1',
    stepsTitle: 'Como avaliar sua cobertura',
    steps: [
      {
        step: '01',
        title: 'Foto nítida em luz natural',
        detail: 'Fotografe a tatuagem atual de frente, sem filtros e mostrando a área ao redor.',
      },
      {
        step: '02',
        title: 'Análise de pigmento e proporção',
        detail: 'Avaliamos o tom atual e indicamos os estilos e tamanhos que escondem o desenho antigo sem sobrecarregar.',
      },
      {
        step: '03',
        title: 'Arte exclusiva para camuflar',
        detail: 'Texturas orgânicas, sombras estratégicas ou cores sólidas planejadas exatamente sobre os traços antigos.',
      },
    ],
    cards: [
      {
        title: 'Coberturas Masculinas & Femininas',
        detail: 'Desde peças marcantes em Black & Grey até florais e andorinhas delicadas no ombro.',
      },
    ],
    importantNote:
      'Quanto mais clara a foto enviada no WhatsApp, mais precisa será a orientação sobre possibilidades e valor.',
    whatsappPrompt:
      'Olá André! Quero fazer uma cobertura (cover-up). Vou enviar uma foto com boa luz natural da tatuagem atual.',
    whatsappCtaLabel: 'Avaliar Minha Cobertura no WhatsApp',
  },
  {
    id: 'femininas-colorido',
    shortLabel: 'Femininas & Cor',
    badgeText: 'Traço Delicado · Saturação Vibrante',
    title: 'Tatuagens Femininas, Florais & Coloridas',
    subtitle:
      'Da leveza dos florais fineline e mandalas ornamentais até peças orientais e personagens com cores intensas e limpas.',
    galleryImages: [
      {
        src: '/images/destaque-13-floral-fineline.webp',
        label: 'Floral Fineline na Costela',
        objectPosition: '50% 48%',
      },
      {
        src: '/images/destaque-16-oriental-colorido.webp',
        label: 'Oriental Colorido no Peito',
        objectPosition: '50% 42%',
      },
    ],
    linkedReelShortcode: 'DcUbqcYNAsu',
    cards: [
      {
        title: 'Femininas, Florais & Fineline',
        detail: 'Traços leves, sombreado suave e composição pensada para valorizar costas, costela, braço e ombro.',
      },
      {
        title: 'Colorido, Oriental & Personagens',
        detail: 'Aplicação uniforme e contrastes equilibrados para manter a vivacidade das cores após a cicatrização.',
      },
      {
        title: 'Do Decalque à Pele',
        detail: 'Testamos o encaixe anatômico no espelho antes de começar para que o desenho acompanhe cada curva.',
      },
    ],
    whatsappPrompt:
      'Olá André! Vi a seção de Tatuagens Femininas e Coloridas e quero pedir um orçamento.',
    whatsappCtaLabel: 'Orçar Feminina ou Colorida',
  },
  {
    id: 'studio',
    shortLabel: 'Sua Sessão',
    badgeText: 'Centro de Bertioga · Nota 4,9 ★',
    title: 'Conforto, Higiene & Prêmio 1º Lugar',
    subtitle:
      'Eleito 1º Lugar no Melhores do Ano 2026 (Alfa Pesquisas) em Bertioga. Um estúdio acolhedor, organizado e pensado para você se sentir 100% à vontade.',
    galleryImages: [
      {
        src: BRAND_PROFILE.awardPhotoUrl,
        label: 'Prêmio Melhores do Ano 2026 — 1º Lugar',
        objectPosition: '50% 25%',
      },
      {
        src: BRAND_PROFILE.sessionPhotoUrl,
        label: 'Precisão e cuidado em cada sessão',
        objectPosition: '50% 32%',
      },
    ],
    linkedReelShortcode: 'Df7UoFcNKVk',
    stepsTitle: 'Quando vier tatuar, fique à vontade para:',
    steps: [
      {
        step: '01',
        title: 'Alterar o desenho ou mudar o local do decalque',
        detail: 'A tatuagem é para a vida toda — ajustamos quantas vezes precisar até ficar perfeito.',
      },
      {
        step: '02',
        title: 'Pedir água, café ou carregar seu celular',
        detail: 'Estrutura confortável para sessões curtas ou fechamentos mais longos.',
      },
      {
        step: '03',
        title: 'Fazer pausas, conversar ou escolher a playlist',
        detail: 'Prefere silêncio, boa conversa ou sua música favorita? O ritmo da sessão respeita você.',
      },
    ],
    cards: [
      {
        title: 'Higiene & Organização Impecáveis',
        detail: 'Ponto mais elogiado nas 72 avaliações 4,9 ★ no Google — ambiente limpo, acessível e acolhedor para todos.',
      },
      {
        title: 'Fácil Acesso no Centro de Bertioga',
        detail: 'R. Luiz Pereira de Campos, 281 A — clientes de toda a Baixada, Grande SP e até do exterior.',
      },
    ],
    whatsappPrompt:
      'Olá André! Quero conhecer horários disponíveis para agendar minha sessão no estúdio em Bertioga.',
    whatsappCtaLabel: 'Agendar Minha Sessão no WhatsApp',
  },
];

export const REAL_GOOGLE_REVIEWS: GoogleReviewItem[] = [
  {
    id: 'rev-danilocruz',
    author: 'Danilocruz Danilocruz',
    badge: '6 avaliações · Google',
    stars: 5,
    timeAgo: '2 meses atrás',
    text: 'Excelente trabalho impecável, studio muito limpo e organizado',
    avatarSrc: '/images/review-avatar-1.jpg',
  },
  {
    id: 'rev-larissa',
    author: 'Larissa Amparo',
    badge: '4 avaliações · Google',
    stars: 5,
    timeAgo: 'um ano atrás',
    text: 'Melhor tatuador, trabalho impecável!! Venho de Santo André para tatuar com ele, vale muito a pena.',
    avatarSrc: null,
  },
  {
    id: 'rev-rodrigo',
    author: 'Rodrigo Vicente',
    badge: '6 avaliações · 5 fotos · Google',
    stars: 5,
    timeAgo: '11 meses atrás',
    text: 'Excelente. entregou mais do que o esperando muito top o trabalho. Além de ser uma ótima pessoa recomendo 100%',
    avatarSrc: '/images/review-avatar-2.jpg',
  },
  {
    id: 'rev-vanessa',
    author: 'vanessa sergente',
    badge: '5 avaliações · Google',
    stars: 5,
    timeAgo: '3 anos atrás',
    text: 'Foi maravilhoso. André é super tranquilo, delicado e tem traços perfeitos. Higiene e conforto do studio são impecáveis. A tatoo ficou lindíssima',
    avatarSrc: null,
  },
  {
    id: 'rev-danilo-nunes',
    author: 'Danilo Nunes',
    badge: 'Local Guide · 8 avaliações · Google',
    stars: 5,
    timeAgo: '9 meses atrás',
    text: 'Baita profissional, me ajudou muito a escolher',
    avatarSrc: '/images/review-avatar-3.jpg',
  },
  {
    id: 'rev-allan',
    author: 'Allan De Lima',
    badge: 'Local Guide · 11 avaliações · Google',
    stars: 5,
    timeAgo: '3 anos atrás',
    text: 'André tatoo é o studio mais conceituado de Bertioga. Melhores tatuagens, principalmente qdo se diz respeito a arte realista, o cara arrebente!!!',
    avatarSrc: null,
  },
  {
    id: 'rev-caprice',
    author: 'Caprice Cutler',
    badge: '2 avaliações · Google',
    stars: 5,
    timeAgo: 'um ano atrás',
    text: 'O melhor tatuador do Brasil! Não tatuo em outro lugar, confio de olhos fechados.',
    avatarSrc: null,
  },
];

export const STUDIO_FAQS: StudioFaqItem[] = [
  {
    id: 'faq-orcamento',
    question: 'Como funciona o orçamento? Existe tabela fixa?',
    answer:
      'Não há tabela fixa. Cada projeto é avaliado individualmente no WhatsApp de acordo com o estilo, região do corpo, tamanho aproximado em centímetros e referência visual.',
  },
  {
    id: 'faq-cobertura',
    question: 'O André Lima faz cobertura (cover-up) de tatuagem antiga?',
    answer:
      'Sim! Coberturas são uma das especialidades do estúdio. Basta enviar uma foto bem iluminada da tatuagem atual no WhatsApp para avaliarmos o melhor desenho e proporção.',
  },
  {
    id: 'faq-decalque',
    question: 'Posso ajustar o desenho ou mudar o local do decalque na hora?',
    answer:
      'Com certeza. Na sua sessão você fica totalmente à vontade para alterar detalhes do desenho, testar posições do decalque, pedir pausas, tomar café/água e colocar sua playlist.',
  },
  {
    id: 'faq-estilos',
    question: 'Quais estilos são tatuados no estúdio?',
    answer:
      'Realismo, Black & Grey (Preto e Branco), Colorido, Coberturas, Tatuagens Femininas delicadas/florais, Ornamentais, Orientais e Religiosas.',
  },
  {
    id: 'faq-endereco-horarios',
    question: 'Onde fica o estúdio e qual o horário de atendimento?',
    answer:
      'R. Luiz Pereira de Campos, 281 A — Centro, Bertioga/SP. Atendimento de segunda a sexta das 09h às 20h e sábado das 09h às 17h (fechado aos domingos; feriados sob confirmação).',
  },
];

export const QUOTE_SERVICE_OPTIONS: QuoteServiceOption[] = [
  {
    id: 'tattoo',
    label: 'Nova Tatuagem',
    artistLabel: 'Realismo, P&B, Colorido ou Feminina',
    helperText:
      'Informe o estilo, local do corpo e medida aproximada — no WhatsApp você envia suas referências visuais.',
  },
  {
    id: 'cobertura',
    label: 'Cobertura (Cover-up)',
    artistLabel: 'Avaliação personalizada da tattoo antiga',
    helperText:
      'Ao abrir o WhatsApp, anexe uma foto nítida com luz natural da tatuagem que deseja cobrir.',
  },
  {
    id: 'fechamento',
    label: 'Fechamento de Braço / Perna',
    artistLabel: 'Projeto completo em etapas planejadas',
    helperText:
      'Ideal para projetos de grande porte com harmonia anatômica contínua em Realismo ou Black & Grey.',
  },
];

export const QUOTE_TATTOO_STYLES: string[] = [
  'Realismo Preto & Cinza',
  'Black & Grey',
  'Colorido',
  'Feminina / Floral / Fineline',
  'Oriental / Ornamental',
  'Religiosa',
];

export const QUOTE_BODY_REGIONS: string[] = [
  'Antebraço',
  'Braço / Ombro',
  'Costela / Lateral',
  'Costas',
  'Peito',
  'Perna / Panturrilha',
  'Outro local',
];

export const QUOTE_SIZE_RANGES: string[] = [
  'Delicada (até 7 cm)',
  'Média (8 a 15 cm)',
  'Grande (16 a 25 cm)',
  'Fechamento / Grande porte',
];

export const DEFAULT_WHATSAPP_MESSAGE =
  'Olá André! Vim pelo seu link e gostaria de saber mais informações sobre orçamento e agendamento.';

export function buildWhatsAppUrl(message?: string): string {
  const channel = WHATSAPP_CHANNELS[0];
  const resolvedMessage =
    message && message.trim() ? message.trim() : DEFAULT_WHATSAPP_MESSAGE;
  return `${channel.waDirectUrl}?text=${encodeURIComponent(resolvedMessage)}`;
}

export function buildContextWhatsAppUrl(item: CuratedHighlightItem): string {
  return buildWhatsAppUrl(item.whatsappPrompt);
}

// Deterministic eclectic shuffle for "Todos" so styles always appear mixed & organic
// while keeping the first hero featured piece anchored cleanly up front.
function buildMixedTodosOrder(items: CuratedHighlightItem[]): CuratedHighlightItem[] {
  if (items.length <= 2) return items;
  const first = items[0];
  const rest = items.slice(1);
  // Deterministic LCG seeded by length so SSR/tests/browser order stays stable
  let seed = 1337 + rest.length * 97;
  const nextRand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = rest.length - 1; i > 0; i--) {
    const j = Math.floor(nextRand() * (i + 1));
    [rest[i], rest[j]] = [rest[j], rest[i]];
  }
  return [first, ...rest];
}

const MIXED_TODOS_HIGHLIGHTS = buildMixedTodosOrder(CURATED_HIGHLIGHTS);

export function filterHighlights(filterKey: LookbookFilterKey): CuratedHighlightItem[] {
  if (filterKey === 'todos') {
    return MIXED_TODOS_HIGHLIGHTS;
  }
  return CURATED_HIGHLIGHTS.filter((item) => item.filterTags.includes(filterKey));
}

export function mapHighlightToQuoteStyle(item: CuratedHighlightItem): string {
  const tag = item.categoryTag.toLowerCase();
  if (tag.includes('colorido') || tag.includes('geek')) {
    return 'Colorido';
  }
  if (tag.includes('feminina') || tag.includes('fineline')) {
    return 'Feminina / Floral / Fineline';
  }
  if (tag.includes('ornamental')) {
    return 'Oriental / Ornamental';
  }
  if (tag.includes('religiosa')) {
    return 'Religiosa';
  }
  if (tag.includes('black & grey')) {
    return 'Black & Grey';
  }
  return 'Realismo Preto & Cinza';
}

export function buildCustomQuotePrompt(draft: QuoteDraftInput): string {
  const serviceLabel =
    draft.service === 'cobertura'
      ? 'Cobertura (Cover-up)'
      : draft.service === 'fechamento'
        ? 'Fechamento de Braço / Perna'
        : 'Nova Tatuagem';

  const parts: string[] = [
    `Olá André! Gostaria de pedir um orçamento de ${serviceLabel}.`,
    `• Estilo: ${draft.styleLabel}`,
    `• Região: ${draft.bodyRegion}`,
    `• Tamanho aproximado: ${draft.sizeLabel}`,
  ];

  if (draft.hasReferencePhoto) {
    parts.push(
      draft.service === 'cobertura'
        ? '• Vou enviar foto com luz natural da tatuagem atual agora.'
        : '• Vou enviar minha imagem de referência agora.'
    );
  }

  if (draft.customNotes && draft.customNotes.trim()) {
    parts.push(`• Observação: ${draft.customNotes.trim()}`);
  }

  return parts.join('\n');
}

export function buildCustomQuoteWhatsAppUrl(draft: QuoteDraftInput): string {
  return buildWhatsAppUrl(buildCustomQuotePrompt(draft));
}

export function getStudioOpenStatus(referenceDate: Date = new Date()): StudioOpenStatus {
  // Convert safely to America/Sao_Paulo (UTC-3, no DST in Brazil since 2019)
  const spTimestamp = referenceDate.getTime() - 3 * 60 * 60 * 1000;
  const spDate = new Date(spTimestamp);
  const dayOfWeek = spDate.getUTCDay(); // 0 = Sun, 1 = Mon ... 6 = Sat
  const minutesOfDay = spDate.getUTCHours() * 60 + spDate.getUTCMinutes();

  // Sunday: closed all day
  if (dayOfWeek === 0) {
    return {
      isOpen: false,
      dayOfWeek,
      statusLabel: 'Fechado agora · Abre Seg 9h',
      shortBadge: 'Fechado',
    };
  }

  // Saturday: 09:00–17:00
  if (dayOfWeek === 6) {
    if (
      minutesOfDay >= STORE_HOURS.saturdayOpenMin &&
      minutesOfDay < STORE_HOURS.saturdayCloseMin
    ) {
      return {
        isOpen: true,
        dayOfWeek,
        statusLabel: 'Aberto agora · até 17h',
        shortBadge: 'Aberto',
      };
    }
    if (minutesOfDay < STORE_HOURS.saturdayOpenMin) {
      return {
        isOpen: false,
        dayOfWeek,
        statusLabel: 'Fechado agora · Abre hoje 9h',
        shortBadge: 'Fechado',
      };
    }
    return {
      isOpen: false,
      dayOfWeek,
      statusLabel: 'Fechado agora · Abre Seg 9h',
      shortBadge: 'Fechado',
    };
  }

  // Monday–Friday: 09:00–20:00
  if (
    minutesOfDay >= STORE_HOURS.weekdayOpenMin &&
    minutesOfDay < STORE_HOURS.weekdayCloseMin
  ) {
    return {
      isOpen: true,
      dayOfWeek,
      statusLabel: 'Aberto agora · até 20h',
      shortBadge: 'Aberto',
    };
  }

  if (minutesOfDay < STORE_HOURS.weekdayOpenMin) {
    return {
      isOpen: false,
      dayOfWeek,
      statusLabel: 'Fechado agora · Abre hoje 9h',
      shortBadge: 'Fechado',
    };
  }

  const nextDayLabel = dayOfWeek === 5 ? 'Abre Sáb 9h' : 'Abre amanhã 9h';
  return {
    isOpen: false,
    dayOfWeek,
    statusLabel: `Fechado agora · ${nextDayLabel}`,
    shortBadge: 'Fechado',
  };
}
