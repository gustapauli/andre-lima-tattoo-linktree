import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  ArrowUpRight,
  ChevronDown,
  MapPin,
  MoveHorizontal,
  Play,
  Star,
  Volume2,
} from 'lucide-react';
import {
  BRAND_PROFILE,
  CuratedHighlightItem,
  LOOKBOOK_FILTERS,
  LookbookFilterKey,
  QuoteServiceType,
  REAL_GOOGLE_REVIEWS,
  REELS_SHOWCASE,
  ReelVideoItem,
  STORE_HOURS,
  STUDIO_FAQS,
  STUDIO_MODALS,
  StudioModalId,
  StudioOpenStatus,
  WHATSAPP_CHANNELS,
  buildWhatsAppUrl,
} from '../utils/brandLogic';
import { ResilientImage } from './ResilientImage';
import {
  GoogleG,
  GoogleMapsGlyph,
  InstagramSunsetGlyph,
  ThreadsGlyph,
  WhatsAppGlyph,
} from './BrandGlyphs';

interface DesktopStudioExperienceProps {
  lookbookFilter: LookbookFilterKey;
  onChangeFilter: (key: LookbookFilterKey) => void;
  filteredHighlights: CuratedHighlightItem[];
  activeFilterLabel: string;
  studioStatus: StudioOpenStatus;
  onOpenQuote: (service: QuoteServiceType, styleLabel?: string) => void;
  onOpenLightboxIndex: (index: number) => void;
  onOpenGuideModal: (id: StudioModalId) => void;
  onOpenReel: (reel: ReelVideoItem) => void;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;
const INITIAL_GALLERY_COUNT = 14;
const LOAD_MORE_STEP = 14;

const NAV_ITEMS = [
  { id: 'desktop-obras', label: 'Obras' },
  { id: 'desktop-coberturas', label: 'Coberturas' },
  { id: 'desktop-bastidores', label: 'Bastidores' },
  { id: 'desktop-avaliacoes', label: 'Avaliações' },
  { id: 'desktop-estudio', label: 'Estúdio' },
] as const;

const SPECIALTY_ROWS: {
  id: StudioModalId;
  num: string;
  title: string;
  shortDesc: string;
  thumbSrc: string;
  thumbPos: string;
}[] = [
  {
    id: 'realismo',
    num: '01',
    title: 'Realismo & Black & Grey',
    shortDesc: 'Textura profunda, luz e sombra precisas premiadas em 1º lugar em Bertioga.',
    thumbSrc: '/images/destaque-01-onca-realismo.webp',
    thumbPos: '50% 34%',
  },
  {
    id: 'coberturas',
    num: '02',
    title: 'Coberturas (Cover-up)',
    shortDesc: 'Planejamento anatômico para transformar ou cobrir tatuagens antigas com acabamento sólido.',
    thumbSrc: '/images/destaque-19-espartano-cobertura.webp',
    thumbPos: '50% 38%',
  },
  {
    id: 'femininas-colorido',
    num: '03',
    title: 'Femininas, Florais & Colorido',
    shortDesc: 'Traços delicados, florais orgânicos, ornamentais e preenchimento colorido vibrante.',
    thumbSrc: '/images/destaque-16-oriental-colorido.webp',
    thumbPos: '50% 42%',
  },
  {
    id: 'studio',
    num: '04',
    title: 'Sua Sessão, Higiene & Prêmio',
    shortDesc: 'Ambiente limpo, confortável e premiado no Centro de Bertioga com ajuste livre do decalque.',
    thumbSrc: BRAND_PROFILE.awardPhotoUrl,
    thumbPos: '50% 24%',
  },
];

// Asymmetric editorial rhythm (7 items per balanced block, zero orphan gaps)
function getEditorialSlotClass(idx: number): string {
  const pattern = idx % 7;
  if (pattern === 0) return 'col-span-6 row-span-2 min-h-[560px]';
  if (pattern === 1) return 'col-span-3 row-span-1 min-h-[272px]';
  if (pattern === 2) return 'col-span-3 row-span-1 min-h-[272px]';
  if (pattern === 3) return 'col-span-6 row-span-1 min-h-[272px]';
  if (pattern === 4) return 'col-span-4 row-span-1 min-h-[380px]';
  if (pattern === 5) return 'col-span-4 row-span-1 min-h-[380px]';
  return 'col-span-4 row-span-1 min-h-[380px]';
}

function getAuthorInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'AL';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/**
 * Architectural Scroll-Parallax Artwork Frame:
 * - Curtain clip-path reveal on entry
 * - Continuous internal vertical parallax on scroll
 * - Clean monochrome hover reveal (zero borders, zero glow)
 */
interface EditorialArtworkFrameProps {
  item: CuratedHighlightItem;
  idx: number;
  isHeroItem: boolean;
  onClick: () => void;
}

function EditorialArtworkFrame({
  item,
  idx,
  isHeroItem,
  onClick,
}: EditorialArtworkFrameProps) {
  const frameRef = useRef<HTMLButtonElement>(null);
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  });
  const innerY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <motion.button
      ref={frameRef}
      layout
      type="button"
      data-testid={`desktop-work-card-${item.id}`}
      initial={{ opacity: 0, clipPath: 'inset(8% 0% 0% 0%)', y: 20 }}
      whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.65,
        delay: Math.min((idx % 7) * 0.04, 0.22),
        ease: EASE_EDITORIAL,
      }}
      onClick={onClick}
      className={`group relative rounded-[4px] overflow-hidden bg-[#111111] text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[#F5F3EF] ${getEditorialSlotClass(
        idx
      )}`}
    >
      <motion.div
        style={{ y: innerY }}
        className="absolute -inset-y-[8%] inset-x-0 will-change-transform"
      >
        <ResilientImage
          src={item.imageSrc}
          alt={item.title}
          loading={idx < 6 ? 'eager' : 'lazy'}
          decoding="async"
          style={{ objectPosition: item.imageObjectPosition ?? '50% 36%' }}
          className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
        />
      </motion.div>

      {/* Monochrome Scrim */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-400 ${
          isHeroItem ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
        }`}
        style={{
          background:
            'linear-gradient(180deg, rgba(8,8,8,0) 45%, rgba(8,8,8,0.88) 100%)',
        }}
      />

      <div
        className={`pointer-events-none absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-4 transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isHeroItem
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0'
        }`}
      >
        <div className="min-w-0">
          <span className="block text-[10.5px] uppercase tracking-[0.14em] text-[#C8C3BC] font-medium">
            {item.categoryTag}
          </span>
          <p
            className={`font-display font-semibold text-[#F5F3EF] leading-tight truncate mt-1 ${
              isHeroItem ? 'text-[22px]' : 'text-[16px]'
            }`}
          >
            {item.shortTitle}
          </p>
        </div>
        <ArrowUpRight className="w-4 h-4 text-[#F5F3EF] shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>
    </motion.button>
  );
}

/**
 * Scroll-Driven Automatic Before/After Cover-up Reveal (Monochrome Studio Finish):
 * Sweeps smoothly from "Antes" to "Depois" as you scroll, with optional manual drag.
 */
interface ScrollRevealCoverupProps {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel: string;
  afterLabel: string;
  caption: string;
}

function ScrollRevealCoverup({
  beforeSrc,
  afterSrc,
  beforeLabel,
  afterLabel,
  caption,
}: ScrollRevealCoverupProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [manualOverride, setManualOverride] = useState<number | null>(null);
  const draggingRef = useRef(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'center center'],
  });

  const autoSplitRaw = useTransform(scrollYProgress, [0.15, 0.85], [84, 14]);
  const smoothAutoSplit = useSpring(autoSplitRaw, { stiffness: 90, damping: 24, mass: 0.5 });

  const [displayPercent, setDisplayPercent] = useState<number>(84);

  useEffect(() => {
    const unsubscribe = smoothAutoSplit.on('change', (val) => {
      if (manualOverride === null) {
        setDisplayPercent(val);
      }
    });
    return () => unsubscribe();
  }, [smoothAutoSplit, manualOverride]);

  const activePercent = manualOverride !== null ? manualOverride : displayPercent;

  const updateSplitFromClientX = (clientX: number) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = ((clientX - rect.left) / rect.width) * 100;
    setManualOverride(Math.max(6, Math.min(94, ratio)));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore
    }
    updateSplitFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateSplitFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false;
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setManualOverride(Math.max(6, activePercent - 6));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setManualOverride(Math.min(94, activePercent + 6));
    }
  };

  return (
    <figure ref={containerRef} className="space-y-3.5">
      <div
        ref={frameRef}
        role="slider"
        tabIndex={0}
        aria-label="Comparar antes e depois da cobertura"
        aria-valuemin={6}
        aria-valuemax={94}
        aria-valuenow={Math.round(activePercent)}
        data-testid="desktop-coverup-scroll-reveal"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        className="relative w-full aspect-[4/5] max-h-[560px] rounded-[4px] overflow-hidden bg-[#0A0A0A] select-none touch-none cursor-ew-resize focus:outline-none focus-visible:ring-1 focus-visible:ring-[#F5F3EF]"
      >
        <ResilientImage
          src={afterSrc}
          alt="Depois da cobertura — Guerreiro Espartano Caveira"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover object-[50%_38%] pointer-events-none"
        />

        <div
          className="absolute inset-0 pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - activePercent}% 0 0)` }}
        >
          <ResilientImage
            src={beforeSrc}
            alt="Antes da cobertura — Tatuagem antiga"
            loading="eager"
            className="w-full h-full object-cover object-[50%_46%]"
          />
        </div>

        {/* Crisp 1px White Architectural Divider */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 w-[1px] bg-[#F5F3EF]"
          style={{ left: `${activePercent}%`, transform: 'translateX(-50%)' }}
        >
          <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#0A0A0A]/90 border border-[#F5F3EF]/80 text-[#F5F3EF] flex items-center justify-center">
            <MoveHorizontal className="w-4 h-4" />
          </span>
        </div>

        <span className="pointer-events-none absolute top-4 left-4 text-[10.5px] uppercase tracking-[0.16em] font-medium text-[#F5F3EF] bg-black/65 px-2.5 py-1">
          {beforeLabel}
        </span>
        <span className="pointer-events-none absolute top-4 right-4 text-[10.5px] uppercase tracking-[0.16em] font-medium text-[#080808] bg-[#F5F3EF] px-2.5 py-1">
          {afterLabel}
        </span>
      </div>

      <figcaption className="flex items-center justify-between gap-3 text-[12px] text-[#8E8A84]">
        <span>{caption}</span>
        {manualOverride !== null ? (
          <button
            type="button"
            onClick={() => setManualOverride(null)}
            className="text-[#F5F3EF] shrink-0 underline underline-offset-4"
          >
            Voltar ao scroll
          </button>
        ) : (
          <span className="text-[#C8C3BC] shrink-0">
            Role ou arraste
          </span>
        )}
      </figcaption>
    </figure>
  );
}

/**
 * Dual-Track Scroll-Linked Kinetic Filmstrip:
 * Moves smoothly horizontally in opposite directions on scroll.
 */
interface KineticFilmstripProps {
  items: CuratedHighlightItem[];
  onSelectIndex: (index: number) => void;
}

function KineticFilmstrip({ items, onSelectIndex }: KineticFilmstripProps) {
  const stripRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stripRef,
    offset: ['start end', 'end start'],
  });

  const xRowTop = useTransform(scrollYProgress, [0, 1], ['2%', '-16%']);
  const xRowBottom = useTransform(scrollYProgress, [0, 1], ['-14%', '4%']);

  const rowTop = items.slice(0, 8);
  const rowBottom = items.slice(8, 16);

  if (rowTop.length < 4 || rowBottom.length < 4) return null;

  return (
    <section
      ref={stripRef}
      aria-label="Galeria em movimento"
      className="w-full py-14 overflow-x-clip border-y border-white/[0.07]"
    >
      <div className="space-y-4">
        <motion.div
          style={{ x: xRowTop }}
          className="flex gap-4 will-change-transform px-6"
        >
          {rowTop.map((item, idx) => (
            <button
              key={`top-${item.id}`}
              type="button"
              onClick={() => onSelectIndex(idx)}
              className="group relative shrink-0 w-[260px] xl:w-[310px] aspect-[4/3] rounded-[3px] overflow-hidden bg-[#111111] text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[#F5F3EF]"
            >
              <ResilientImage
                src={item.imageSrc}
                alt={item.title}
                loading="lazy"
                style={{ objectPosition: item.imageObjectPosition ?? '50% 36%' }}
                className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background:
                    'linear-gradient(180deg, transparent 42%, rgba(8,8,8,0.88) 100%)',
                }}
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3.5 opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                <p className="font-display text-[13.5px] font-medium text-[#F5F3EF] truncate">
                  {item.shortTitle}
                </p>
              </div>
            </button>
          ))}
        </motion.div>

        <motion.div
          style={{ x: xRowBottom }}
          className="flex gap-4 will-change-transform px-6"
        >
          {rowBottom.map((item, idx) => (
            <button
              key={`bot-${item.id}`}
              type="button"
              onClick={() => onSelectIndex(idx + 8)}
              className="group relative shrink-0 w-[260px] xl:w-[310px] aspect-[4/3] rounded-[3px] overflow-hidden bg-[#111111] text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[#F5F3EF]"
            >
              <ResilientImage
                src={item.imageSrc}
                alt={item.title}
                loading="lazy"
                style={{ objectPosition: item.imageObjectPosition ?? '50% 36%' }}
                className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background:
                    'linear-gradient(180deg, transparent 42%, rgba(8,8,8,0.88) 100%)',
                }}
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3.5 opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                <p className="font-display text-[13.5px] font-medium text-[#F5F3EF] truncate">
                  {item.shortTitle}
                </p>
              </div>
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export function DesktopStudioExperience({
  lookbookFilter,
  onChangeFilter,
  filteredHighlights,
  activeFilterLabel,
  studioStatus,
  onOpenQuote,
  onOpenLightboxIndex,
  onOpenGuideModal,
  onOpenReel,
}: DesktopStudioExperienceProps) {
  const [navScrolled, setNavScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState<string>('desktop-obras');
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_GALLERY_COUNT);
  const [activeSpotlightIndex, setActiveSpotlightIndex] = useState<number>(0);
  const [openFaqId, setOpenFaqId] = useState<string | null>(STUDIO_FAQS[0]?.id ?? null);
  const [showAllReviews, setShowAllReviews] = useState(false);

  const heroSectionRef = useRef<HTMLElement>(null);
  const spotlightVideoRef = useRef<HTMLVideoElement>(null);

  const primaryChannel = WHATSAPP_CHANNELS[0];
  const coverupModal = useMemo(
    () => STUDIO_MODALS.find((m) => m.id === 'coberturas'),
    []
  );

  // Thin monochrome scroll progress line
  const { scrollYProgress: pageProgress } = useScroll();
  const smoothPageProgress = useSpring(pageProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  // Gentle mouse parallax on Hero portrait
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 100, damping: 24, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 100, damping: 24, mass: 0.5 });
  const portraitX = useTransform(smoothX, [-1, 1], [-8, 8]);
  const portraitY = useTransform(smoothY, [-1, 1], [-6, 6]);

  // Continuous scroll-linked Hero depth
  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroSectionRef,
    offset: ['start start', 'end start'],
  });
  const heroPortraitScrollY = useTransform(heroScrollProgress, [0, 1], [0, 100]);
  const heroPortraitScale = useTransform(heroScrollProgress, [0, 1], [1, 1.08]);
  const heroTextScrollY = useTransform(heroScrollProgress, [0, 1], [0, -40]);
  const heroTextOpacity = useTransform(heroScrollProgress, [0, 0.85], [1, 0.25]);

  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 32);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const elements = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveNav(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setVisibleCount(INITIAL_GALLERY_COUNT);
  }, [lookbookFilter]);

  const activeSpotlightReel = REELS_SHOWCASE[activeSpotlightIndex] ?? REELS_SHOWCASE[0];

  useEffect(() => {
    const vid = spotlightVideoRef.current;
    if (!vid) return;
    vid.muted = true;
    vid.defaultMuted = true;
    vid.play().catch(() => {
      // Poster fallback
    });
  }, [activeSpotlightReel.videoSrc]);

  const shownWorks = filteredHighlights.slice(0, visibleCount);
  const remainingWorks = Math.max(0, filteredHighlights.length - shownWorks.length);
  const visibleReviews = showAllReviews ? REAL_GOOGLE_REVIEWS : REAL_GOOGLE_REVIEWS.slice(0, 3);

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
    mouseY.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
  };

  const handleHeroPointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen w-full bg-[#080808] text-[#F5F3EF] relative overflow-x-clip">
      {/* Hairline Monochrome Scroll Progress */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothPageProgress, transformOrigin: '0% 50%' }}
        className="fixed top-0 left-0 right-0 h-[1.5px] bg-[#F5F3EF] z-50 pointer-events-none"
      />

      {/* 1. ARCHITECTURAL STICKY HEADER (No pills, no dots, no glow) */}
      <header
        className={`sticky top-0 z-40 transition-colors duration-300 border-b ${
          navScrolled
            ? 'bg-[#080808]/92 backdrop-blur-md border-white/[0.1]'
            : 'bg-[#080808] border-white/[0.06]'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-8 xl:px-14 h-[72px] flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-3 shrink-0 text-left"
          >
            <div className="w-8 h-8 rounded-full overflow-hidden border border-white/[0.14] bg-[#141414]">
              <ResilientImage
                src={BRAND_PROFILE.profileAvatarUrl}
                alt={BRAND_PROFILE.brandName}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-display text-[15px] font-semibold tracking-[-0.02em] text-[#F5F3EF]">
              André Lima Tattoo
            </span>
          </button>

          {/* Pure Underline Navigation */}
          <nav aria-label="Navegação principal" className="flex items-center gap-8 h-full">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`relative h-full inline-flex items-center text-[13px] tracking-[0.01em] transition-colors duration-200 ${
                    isActive ? 'text-[#F5F3EF] font-medium' : 'text-[#8E8A84] hover:text-[#F5F3EF]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="desktop-nav-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#F5F3EF]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-5 shrink-0">
            <a
              href={BRAND_PROFILE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram André Lima Tattoo"
              className="text-[#8E8A84] hover:text-[#F5F3EF] transition-colors"
            >
              <InstagramSunsetGlyph className="w-[17px] h-[17px]" />
            </a>
            <button
              type="button"
              onClick={() => onOpenQuote('tattoo')}
              className="h-9 px-5 bg-[#F5F3EF] hover:bg-white text-[#080808] rounded-[3px] text-[12.5px] font-semibold tracking-[0.01em] inline-flex items-center gap-2 transition-colors"
            >
              <span>Orçamento</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* 2. PURE EDITORIAL HERO — Unobstructed portrait, crisp monochrome typography */}
        <section
          ref={heroSectionRef}
          onPointerMove={handleHeroPointerMove}
          onPointerLeave={handleHeroPointerLeave}
          className="max-w-[1440px] mx-auto px-8 xl:px-14 pt-10 pb-20 xl:pt-14 xl:pb-24 grid grid-cols-12 gap-12 xl:gap-16 items-center min-h-[calc(100vh-72px)] max-h-[960px]"
        >
          {/* Left Typographic Narrative */}
          <motion.div
            style={{ y: heroTextScrollY, opacity: heroTextOpacity }}
            className="col-span-6 space-y-9 will-change-transform"
          >
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
              className="text-[11.5px] uppercase tracking-[0.18em] text-[#9E9A93] font-medium"
            >
              {BRAND_PROFILE.awardLabel} — {BRAND_PROFILE.cityState}
            </motion.p>

            <div>
              <h1 className="font-display font-semibold tracking-[-0.04em] leading-[0.95] text-[clamp(52px,5.2vw,84px)] text-[#F5F3EF]">
                <span className="block overflow-hidden pb-1">
                  <motion.span
                    className="block"
                    initial={{ y: '108%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.85, delay: 0.06, ease: EASE_EDITORIAL }}
                  >
                    Arte na pele
                  </motion.span>
                </span>
                <span className="block overflow-hidden pb-1">
                  <motion.span
                    className="block text-[#A8A49E]"
                    initial={{ y: '108%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.85, delay: 0.16, ease: EASE_EDITORIAL }}
                  >
                    feita para durar.
                  </motion.span>
                </span>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.28, ease: EASE_EDITORIAL }}
                className="mt-7 text-[16px] xl:text-[17.5px] leading-[1.68] text-[#A8A49E] max-w-[490px]"
              >
                Realismo, Black &amp; Grey, Colorido e Coberturas autorais no Centro de Bertioga.
                Atendimento exclusivo, higiene rigorosa e orçamento individual via WhatsApp.
              </motion.p>
            </div>

            {/* Sharp Architectural Buttons (Zero glow, zero pills) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.68, delay: 0.36, ease: EASE_EDITORIAL }}
              className="flex items-center gap-4 pt-1"
            >
              <button
                type="button"
                data-testid="desktop-hero-quote-cta"
                onClick={() => onOpenQuote('tattoo')}
                className="h-[52px] px-7 bg-[#F5F3EF] hover:bg-white text-[#080808] rounded-[3px] text-[14px] font-semibold tracking-[0.01em] inline-flex items-center gap-2.5 transition-colors"
              >
                <WhatsAppGlyph className="w-4 h-4 shrink-0" />
                <span>Solicitar orçamento</span>
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('desktop-obras')}
                className="h-[52px] px-7 border border-white/[0.22] hover:border-[#F5F3EF] text-[#F5F3EF] rounded-[3px] text-[14px] font-medium inline-flex items-center gap-2 transition-colors"
              >
                <span>Ver {filteredHighlights.length} obras</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </motion.div>

            {/* Clean Typographic Metadata */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.72, delay: 0.46 }}
              className="pt-8 border-t border-white/[0.09] grid grid-cols-3 gap-8 max-w-[520px]"
            >
              <div>
                <p className="font-display text-[26px] font-semibold text-[#F5F3EF] tabular-nums-metric flex items-center gap-1.5 leading-none">
                  <span>{BRAND_PROFILE.rating}</span>
                  <Star className="w-4 h-4 fill-[#F5F3EF] text-[#F5F3EF]" />
                </p>
                <p className="text-[12px] text-[#8E8A84] mt-2">
                  {BRAND_PROFILE.reviewsCount} avaliações Google
                </p>
              </div>
              <div>
                <p className="font-display text-[26px] font-semibold text-[#F5F3EF] tabular-nums-metric leading-none">
                  55
                </p>
                <p className="text-[12px] text-[#8E8A84] mt-2">
                  Obras catalogadas
                </p>
              </div>
              <div>
                <p className="font-display text-[26px] font-semibold text-[#F5F3EF] tabular-nums-metric leading-none">
                  9,5 mil
                </p>
                <p className="text-[12px] text-[#8E8A84] mt-2">
                  Seguidores Instagram
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.72, delay: 0.54 }}
              className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[12.5px] text-[#9E9A93]"
            >
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F5F3EF] transition-colors tabular-nums-metric"
              >
                {primaryChannel.displayPhone}
              </a>
              <span className="text-[#4A4743]" aria-hidden="true">·</span>
              <span>{studioStatus.statusLabel}</span>
              <span className="text-[#4A4743]" aria-hidden="true">·</span>
              <a
                href={BRAND_PROFILE.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F5F3EF] transition-colors"
              >
                Centro, Bertioga/SP
              </a>
            </motion.div>
          </motion.div>

          {/* Right Unobstructed Portrait Frame (Zero floating cards overlapping!) */}
          <div className="col-span-6 flex justify-end">
            <motion.div
              initial={{ opacity: 0, clipPath: 'inset(10% 0% 0% 0%)' }}
              animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
              transition={{ duration: 1.0, delay: 0.1, ease: EASE_EDITORIAL }}
              style={{ x: portraitX, y: portraitY }}
              className="relative w-full max-w-[560px] aspect-[4/5] rounded-[4px] overflow-hidden bg-[#111111]"
            >
              <motion.div
                initial={{ scale: 1.12 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.3, ease: EASE_EDITORIAL }}
                style={{ y: heroPortraitScrollY, scale: heroPortraitScale }}
                className="w-full h-full will-change-transform"
              >
                <ResilientImage
                  src={BRAND_PROFILE.heroPortraitUrl}
                  alt="André Lima — Tatuador premiado em 1º lugar Melhores do Ano 2026 em Bertioga/SP"
                  loading="eager"
                  className="w-full h-full object-cover object-[50%_18%]"
                />
              </motion.div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(8,8,8,0) 64%, rgba(8,8,8,0.68) 100%)',
                }}
              />
            </motion.div>
          </div>
        </section>

        {/* 3. KINETIC SCROLL-LINKED FILMSTRIP */}
        <KineticFilmstrip
          items={filteredHighlights}
          onSelectIndex={onOpenLightboxIndex}
        />

        {/* 4. ASYMMETRIC EDITORIAL PORTFOLIO (Zero boxy cards, scroll parallax inside every photo) */}
        <section
          id="desktop-obras"
          className="max-w-[1440px] mx-auto px-8 xl:px-14 py-24 scroll-mt-20"
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
            className="flex items-end justify-between gap-8 mb-10"
          >
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#8E8A84] font-medium">
                Portfólio Curado
              </p>
              <h2 className="font-display text-[clamp(32px,3vw,46px)] font-semibold tracking-[-0.035em] text-[#F5F3EF] mt-2 leading-[1.06]">
                Obras reais em pele.
              </h2>
            </div>

            <p className="text-[13px] text-[#8E8A84] tabular-nums-metric">
              Exibindo {shownWorks.length} de {filteredHighlights.length} em {activeFilterLabel}
            </p>
          </motion.div>

          {/* Underline Filter Bar (Zero pills) */}
          <div className="flex items-center gap-8 mb-12 border-b border-white/[0.09]">
            {LOOKBOOK_FILTERS.map((tab) => {
              const active = tab.key === lookbookFilter;
              return (
                <button
                  key={tab.key}
                  type="button"
                  data-testid={`desktop-filter-${tab.key}`}
                  onClick={() => onChangeFilter(tab.key)}
                  className={`relative pb-4 text-[13.5px] transition-colors duration-200 ${
                    active ? 'text-[#F5F3EF] font-medium' : 'text-[#8E8A84] hover:text-[#F5F3EF]'
                  }`}
                >
                  <span>{tab.label}</span>
                  {active && (
                    <motion.span
                      layoutId="desktop-portfolio-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                      className="absolute bottom-[-1px] left-0 right-0 h-[1.5px] bg-[#F5F3EF]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <motion.div
            layout
            className="grid grid-cols-12 gap-4 xl:gap-5 auto-rows-fr"
          >
            <AnimatePresence mode="popLayout">
              {shownWorks.map((item, idx) => (
                <EditorialArtworkFrame
                  key={`${lookbookFilter}-${item.id}`}
                  item={item}
                  idx={idx}
                  isHeroItem={idx === 0}
                  onClick={() => onOpenLightboxIndex(idx)}
                />
              ))}
            </AnimatePresence>
          </motion.div>

          {remainingWorks > 0 && (
            <div className="mt-14 flex justify-center">
              <button
                type="button"
                data-testid="desktop-catalog-load-more"
                onClick={() => setVisibleCount((prev) => prev + LOAD_MORE_STEP)}
                className="h-12 px-8 border border-white/[0.22] hover:border-[#F5F3EF] rounded-[3px] text-[13.5px] font-medium text-[#F5F3EF] inline-flex items-center gap-2 transition-colors tabular-nums-metric"
              >
                <span>Mostrar mais obras ({remainingWorks} restantes)</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </section>

        {/* 5. SCROLL-REVEALING BEFORE/AFTER COVER-UP & SPECIALTIES */}
        <section
          id="desktop-coberturas"
          className="w-full bg-[#0C0C0C] border-y border-white/[0.08] py-28 scroll-mt-20"
        >
          <div className="max-w-[1440px] mx-auto px-8 xl:px-14 grid grid-cols-12 gap-14 xl:gap-20 items-center">
            <div className="col-span-5">
              {coverupModal?.beforeAfterPair ? (
                <ScrollRevealCoverup
                  beforeSrc={coverupModal.beforeAfterPair.beforeSrc}
                  afterSrc={coverupModal.beforeAfterPair.afterSrc}
                  beforeLabel={coverupModal.beforeAfterPair.beforeLabel}
                  afterLabel={coverupModal.beforeAfterPair.afterLabel}
                  caption={coverupModal.beforeAfterPair.caption}
                />
              ) : null}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
              className="col-span-7"
            >
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#8E8A84] font-medium">
                Especialidades &amp; Coberturas
              </p>
              <h2 className="font-display text-[clamp(30px,2.8vw,44px)] font-semibold tracking-[-0.035em] text-[#F5F3EF] mt-2 leading-[1.08]">
                Transformação precisa, do decalque à cicatrização.
              </h2>
              <p className="mt-4 text-[15px] text-[#A8A49E] leading-relaxed max-w-[560px]">
                Conforme você rola a página, a cobertura ao lado se revela automaticamente —
                você também pode arrastar para comparar qualquer detalhe.
              </p>

              <div className="mt-10 divide-y divide-white/[0.09] border-y border-white/[0.09]">
                {SPECIALTY_ROWS.map((row) => (
                  <button
                    key={row.id}
                    type="button"
                    onClick={() => onOpenGuideModal(row.id)}
                    className="group w-full py-5 flex items-center gap-6 text-left transition-colors hover:bg-white/[0.015]"
                  >
                    <span className="font-display text-[12.5px] font-medium text-[#78746E] tabular-nums-metric">
                      {row.num}
                    </span>

                    <div className="w-14 h-14 rounded-[2px] overflow-hidden bg-[#141414] shrink-0">
                      <ResilientImage
                        src={row.thumbSrc}
                        alt={row.title}
                        loading="lazy"
                        style={{ objectPosition: row.thumbPos }}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-106"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-[19px] font-medium text-[#F5F3EF] group-hover:text-white transition-colors">
                        {row.title}
                      </h3>
                      <p className="text-[13.5px] text-[#8E8A84] mt-0.5 leading-snug">
                        {row.shortDesc}
                      </p>
                    </div>

                    <ArrowUpRight className="w-4 h-4 text-[#8E8A84] group-hover:text-[#F5F3EF] shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                ))}
              </div>

              <div className="mt-9 flex items-center gap-5">
                <button
                  type="button"
                  onClick={() => onOpenQuote('cobertura')}
                  className="h-11 px-6 bg-[#F5F3EF] hover:bg-white text-[#080808] rounded-[3px] text-[13px] font-semibold inline-flex items-center gap-2 transition-colors"
                >
                  <WhatsAppGlyph className="w-4 h-4" />
                  <span>Avaliar cobertura</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenGuideModal('coberturas')}
                  className="text-[13px] font-medium text-[#C8C3BC] hover:text-[#F5F3EF] underline underline-offset-4 transition-colors"
                >
                  Abrir guia de coberturas
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 6. BASTIDORES & CINEMA REELS */}
        <section
          id="desktop-bastidores"
          className="max-w-[1440px] mx-auto px-8 xl:px-14 py-24 scroll-mt-20"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
            className="flex items-end justify-between gap-6 mb-10"
          >
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#8E8A84] font-medium">
                Em Sessão &amp; Bastidores
              </p>
              <h2 className="font-display text-[clamp(30px,2.8vw,42px)] font-semibold tracking-[-0.035em] text-[#F5F3EF] mt-2 leading-[1.08]">
                O estúdio em movimento.
              </h2>
            </div>
            <p className="text-[13px] text-[#8E8A84] tabular-nums-metric">
              {REELS_SHOWCASE.length} vídeos reais
            </p>
          </motion.div>

          <div className="grid grid-cols-12 gap-6 items-stretch">
            <motion.button
              type="button"
              initial={{ opacity: 0, clipPath: 'inset(6% 0% 0% 0%)' }}
              whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.72, ease: EASE_EDITORIAL }}
              onClick={() => onOpenReel(activeSpotlightReel)}
              className="col-span-5 group relative rounded-[4px] overflow-hidden bg-[#111111] min-h-[540px] text-left"
            >
              <video
                ref={spotlightVideoRef}
                key={activeSpotlightReel.videoSrc}
                src={activeSpotlightReel.videoSrc}
                poster={activeSpotlightReel.thumbnailSrc}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(8,8,8,0) 48%, rgba(8,8,8,0.92) 100%)',
                }}
              />

              <div className="absolute inset-x-0 bottom-0 p-7 flex items-end justify-between gap-4">
                <div className="min-w-0">
                  <span className="block text-[10.5px] uppercase tracking-[0.14em] text-[#C8C3BC] font-medium">
                    {activeSpotlightReel.category}
                  </span>
                  <h3 className="font-display text-[22px] font-semibold text-[#F5F3EF] leading-tight mt-1">
                    {activeSpotlightReel.shortTitle}
                  </h3>
                  <p className="text-[13px] text-[#A8A49E] mt-1.5 line-clamp-2 max-w-[340px]">
                    {activeSpotlightReel.captionSummary}
                  </p>
                </div>

                <span className="w-11 h-11 rounded-full bg-black/60 border border-white/30 flex items-center justify-center shrink-0 group-hover:bg-[#F5F3EF] group-hover:text-[#080808] transition-colors">
                  <Volume2 className="w-4 h-4" />
                </span>
              </div>
            </motion.button>

            <div className="col-span-7 grid grid-cols-3 gap-4">
              {REELS_SHOWCASE.map((reel, idx) => {
                const isSelected = idx === activeSpotlightIndex;
                return (
                  <motion.button
                    key={reel.id}
                    type="button"
                    initial={{ opacity: 0, clipPath: 'inset(8% 0% 0% 0%)' }}
                    whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                    viewport={{ once: true, amount: 0.08 }}
                    transition={{
                      duration: 0.52,
                      delay: idx * 0.04,
                      ease: EASE_EDITORIAL,
                    }}
                    onMouseEnter={() => setActiveSpotlightIndex(idx)}
                    onClick={() => onOpenReel(reel)}
                    className={`group relative rounded-[4px] overflow-hidden bg-[#111111] text-left min-h-[262px] transition-all duration-300 ${
                      isSelected ? 'ring-1 ring-[#F5F3EF]' : 'ring-1 ring-white/[0.06]'
                    }`}
                  >
                    <ResilientImage
                      src={reel.thumbnailSrc}
                      alt={reel.title}
                      loading="lazy"
                      style={{ objectPosition: reel.thumbnailPosition ?? '50% 38%' }}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-106"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(8,8,8,0.06) 0%, rgba(8,8,8,0.2) 50%, rgba(8,8,8,0.88) 100%)',
                      }}
                    />

                    <span className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-black/60 border border-white/25 flex items-center justify-center group-hover:bg-[#F5F3EF] group-hover:text-[#080808] transition-colors">
                      <Play className="w-3 h-3 fill-current ml-0.5" />
                    </span>

                    <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4">
                      <p className="text-[10px] uppercase tracking-[0.12em] text-[#C8C3BC] font-medium">
                        {reel.category}
                      </p>
                      <p className="font-display text-[14.5px] font-medium text-[#F5F3EF] leading-tight mt-0.5 line-clamp-2">
                        {reel.shortTitle}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. GOOGLE REVIEWS — Hairline Magazine Quotes (ZERO boxed cards) */}
        <section
          id="desktop-avaliacoes"
          className="w-full bg-[#0C0C0C] border-y border-white/[0.08] py-24 scroll-mt-20"
        >
          <div className="max-w-[1440px] mx-auto px-8 xl:px-14">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
              className="flex items-end justify-between gap-6 pb-12 border-b border-white/[0.09]"
            >
              <div>
                <div className="inline-flex items-center gap-2.5 mb-3">
                  <GoogleG className="w-4 h-4" />
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#8E8A84] font-medium">
                    Avaliações verificadas no Google
                  </span>
                </div>
                <h2 className="font-display text-[clamp(30px,2.8vw,42px)] font-semibold tracking-[-0.035em] text-[#F5F3EF] leading-[1.08] flex items-center gap-3.5">
                  <span>Nota {BRAND_PROFILE.rating}</span>
                  <span className="inline-flex items-center gap-1" aria-label="5 estrelas">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} className="w-5 h-5 fill-[#F5F3EF] text-[#F5F3EF]" />
                    ))}
                  </span>
                </h2>
              </div>

              <a
                href={BRAND_PROFILE.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[13px] font-medium text-[#C8C3BC] hover:text-[#F5F3EF] underline underline-offset-4 transition-colors"
              >
                Avaliar no Google
              </a>
            </motion.div>

            <div className="grid grid-cols-3 divide-x divide-white/[0.08]">
              {visibleReviews.map((rev, idx) => (
                <motion.article
                  key={rev.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{
                    duration: 0.5,
                    delay: Math.min(idx * 0.05, 0.15),
                    ease: EASE_EDITORIAL,
                  }}
                  className="px-8 first:pl-0 last:pr-0 py-10 flex flex-col justify-between gap-8 border-b border-white/[0.06]"
                >
                  <div>
                    <div className="flex items-center gap-0.5 mb-5" aria-label="5 estrelas">
                      {Array.from({ length: rev.stars }).map((_, sIdx) => (
                        <Star key={sIdx} className="w-3.5 h-3.5 fill-[#C8C3BC] text-[#C8C3BC]" />
                      ))}
                    </div>
                    <p className="text-[15.5px] leading-[1.7] text-[#E6E3DD]">
                      “{rev.text}”
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    {rev.avatarSrc ? (
                      <ResilientImage
                        src={rev.avatarSrc}
                        alt={rev.author}
                        loading="lazy"
                        className="w-9 h-9 rounded-full object-cover border border-white/[0.15] shrink-0"
                      />
                    ) : (
                      <span className="w-9 h-9 rounded-full bg-[#1C1C1C] border border-white/[0.14] text-[#F5F3EF] text-[11px] font-semibold flex items-center justify-center shrink-0">
                        {getAuthorInitials(rev.author)}
                      </span>
                    )}
                    <div className="min-w-0">
                      <p className="text-[13.5px] font-medium text-[#F5F3EF] truncate">
                        {rev.author}
                      </p>
                      <p className="text-[11.5px] text-[#8E8A84] truncate">
                        {rev.timeAgo} · {rev.badge}
                      </p>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>

            {REAL_GOOGLE_REVIEWS.length > 3 && (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAllReviews((prev) => !prev)}
                  className="text-[13px] font-medium text-[#C8C3BC] hover:text-[#F5F3EF] underline underline-offset-4"
                >
                  {showAllReviews
                    ? 'Mostrar menos'
                    : `Ver todas as ${REAL_GOOGLE_REVIEWS.length} avaliações`}
                </button>
              </div>
            )}
          </div>
        </section>

        {/* 8. FAQ SPLIT */}
        <section className="max-w-[1440px] mx-auto px-8 xl:px-14 py-24 grid grid-cols-12 gap-14 items-start">
          <div className="col-span-4 sticky top-28">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#8E8A84] font-medium">
              Dúvidas Frequentes
            </p>
            <h2 className="font-display text-[clamp(28px,2.5vw,38px)] font-semibold tracking-[-0.035em] text-[#F5F3EF] mt-2 leading-[1.1]">
              Antes da sua sessão.
            </h2>
            <p className="text-[14.5px] text-[#8E8A84] mt-4 leading-relaxed">
              Qualquer dúvida sobre referência, cobertura ou tamanho — atendimento direto no WhatsApp.
            </p>
            <button
              type="button"
              onClick={() => onOpenQuote('tattoo')}
              className="mt-7 h-11 px-6 border border-white/[0.22] hover:border-[#F5F3EF] rounded-[3px] text-[13px] font-medium text-[#F5F3EF] inline-flex items-center gap-2 transition-colors"
            >
              <WhatsAppGlyph className="w-4 h-4" />
              <span>Falar no WhatsApp</span>
            </button>
          </div>

          <div className="col-span-8 divide-y divide-white/[0.09] border-y border-white/[0.09]">
            {STUDIO_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full py-6 flex items-center justify-between gap-6 text-left group"
                  >
                    <span className="font-display text-[18px] font-medium text-[#F5F3EF] group-hover:text-white transition-colors">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#A8A49E] shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen ? 'rotate-180' : 'rotate-0'
                      }`}
                    />
                  </button>
                  <div
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden min-h-0">
                      <p className="pb-6 pr-12 text-[14.5px] text-[#A8A49E] leading-[1.72]">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 9. ARCHITECTURAL FOOTER */}
        <footer
          id="desktop-estudio"
          className="border-t border-white/[0.09] bg-[#080808] scroll-mt-20"
        >
          <div className="max-w-[1440px] mx-auto px-8 xl:px-14 py-20 grid grid-cols-12 gap-12 items-end">
            <div className="col-span-7">
              <h2 className="font-display text-[clamp(34px,3.4vw,54px)] font-semibold tracking-[-0.035em] text-[#F5F3EF] leading-[1.04]">
                Pronto para o seu próximo projeto?
              </h2>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenQuote('tattoo')}
                  className="h-12 px-7 bg-[#F5F3EF] hover:bg-white text-[#080808] rounded-[3px] text-[14px] font-semibold inline-flex items-center gap-2.5 transition-colors"
                >
                  <WhatsAppGlyph className="w-4 h-4" />
                  <span>Solicitar orçamento</span>
                </button>
                <a
                  href={BRAND_PROFILE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-12 px-5 border border-white/[0.18] hover:border-[#F5F3EF] rounded-[3px] text-[13.5px] font-medium text-[#F5F3EF] inline-flex items-center gap-2 transition-colors"
                >
                  <InstagramSunsetGlyph className="w-4 h-4" />
                  <span>Instagram</span>
                </a>
                <a
                  href={BRAND_PROFILE.threadsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-12 px-5 border border-white/[0.18] hover:border-[#F5F3EF] rounded-[3px] text-[13.5px] font-medium text-[#F5F3EF] inline-flex items-center gap-2 transition-colors"
                >
                  <ThreadsGlyph className="w-4 h-4 text-[#F5F3EF]" />
                  <span>Threads</span>
                </a>
              </div>
            </div>

            <div className="col-span-5 space-y-4 border-l border-white/[0.09] pl-8">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C8C3BC] shrink-0 mt-1" />
                <div>
                  <p className="font-display text-[16px] font-medium text-[#F5F3EF]">
                    {BRAND_PROFILE.addressShort}
                  </p>
                  <p className="text-[13px] text-[#8E8A84] mt-0.5">
                    Bertioga - SP · CEP 11250-117
                  </p>
                </div>
              </div>
              <p className="text-[13px] text-[#A8A49E]">
                {STORE_HOURS.compactSchedule} · {studioStatus.shortBadge}
              </p>
              <a
                href={BRAND_PROFILE.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[13px] font-medium text-[#F5F3EF] underline underline-offset-4"
              >
                <GoogleMapsGlyph className="w-3.5 h-4" />
                <span>Abrir no Google Maps</span>
              </a>
            </div>
          </div>

          <div className="border-t border-white/[0.06]">
            <div className="max-w-[1440px] mx-auto px-8 xl:px-14 py-6 flex items-center justify-between text-[12px] text-[#78746E]">
              <p>
                {BRAND_PROFILE.brandName} · {BRAND_PROFILE.awardLabel} ({BRAND_PROFILE.awardSource})
              </p>
              <p className="tabular-nums-metric">
                WhatsApp oficial {primaryChannel.displayPhone}
              </p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
