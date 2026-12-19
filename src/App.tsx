import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import {
  ArrowUpRight,
  ChevronDown,
  MapPin,
  Play,
  SlidersHorizontal,
  Star,
  Volume2,
} from 'lucide-react';
import {
  BRAND_PROFILE,
  LOOKBOOK_FILTERS,
  LookbookFilterKey,
  QuoteServiceType,
  REAL_GOOGLE_REVIEWS,
  REELS_SHOWCASE,
  ReelVideoItem,
  STORE_HOURS,
  STUDIO_FAQS,
  StudioModalId,
  WHATSAPP_CHANNELS,
  buildWhatsAppUrl,
  filterHighlights,
  getStudioOpenStatus,
} from './utils/brandLogic';
import { ResilientImage } from './components/ResilientImage';
import {
  GoogleG,
  GoogleMapsGlyph,
  InstagramSunsetGlyph,
  ThreadsGlyph,
  WhatsAppGlyph,
} from './components/BrandGlyphs';
import { HeroStage3D } from './components/HeroStage3D';
import { TiltKeycap3D } from './components/TiltKeycap3D';
import { GlidingTattooStrip3D } from './components/GlidingTattooStrip3D';
import { GlidingReviewsStrip } from './components/GlidingReviewsStrip';
import { QuoteBuilderSheet } from './components/QuoteBuilderSheet';
import { PortfolioLightboxModal } from './components/PortfolioLightboxModal';
import { StudioGuidesSheet } from './components/StudioGuidesSheet';
import { CinemaReelModal } from './components/CinemaReelModal';

interface QuoteModalState {
  service: QuoteServiceType;
  styleLabel?: string;
}

interface StudioSpecialtyTile {
  id: string;
  title: string;
  subtitle: string;
  thumbSrc: string;
  thumbAlt: string;
  thumbPos?: string;
  guideId: StudioModalId;
}

const STUDIO_SPECIALTY_TILES: StudioSpecialtyTile[] = [
  {
    id: 'dir-realismo',
    title: 'Realismo & P&B',
    subtitle: '1º Lugar · P&B',
    thumbSrc: '/images/destaque-01-onca-realismo.jpg',
    thumbAlt: 'Onça Realismo Black & Grey por André Lima',
    thumbPos: '50% 34%',
    guideId: 'realismo',
  },
  {
    id: 'dir-coberturas',
    title: 'Coberturas',
    subtitle: 'Antes & Depois',
    thumbSrc: '/images/destaque-19-espartano-cobertura.jpg',
    thumbAlt: 'Cobertura Guerreiro Espartano Caveira por André Lima',
    thumbPos: '50% 38%',
    guideId: 'coberturas',
  },
  {
    id: 'dir-femininas-colorido',
    title: 'Femininas & Cor',
    subtitle: 'Florais & Colorido',
    thumbSrc: '/images/destaque-16-oriental-colorido.jpg',
    thumbAlt: 'Tatuagem Oriental Colorida e Femininas por André Lima',
    thumbPos: '50% 42%',
    guideId: 'femininas-colorido',
  },
  {
    id: 'dir-studio',
    title: 'Sua Sessão',
    subtitle: 'Higiene & Prêmio',
    thumbSrc: BRAND_PROFILE.awardPhotoUrl,
    thumbAlt: 'André Lima — Prêmio Melhores do Ano 2026 em Bertioga',
    thumbPos: '50% 24%',
    guideId: 'studio',
  },
];

export default function App() {
  const [lookbookFilter, setLookbookFilter] = useState<LookbookFilterKey>('todos');
  const [showAllReels, setShowAllReels] = useState<boolean>(false);
  const [showAllFaqs, setShowAllFaqs] = useState<boolean>(false);
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  const [quoteModal, setQuoteModal] = useState<QuoteModalState | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeGuideModal, setActiveGuideModal] = useState<StudioModalId | null>(null);
  const [activeReel, setActiveReel] = useState<ReelVideoItem | null>(null);

  const spotlightVideoRef = useRef<HTMLVideoElement>(null);

  const primaryChannel = WHATSAPP_CHANNELS[0];
  const studioStatus = useMemo(() => getStudioOpenStatus(), []);

  const filteredHighlights = useMemo(
    () => filterHighlights(lookbookFilter),
    [lookbookFilter]
  );

  // Reel 01 ("Do Decalque à Arte Final") em loop silencioso imediato
  const spotlightReel = REELS_SHOWCASE[0];
  const sideReels = [
    { reel: REELS_SHOWCASE[1], shortTitle: 'Cobertura Espartano' },
    { reel: REELS_SHOWCASE[2], shortTitle: 'Floral nas Costas' },
    { reel: REELS_SHOWCASE[3], shortTitle: 'Holanda ➔ Bertioga' },
  ];
  const extraReels = [REELS_SHOWCASE[4], REELS_SHOWCASE[5]];

  const visibleFaqs = showAllFaqs ? STUDIO_FAQS : STUDIO_FAQS.slice(0, 4);

  const isAnyModalOpen =
    quoteModal !== null ||
    activeReel !== null ||
    activeGuideModal !== null ||
    (lightboxIndex !== null && filteredHighlights.length > 0);

  useEffect(() => {
    const vid = spotlightVideoRef.current;
    if (!vid) return;
    vid.muted = true;
    vid.defaultMuted = true;
    vid.play().catch(() => {
      // Fallbacks safely to poster if autoplay policy restricts playback
    });
  }, []);

  useEffect(() => {
    if (!isAnyModalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isAnyModalOpen]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#090808] text-[#F6F2EC] flex justify-center">
        <div className="w-full max-w-[436px] atelier-shell min-h-screen pb-8 sm:border-x sm:border-[#E0A88C]/[0.08]">
          {/* 1. 3D LAYERED DARK-STUDIO PORTRAIT HERO */}
          <HeroStage3D onOpenAwardGuide={() => setActiveGuideModal('studio')} />

          {/* 2. SCULPTED 3D TILT 2x2 HARDWARE ACTION DOCK */}
          <section
            className="px-4 mt-4 grid grid-cols-2 gap-2.5"
            aria-label="Canais oficiais e contato"
          >
            <TiltKeycap3D
              href={buildWhatsAppUrl()}
              testId="channel-whatsapp-direct"
              icon={<WhatsAppGlyph className="w-[18px] h-[18px] text-[#34D399]" />}
              title="WhatsApp"
              subtitle={primaryChannel.displayPhone}
              subtitleTabular
            />

            <TiltKeycap3D
              href={BRAND_PROFILE.instagramUrl}
              testId="channel-instagram"
              icon={<InstagramSunsetGlyph className="w-[17px] h-[17px]" />}
              title="Instagram"
              subtitle={BRAND_PROFILE.instagramHandle}
            />

            <TiltKeycap3D
              href={BRAND_PROFILE.googleMapsUrl}
              testId="channel-maps"
              icon={<GoogleMapsGlyph className="w-[15px] h-[19px]" />}
              title="Google Maps"
              subtitle="Centro, 281 A"
            />

            <TiltKeycap3D
              href={BRAND_PROFILE.googleMapsUrl}
              testId="channel-avaliar"
              icon={<GoogleG className="w-[17px] h-[17px]" />}
              title="Avaliar Studio"
              subtitle={`Nota ${BRAND_PROFILE.rating} ★ (${BRAND_PROFILE.reviewsCount})`}
              subtitleTabular
            />
          </section>

          {/* 3. 3D CONCAVE CURVED ARC PORTFOLIO WITH INERTIA PHYSICS */}
          <section id="portfolio" className="px-4 mt-6 scroll-mt-4" aria-label="Portfólio de tatuagens">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="font-display text-[16px] font-bold text-[#F6F2EC]">
                Portfólio
              </h2>
              <button
                type="button"
                data-testid="open-quote-builder"
                onClick={() => setQuoteModal({ service: 'tattoo' })}
                className="text-[12px] font-medium text-[#E0A88C] hover:text-[#F2C18D] inline-flex items-center gap-1"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#EA6A20]" />
                <span>Orçar com medidas</span>
              </button>
            </div>

            <div className="mt-2 flex items-center gap-4 overflow-x-auto scrollbar-none border-b border-white/[0.08]">
              {LOOKBOOK_FILTERS.map((tab) => {
                const active = tab.key === lookbookFilter;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    data-testid={`filter-lookbook-${tab.key}`}
                    onClick={() => setLookbookFilter(tab.key)}
                    className={`pb-2 text-[12.5px] font-medium whitespace-nowrap border-b-2 transition-colors duration-150 ${
                      active
                        ? 'border-[#EA6A20] text-[#F6F2EC]'
                        : 'border-transparent text-[#968C83] hover:text-[#C6BDB5]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-3">
              <GlidingTattooStrip3D
                items={filteredHighlights}
                onSelectIndex={(idx) => setLightboxIndex(idx)}
              />
            </div>
          </section>

          {/* 4. STATIC 2x2 SPECIALTIES & GUIDES (CALM BREATHER AFTER 3D ARC) */}
          <section id="especialidades" className="px-4 mt-8" aria-label="Especialidades do estúdio">
            <h2 className="font-display text-[16px] font-bold text-[#F6F2EC]">
              Especialidades &amp; Guias
            </h2>

            <div className="mt-2.5 grid grid-cols-2 gap-2">
              {STUDIO_SPECIALTY_TILES.map((tile) => (
                <button
                  key={tile.id}
                  type="button"
                  data-testid={`open-modal-${tile.guideId}`}
                  onClick={() => setActiveGuideModal(tile.guideId)}
                  className="atelier-card hover-tile tactile-press rounded-[12px] p-2.5 flex items-center gap-2.5 text-left"
                >
                  <div className="w-10 h-10 rounded-[9px] overflow-hidden bg-[#121010] border border-white/[0.08] shrink-0">
                    <ResilientImage
                      src={tile.thumbSrc}
                      alt={tile.thumbAlt}
                      loading="eager"
                      style={{ objectPosition: tile.thumbPos ?? '50% 40%' }}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold text-[#F6F2EC] leading-tight truncate">
                      {tile.title}
                    </p>
                    <p className="text-[10.5px] text-[#968C83] leading-tight mt-0.5 truncate">
                      {tile.subtitle}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* 5. AUTO-PLAYING VIDEO SPOTLIGHT + COMPACT REELS */}
          <section id="reels" className="px-4 mt-8" aria-label="Bastidores em vídeo">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="font-display text-[16px] font-bold text-[#F6F2EC]">
                Em Sessão &amp; Bastidores
              </h2>
              <button
                type="button"
                onClick={() => setShowAllReels((prev) => !prev)}
                className="text-[12px] font-medium text-[#E0A88C] hover:text-[#F2C18D]"
              >
                {showAllReels ? 'Ocultar extras' : `Ver todos (${REELS_SHOWCASE.length})`}
              </button>
            </div>

            <div className="mt-2.5 flex gap-2.5 h-[260px]">
              {/* Left: Muted Auto-Playing Tattoo Session Spotlight */}
              <button
                type="button"
                data-testid="spotlight-reel-btn"
                aria-label="Assistir sessão ao vivo com áudio"
                onClick={() => setActiveReel(spotlightReel)}
                className="group relative flex-1 min-w-0 h-full rounded-[14px] overflow-hidden border border-[#E0A88C]/[0.16] bg-[#121010] text-left tactile-press"
              >
                <video
                  ref={spotlightVideoRef}
                  data-testid="spotlight-video"
                  src={spotlightReel.videoSrc}
                  poster={spotlightReel.thumbnailSrc}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  className="w-full h-full object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(11,10,10,0.08) 0%, transparent 46%, rgba(11,10,10,0.9) 100%)',
                  }}
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 p-2.5 flex items-end justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[12px] font-semibold text-[#F6F2EC] leading-tight truncate">
                      Do Decalque à Arte
                    </p>
                    <p className="text-[10.5px] text-[#F2C18D] leading-tight mt-0.5 truncate">
                      Toque p/ som
                    </p>
                  </div>
                  <span className="w-7 h-7 rounded-full bg-black/55 border border-[#E0A88C]/35 flex items-center justify-center shrink-0">
                    <Volume2 className="w-3.5 h-3.5 text-[#F6F2EC]" />
                  </span>
                </div>
              </button>

              {/* Right: 3 Compact Side Reels */}
              <div className="w-[156px] sm:w-[168px] shrink-0 flex flex-col gap-2 h-full">
                {sideReels.map(({ reel, shortTitle }) => (
                  <button
                    key={reel.id}
                    type="button"
                    data-testid={`reel-card-${reel.shortcode}`}
                    onClick={() => setActiveReel(reel)}
                    className="group flex-1 min-h-0 atelier-card hover-tile tactile-press rounded-[11px] overflow-hidden flex items-center text-left"
                  >
                    <div className="relative w-[46px] h-full shrink-0 bg-[#121010] overflow-hidden">
                      <ResilientImage
                        src={reel.thumbnailSrc}
                        alt={reel.title}
                        loading="eager"
                        style={{ objectPosition: reel.thumbnailPosition ?? '50% 38%' }}
                        className="w-full h-full object-cover hover-zoom-img"
                      />
                      <span className="absolute inset-0 bg-black/22 flex items-center justify-center">
                        <Play className="w-3 h-3 fill-white text-white drop-shadow" />
                      </span>
                    </div>
                    <div className="px-2.5 py-1 min-w-0 flex-1">
                      <p className="text-[11.5px] font-semibold text-[#F6F2EC] leading-tight line-clamp-2">
                        {shortTitle}
                      </p>
                      <p className="text-[10px] text-[#968C83] leading-tight mt-0.5 truncate">
                        {reel.category}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {showAllReels && (
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                {extraReels.map((reel) => (
                  <button
                    key={reel.id}
                    type="button"
                    data-testid={`reel-card-${reel.shortcode}`}
                    onClick={() => setActiveReel(reel)}
                    className="group atelier-card hover-tile tactile-press rounded-[11px] overflow-hidden flex items-center gap-2 p-1.5 text-left"
                  >
                    <div className="relative w-10 h-12 rounded-[7px] shrink-0 overflow-hidden bg-[#121010]">
                      <ResilientImage
                        src={reel.thumbnailSrc}
                        alt={reel.title}
                        loading="eager"
                        style={{ objectPosition: reel.thumbnailPosition ?? '50% 42%' }}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute inset-0 bg-black/25 flex items-center justify-center">
                        <Play className="w-3 h-3 fill-white text-white" />
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11.5px] font-semibold text-[#F6F2EC] leading-tight line-clamp-2">
                        {reel.shortTitle}
                      </p>
                      <p className="text-[10px] text-[#968C83] mt-0.5 truncate">
                        {reel.category}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </section>

          {/* 6. STATIC CONCISE FAQS (CALM BREATHER SEPARATING VIDEO FROM REVIEWS) */}
          <section id="duvidas" className="px-4 mt-8" aria-label="Perguntas frequentes">
            <h2 className="font-display text-[16px] font-bold text-[#F6F2EC]">
              Dúvidas frequentes
            </h2>
            <div className="mt-2.5 atelier-card rounded-[14px] divide-y divide-white/[0.07] overflow-hidden">
              {visibleFaqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="w-full px-3.5 py-2.5 flex items-center justify-between gap-3 text-left hover:bg-white/[0.02]"
                    >
                      <span className="text-[12.5px] font-medium text-[#F6F2EC] leading-snug">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#968C83] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : 'rotate-0'
                        }`}
                      />
                    </button>
                    <div
                      aria-hidden={!isOpen}
                      className={`grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-out)] ${
                        isOpen
                          ? 'grid-rows-[1fr] opacity-100'
                          : 'grid-rows-[0fr] opacity-0 pointer-events-none'
                      }`}
                    >
                      <div className="overflow-hidden min-h-0">
                        <p className="px-3.5 pb-3 text-[11.5px] text-[#C6BDB5] leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}

              {STUDIO_FAQS.length > 4 && (
                <button
                  type="button"
                  onClick={() => setShowAllFaqs((prev) => !prev)}
                  className="w-full px-3.5 py-2 text-[12px] font-medium text-[#E0A88C] hover:text-[#F2C18D] text-center hover:bg-white/[0.02]"
                >
                  {showAllFaqs ? 'Mostrar menos' : `Ver mais ${STUDIO_FAQS.length - 4} dúvida`}
                </button>
              )}
            </div>
          </section>

          {/* 7. CENTERED GOOGLE REVIEWS CAROUSEL */}
          <section id="avaliacoes" className="px-4 mt-8" aria-label="Avaliações no Google">
            <div className="ember-review-header rounded-[14px] px-3.5 py-2.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <GoogleG className="w-5 h-5 shrink-0" />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-display text-[17px] font-bold text-[#F6F2EC] leading-none tabular-nums-metric">
                      {BRAND_PROFILE.rating}
                    </span>
                    <span className="flex items-center gap-0.5" aria-label="Nota 4,9 no Google">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star key={idx} className="w-3 h-3 fill-[#EA6A20] text-[#EA6A20]" />
                      ))}
                    </span>
                  </div>
                  <p className="text-[11.5px] text-[#C6BDB5] mt-0.5 truncate">
                    {BRAND_PROFILE.reviewsSummaryLabel}
                  </p>
                </div>
              </div>

              <a
                href={BRAND_PROFILE.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[12px] font-semibold text-[#F2C18D] hover:text-white inline-flex items-center gap-0.5 shrink-0"
              >
                <span>Avaliar</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="mt-2.5">
              <GlidingReviewsStrip reviews={REAL_GOOGLE_REVIEWS} />
            </div>
          </section>

          {/* 8. LOCATION, LIVE HOURS, VERIFIED SOCIALS & FOOTER */}
          <section id="horario-endereco" className="px-4 mt-7 scroll-mt-4" aria-label="Localização e redes sociais">
            <div className="atelier-card rounded-[14px] p-3.5 space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2 min-w-0">
                  <MapPin className="w-4 h-4 text-[#EA6A20] shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <h2 className="text-[13.5px] font-semibold text-[#F6F2EC] leading-tight">
                      {BRAND_PROFILE.addressShort}
                    </h2>
                    <p className="text-[11.5px] text-[#968C83] mt-0.5 leading-snug">
                      Bertioga - SP · Espaço acessível &amp; acolhedor
                    </p>
                  </div>
                </div>
                <a
                  href={BRAND_PROFILE.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11.5px] font-medium text-[#E0A88C] hover:text-[#F2C18D] inline-flex items-center gap-0.5 shrink-0"
                >
                  <span>Mapa</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="pt-2.5 border-t border-white/[0.07] flex items-center justify-between gap-2 text-[11.5px]">
                <span className="text-[#A99F96]">{STORE_HOURS.compactSchedule}</span>
                <span className="inline-flex items-center gap-1.5 text-[#C6BDB5] shrink-0">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      studioStatus.isOpen ? 'bg-[#22C55E]' : 'bg-[#EA6A20]'
                    }`}
                  />
                  <span>{studioStatus.shortBadge}</span>
                </span>
              </div>
            </div>

            {/* Verified Social Profiles (Instagram + Threads) */}
            <div className="mt-2.5 grid grid-cols-2 gap-2.5">
              <TiltKeycap3D
                href={BRAND_PROFILE.instagramUrl}
                testId="channel-instagram-footer"
                icon={<InstagramSunsetGlyph className="w-[17px] h-[17px]" />}
                title="Instagram"
                subtitle="9,5 mil · 1.417 posts"
              />

              <TiltKeycap3D
                href={BRAND_PROFILE.threadsUrl}
                testId="channel-threads"
                icon={<ThreadsGlyph className="w-[17px] h-[17px] text-[#F6F2EC]" />}
                title="Threads"
                subtitle={BRAND_PROFILE.instagramHandle}
              />
            </div>

            <footer className="mt-5 text-center space-y-0.5 text-[10.5px] text-[#8A8077]">
              <p className="text-[#A99F96]">
                {BRAND_PROFILE.brandName} · {BRAND_PROFILE.awardLabel}
              </p>
              <p>Agendamentos &amp; orçamentos via WhatsApp · {primaryChannel.displayPhone}</p>
            </footer>
          </section>
        </div>

        {/* INTERACTIVE SHEETS & LIGHTBOX */}
        <AnimatePresence mode="wait">
          {quoteModal ? (
            <QuoteBuilderSheet
              key="quote-sheet"
              initialService={quoteModal.service}
              initialStyleLabel={quoteModal.styleLabel}
              onClose={() => setQuoteModal(null)}
            />
          ) : activeReel ? (
            <CinemaReelModal
              key="cinema-reel-modal"
              reel={activeReel}
              onSelectReel={(reel) => setActiveReel(reel)}
              onClose={() => setActiveReel(null)}
            />
          ) : activeGuideModal ? (
            <StudioGuidesSheet
              key="studio-guides-sheet"
              activeModalId={activeGuideModal}
              onSelectModalId={(id) => setActiveGuideModal(id)}
              onClose={() => setActiveGuideModal(null)}
              onWatchReel={(reel) => {
                setActiveGuideModal(null);
                setActiveReel(reel);
              }}
            />
          ) : lightboxIndex !== null && filteredHighlights.length > 0 ? (
            <PortfolioLightboxModal
              key="portfolio-lightbox"
              items={filteredHighlights}
              activeIndex={lightboxIndex}
              onSelectIndex={(idx) => setLightboxIndex(idx)}
              onClose={() => setLightboxIndex(null)}
              onOpenGuide={(id) => {
                setLightboxIndex(null);
                setActiveGuideModal(id);
              }}
              onOpenQuoteWithItem={(service, styleLabel) => {
                setLightboxIndex(null);
                setQuoteModal({ service, styleLabel });
              }}
            />
          ) : null}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
