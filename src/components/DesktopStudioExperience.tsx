import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  ArrowUpRight,
  ChevronDown,
  Clock,
  Expand,
  MapPin,
  MoveHorizontal,
  Play,
  SlidersHorizontal,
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

// Asymmetric editorial bento rhythm (7 items per complete balanced block)
function getEditorialSlotClass(idx: number): string {
  const pattern = idx % 7;
  if (pattern === 0) return 'col-span-6 row-span-2 min-h-[540px]';
  if (pattern === 1) return 'col-span-3 row-span-1 min-h-[262px]';
  if (pattern === 2) return 'col-span-3 row-span-1 min-h-[262px]';
  if (pattern === 3) return 'col-span-6 row-span-1 min-h-[262px]';
  if (pattern === 4) return 'col-span-4 row-span-1 min-h-[360px]';
  if (pattern === 5) return 'col-span-4 row-span-1 min-h-[360px]';
  return 'col-span-4 row-span-1 min-h-[360px]';
}

function getAuthorInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'AL';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/**
 * Scroll-reactive Editorial Artwork Card:
 * Curtain clip-path reveal + pointer 3D micro-tilt + warm copper specular sheen.
 */
interface EditorialArtworkCardProps {
  item: CuratedHighlightItem;
  idx: number;
  isHeroItem: boolean;
  onClick: () => void;
}

function EditorialArtworkCard({
  item,
  idx,
  isHeroItem,
  onClick,
}: EditorialArtworkCardProps) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(50);

  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [4.5, -4.5]), {
    stiffness: 240,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-5.5, 5.5]), {
    stiffness: 240,
    damping: 26,
  });
  const sheenBg = useMotionTemplate`radial-gradient(320px circle at ${sheenX}% ${sheenY}%, rgba(224,168,140,0.18), transparent 62%)`;

  const handleMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== 'mouse') return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mx.set(px - 0.5);
    my.set(py - 0.5);
    sheenX.set(px * 100);
    sheenY.set(py * 100);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.button
      ref={cardRef}
      layout
      type="button"
      data-testid={`desktop-work-card-${item.id}`}
      initial={{ opacity: 0, clipPath: 'inset(10% 0% 0% 0% round 22px)', y: 24 }}
      whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 22px)', y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.68,
        delay: Math.min((idx % 7) * 0.045, 0.24),
        ease: EASE_EDITORIAL,
      }}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
        transformStyle: 'preserve-3d',
      }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onClick={onClick}
      className={`group relative rounded-[22px] overflow-hidden bg-[#121010] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EA6A20] ${getEditorialSlotClass(
        idx
      )}`}
    >
      <ResilientImage
        src={item.imageSrc}
        alt={item.title}
        loading={idx < 6 ? 'eager' : 'lazy'}
        decoding="async"
        style={{ objectPosition: item.imageObjectPosition ?? '50% 36%' }}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
      />

      {/* Pointer-following subtle light sheen */}
      <motion.div
        aria-hidden="true"
        style={{ background: sheenBg }}
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />

      {/* Subtle hairline frame highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[22px] ring-1 ring-inset ring-white/[0.08] group-hover:ring-[#E0A88C]/38 transition-all duration-300"
      />

      {/* Hover Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background:
            'linear-gradient(180deg, rgba(10,9,9,0.04) 0%, rgba(10,9,9,0.22) 52%, rgba(10,9,9,0.88) 100%)',
        }}
      />

      {isHeroItem && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, transparent 58%, rgba(10,9,9,0.78) 100%)',
          }}
        />
      )}

      <div
        className={`pointer-events-none absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-3 transition-all duration-300 ${
          isHeroItem
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-2.5 group-hover:opacity-100 group-hover:translate-y-0'
        }`}
      >
        <div className="min-w-0">
          <span className="inline-block text-[10.5px] uppercase tracking-[0.12em] text-[#F2C18D] font-semibold">
            {item.categoryTag}
          </span>
          <p
            className={`font-display font-bold text-[#F6F2EC] leading-tight truncate mt-0.5 ${
              isHeroItem ? 'text-[23px]' : 'text-[16.5px]'
            }`}
          >
            {item.shortTitle}
          </p>
        </div>
        <span className="w-9 h-9 rounded-full bg-black/55 backdrop-blur-md border border-[#E0A88C]/35 text-[#F6F2EC] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
          <Expand className="w-4 h-4" />
        </span>
      </div>
    </motion.button>
  );
}

/**
 * Scroll-Driven Automatic Before/After Cover-up Reveal:
 * As the user scrolls through the section, the cover-up automatically sweeps
 * from the old tattoo ("Antes") to the finished Espartano piece ("Depois").
 * Users can also drag manually at any point to inspect any angle.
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

  // Auto-reveal from 82% (showing mostly BEFORE) down to 16% (dramatically revealing AFTER)
  const autoSplitRaw = useTransform(scrollYProgress, [0.15, 0.85], [84, 16]);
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
      // Ignore synthetic capture failures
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
        className="relative w-full aspect-[4/5] max-h-[540px] rounded-[24px] overflow-hidden border border-[#E0A88C]/22 bg-[#0B0A0A] select-none touch-none cursor-ew-resize shadow-[0_30px_80px_rgba(0,0,0,0.7)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EA6A20]"
      >
        {/* Full AFTER Layer */}
        <ResilientImage
          src={afterSrc}
          alt="Depois da cobertura — Guerreiro Espartano Caveira"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover object-[50%_38%] pointer-events-none"
        />

        {/* Clipped BEFORE Layer — glides automatically on scroll! */}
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

        {/* Crisp Luminous Divider */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 w-[1.5px] bg-[#F2C18D]/90 shadow-[0_0_20px_rgba(234,106,32,0.85)]"
          style={{ left: `${activePercent}%`, transform: 'translateX(-50%)' }}
        >
          <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#121010]/92 backdrop-blur-md border border-[#F2C18D]/70 text-[#F2C18D] flex items-center justify-center shadow-[0_8px_24px_rgba(0,0,0,0.75)]">
            <MoveHorizontal className="w-4 h-4" />
          </span>
        </div>

        {/* Minimal Typographic Labels (no pill dots) */}
        <span className="pointer-events-none absolute top-4 left-4 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#F6F2EC] bg-black/55 backdrop-blur-md px-3 py-1 rounded-[6px] border border-white/10">
          {beforeLabel}
        </span>
        <span className="pointer-events-none absolute top-4 right-4 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#F6F2EC] bg-[#161413]/75 backdrop-blur-md px-3 py-1 rounded-[6px] border border-[#E0A88C]/35">
          {afterLabel}
        </span>
      </div>

      <figcaption className="flex items-center justify-between gap-3 text-[12px] text-[#9E948B] px-1">
        <span>{caption}</span>
        {manualOverride !== null ? (
          <button
            type="button"
            onClick={() => setManualOverride(null)}
            className="text-[#E0A88C] hover:text-[#F2C18D] shrink-0 underline underline-offset-4"
          >
            Modo scroll
          </button>
        ) : (
          <span className="text-[#E0A88C] shrink-0">
            Role ou arraste para comparar
          </span>
        )}
      </figcaption>
    </figure>
  );
}

/**
 * Dual-Track Scroll-Linked Kinetic Filmstrip:
 * Moves smoothly horizontally in opposing directions as the user scrolls.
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

  const xRowTop = useTransform(scrollYProgress, [0, 1], ['2%', '-14%']);
  const xRowBottom = useTransform(scrollYProgress, [0, 1], ['-12%', '3%']);

  const rowTop = items.slice(0, 8);
  const rowBottom = items.slice(8, 16);

  if (rowTop.length < 4 || rowBottom.length < 4) return null;

  return (
    <section
      ref={stripRef}
      aria-label="Galeria em movimento"
      className="w-full py-12 xl:py-16 overflow-x-clip border-y border-white/[0.05] bg-[#0B0A09]/70"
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
              className="group relative shrink-0 w-[260px] xl:w-[300px] aspect-[4/3] rounded-[18px] overflow-hidden bg-[#131110] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EA6A20]"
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
                    'linear-gradient(180deg, transparent 40%, rgba(9,8,8,0.85) 100%)',
                }}
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3.5 opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                <p className="font-display text-[13.5px] font-bold text-[#F6F2EC] truncate">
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
              className="group relative shrink-0 w-[260px] xl:w-[300px] aspect-[4/3] rounded-[18px] overflow-hidden bg-[#131110] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EA6A20]"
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
                    'linear-gradient(180deg, transparent 40%, rgba(9,8,8,0.85) 100%)',
                }}
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3.5 opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                <p className="font-display text-[13.5px] font-bold text-[#F6F2EC] truncate">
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
  const [selectedSpecialtyId, setSelectedSpecialtyId] = useState<StudioModalId>('coberturas');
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

  // Page-wide ultra-thin scroll progress bar
  const { scrollYProgress: pageProgress } = useScroll();
  const smoothPageProgress = useSpring(pageProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  // Hero subtle pointer parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 110, damping: 24, mass: 0.45 });
  const smoothY = useSpring(mouseY, { stiffness: 110, damping: 24, mass: 0.45 });
  const floatCardX = useTransform(smoothX, [-1, 1], [16, -16]);
  const floatCardY = useTransform(smoothY, [-1, 1], [12, -12]);
  const portraitX = useTransform(smoothX, [-1, 1], [-10, 10]);
  const portraitY = useTransform(smoothY, [-1, 1], [-8, 8]);

  // Continuous scroll-linked parallax inside Hero
  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroSectionRef,
    offset: ['start start', 'end start'],
  });
  const heroPortraitScrollY = useTransform(heroScrollProgress, [0, 1], [0, 96]);
  const heroPortraitScale = useTransform(heroScrollProgress, [0, 1], [1, 1.07]);
  const heroTextScrollY = useTransform(heroScrollProgress, [0, 1], [0, -34]);
  const heroTextOpacity = useTransform(heroScrollProgress, [0, 0.85], [1, 0.35]);

  useEffect(() => {
    const onScroll = () => {
      setNavScrolled(window.scrollY > 36);
    };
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
      // Poster remains gracefully visible if autoplay is restricted
    });
  }, [activeSpotlightReel.videoSrc]);

  const shownWorks = filteredHighlights.slice(0, visibleCount);
  const remainingWorks = Math.max(0, filteredHighlights.length - shownWorks.length);
  const featuredFloatWork = filteredHighlights[1] ?? filteredHighlights[0];
  const visibleReviews = showAllReviews ? REAL_GOOGLE_REVIEWS : REAL_GOOGLE_REVIEWS.slice(0, 3);

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleHeroPointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#090808] text-[#F6F2EC] relative overflow-x-clip">
      {/* Ultra-Thin Scroll Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothPageProgress, transformOrigin: '0% 50%' }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#EA6A20] via-[#E0A88C] to-[#F2C18D] z-50 pointer-events-none"
      />

      {/* Subtle Ambient Copper Atmospheric Light */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(64% 48% at 78% 12%, oklch(0.28 0.065 44 / 0.14) 0%, transparent 72%), radial-gradient(45% 42% at 12% 58%, oklch(0.24 0.045 42 / 0.1) 0%, transparent 75%)',
        }}
      />

      {/* 1. CLEAN MINIMALIST STICKY HEADER (Zero decorative dots) */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          navScrolled
            ? 'bg-[#090808]/84 backdrop-blur-xl border-b border-white/[0.08]'
            : 'bg-[#090808]/30 backdrop-blur-sm border-b border-transparent'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-8 xl:px-12 h-[74px] flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-3 group shrink-0 text-left"
          >
            <div className="w-9 h-9 rounded-full overflow-hidden border border-[#E0A88C]/25 bg-[#141211]">
              <ResilientImage
                src={BRAND_PROFILE.profileAvatarUrl}
                alt={BRAND_PROFILE.brandName}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="leading-none">
              <span className="font-display text-[15px] font-bold tracking-tight text-[#F6F2EC] block">
                André Lima
              </span>
              <span className="text-[11px] text-[#9E948B] block mt-1">
                {studioStatus.shortBadge} · Bertioga
              </span>
            </div>
          </button>

          <nav
            aria-label="Navegação principal"
            className="flex items-center gap-1 rounded-full bg-[#131110]/70 border border-white/[0.06] px-1.5 py-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`relative px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors duration-200 ${
                    isActive ? 'text-[#F6F2EC]' : 'text-[#9E948B] hover:text-[#DED6CE]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="desktop-nav-indicator"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#24201E] border border-[#E0A88C]/18"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={BRAND_PROFILE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram André Lima Tattoo"
              className="w-9 h-9 rounded-full bg-[#161413] border border-white/[0.09] hover:border-[#E0A88C]/35 flex items-center justify-center transition-colors duration-200"
            >
              <InstagramSunsetGlyph className="w-[17px] h-[17px]" />
            </a>
            <button
              type="button"
              onClick={() => onOpenQuote('tattoo')}
              className="h-9 px-4 rounded-full bg-[#128C7E] hover:bg-[#0F776B] text-white text-[13px] font-semibold inline-flex items-center gap-2 shadow-[0_6px_20px_rgba(18,140,126,0.28)] tactile-press"
            >
              <WhatsAppGlyph className="w-3.5 h-3.5 shrink-0" />
              <span>Orçar projeto</span>
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        {/* 2. EDITORIAL HERO — ZERO PILLS, ZERO AI DOTS, FULL MOTION DEPTH */}
        <section
          ref={heroSectionRef}
          onPointerMove={handleHeroPointerMove}
          onPointerLeave={handleHeroPointerLeave}
          className="max-w-[1400px] mx-auto px-8 xl:px-12 pt-8 pb-20 xl:pt-12 xl:pb-24 grid grid-cols-12 gap-10 xl:gap-14 items-center min-h-[calc(100vh-88px)] max-h-[960px]"
        >
          {/* Left Typographic Narrative with Masked Line Reveal + Scroll Counter-Drift */}
          <motion.div
            style={{ y: heroTextScrollY, opacity: heroTextOpacity }}
            className="col-span-6 space-y-8 will-change-transform"
          >
            {/* Pure Hairline Editorial Eyebrow (NO pill, NO orange dot) */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
              className="flex items-center gap-3.5 text-[11.5px] uppercase tracking-[0.16em] text-[#C6BDB5] font-medium"
            >
              <span className="w-8 h-[1px] bg-[#E0A88C]/65" aria-hidden="true" />
              <span>{BRAND_PROFILE.awardLabel} · {BRAND_PROFILE.cityState}</span>
            </motion.div>

            {/* Masked Display Title */}
            <div>
              <h1 className="font-display font-bold tracking-[-0.038em] leading-[0.96] text-[clamp(50px,5vw,78px)] text-[#F6F2EC]">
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
                    className="block text-[#E0A88C]"
                    initial={{ y: '108%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.85, delay: 0.16, ease: EASE_EDITORIAL }}
                  >
                    feita para durar.
                  </motion.span>
                </span>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.28, ease: EASE_EDITORIAL }}
                className="mt-6 text-[16px] xl:text-[17.5px] leading-[1.68] text-[#C6BDB5] max-w-[500px]"
              >
                Realismo, Black &amp; Grey, Colorido e Coberturas autorais no Centro de Bertioga.
                Atendimento exclusivo, higiene impecável e orçamento individualizado via WhatsApp.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.36, ease: EASE_EDITORIAL }}
              className="flex items-center gap-4 pt-1"
            >
              <button
                type="button"
                data-testid="desktop-hero-quote-cta"
                onClick={() => onOpenQuote('tattoo')}
                className="h-[52px] px-7 rounded-full bg-[#128C7E] hover:bg-[#0F776B] text-white text-[14.5px] font-semibold inline-flex items-center gap-2.5 shadow-[0_12px_32px_rgba(18,140,126,0.3)] tactile-press"
              >
                <WhatsAppGlyph className="w-[18px] h-[18px] shrink-0" />
                <span>Pedir orçamento guiado</span>
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('desktop-obras')}
                className="h-[52px] px-6 rounded-full border border-[#E0A88C]/24 bg-[#141211]/60 hover:bg-[#1E1B19] hover:border-[#E0A88C]/42 text-[#F6F2EC] text-[14px] font-medium inline-flex items-center gap-2 transition-colors duration-200"
              >
                <span>Explorar {filteredHighlights.length} obras</span>
                <ArrowUpRight className="w-4 h-4 text-[#E0A88C]" />
              </button>
            </motion.div>

            {/* Hairline Metrics */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.44, ease: EASE_EDITORIAL }}
              className="pt-7 border-t border-white/[0.08] grid grid-cols-3 gap-6 max-w-[520px]"
            >
              <div>
                <p className="font-display text-[26px] font-bold text-[#F6F2EC] tabular-nums-metric flex items-center gap-1.5 leading-none">
                  <span>{BRAND_PROFILE.rating}</span>
                  <Star className="w-4 h-4 fill-[#EA6A20] text-[#EA6A20]" />
                </p>
                <p className="text-[12px] text-[#9E948B] mt-1.5">
                  {BRAND_PROFILE.reviewsCount} avaliações Google
                </p>
              </div>
              <div>
                <p className="font-display text-[26px] font-bold text-[#F6F2EC] tabular-nums-metric leading-none">
                  55
                </p>
                <p className="text-[12px] text-[#9E948B] mt-1.5">
                  Trabalhos reais catalogados
                </p>
              </div>
              <div>
                <p className="font-display text-[26px] font-bold text-[#F6F2EC] tabular-nums-metric leading-none">
                  9,5 mil
                </p>
                <p className="text-[12px] text-[#9E948B] mt-1.5">
                  Seguidores · 1.417 posts
                </p>
              </div>
            </motion.div>

            {/* Clean Contact Line */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.75, delay: 0.52 }}
              className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] text-[#C6BDB5]"
            >
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F6F2EC] transition-colors tabular-nums-metric"
              >
                {primaryChannel.displayPhone}
              </a>
              <span className="text-[#594F48]" aria-hidden="true">/</span>
              <a
                href={BRAND_PROFILE.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#F6F2EC] transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-[#E0A88C]" />
                <span>{BRAND_PROFILE.addressShort}</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Right Layered Portrait Stage with Curtain Reveal + Dual Parallax */}
          <div className="col-span-6 relative flex justify-end">
            <div className="relative w-full max-w-[540px] aspect-[4/5]">
              {/* Soft Atmospheric Warm Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-12 rounded-full opacity-45 blur-3xl"
                style={{
                  background:
                    'radial-gradient(circle at 50% 38%, rgba(234, 106, 32, 0.22) 0%, rgba(224, 168, 140, 0.05) 50%, transparent 72%)',
                }}
              />

              {/* Curtain Unmask Portrait Frame */}
              <motion.div
                initial={{ opacity: 0, clipPath: 'inset(12% 0% 0% 0% round 32px)' }}
                animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 32px)' }}
                transition={{ duration: 1.0, delay: 0.1, ease: EASE_EDITORIAL }}
                style={{ x: portraitX, y: portraitY }}
                className="relative w-full h-full rounded-[32px] overflow-hidden border border-[#E0A88C]/18 bg-[#121010] shadow-[0_36px_90px_rgba(0,0,0,0.72)]"
              >
                <motion.div
                  initial={{ scale: 1.12 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.25, ease: EASE_EDITORIAL }}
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
                      'linear-gradient(180deg, rgba(11,10,10,0.04) 0%, rgba(11,10,10,0.04) 58%, rgba(11,10,10,0.8) 100%)',
                  }}
                />

                <div className="pointer-events-none absolute bottom-6 left-[176px] right-7">
                  <p className="font-display text-[19px] font-bold text-[#F6F2EC] leading-tight">
                    André Lima Tattoo
                  </p>
                  <p className="text-[12px] text-[#DED6CE] mt-0.5">
                    Alfa Pesquisas · Melhores do Ano 2026
                  </p>
                </div>
              </motion.div>

              {/* Floating Artwork Preview Card (Counter-Parallax) */}
              {featuredFloatWork && (
                <motion.button
                  type="button"
                  initial={{ opacity: 0, x: -24, y: 14 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ duration: 0.78, delay: 0.42, ease: EASE_EDITORIAL }}
                  style={{ x: floatCardX, y: floatCardY }}
                  onClick={() => onOpenLightboxIndex(1)}
                  className="group absolute -left-14 -bottom-6 w-[212px] rounded-[18px] p-2 bg-[#161413]/92 backdrop-blur-xl border border-[#E0A88C]/24 shadow-[0_22px_50px_rgba(0,0,0,0.78)] flex items-center gap-3 text-left hover:border-[#EA6A20]/50 transition-colors duration-200 z-20"
                >
                  <div className="w-14 h-16 rounded-[12px] overflow-hidden shrink-0 bg-[#0F0E0D]">
                    <ResilientImage
                      src={featuredFloatWork.imageSrc}
                      alt={featuredFloatWork.title}
                      loading="eager"
                      style={{ objectPosition: featuredFloatWork.imageObjectPosition ?? '50% 34%' }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="min-w-0 pr-1">
                    <p className="text-[10px] uppercase tracking-[0.1em] text-[#E0A88C] font-semibold">
                      Em destaque
                    </p>
                    <p className="text-[13px] font-semibold text-[#F6F2EC] leading-tight mt-0.5 truncate">
                      {featuredFloatWork.shortTitle}
                    </p>
                    <p className="text-[11px] text-[#9E948B] mt-0.5 truncate">
                      Ver obra <span aria-hidden="true">→</span>
                    </p>
                  </div>
                </motion.button>
              )}

              {/* Clean Text Hours Tag (NO decorative dot) */}
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.5, ease: EASE_EDITORIAL }}
                style={{ x: portraitX }}
                className="absolute -right-5 top-10 rounded-[10px] px-4 py-2 bg-[#161413]/88 backdrop-blur-xl border border-white/[0.12] shadow-[0_14px_34px_rgba(0,0,0,0.62)] text-[11.5px] tracking-[0.02em] text-[#E6DED7] font-medium"
              >
                {studioStatus.statusLabel}
              </motion.div>
            </div>
          </div>
        </section>

        {/* 3. KINETIC SCROLL-LINKED FILMSTRIP (Photos alive as you scroll!) */}
        <KineticFilmstrip
          items={filteredHighlights}
          onSelectIndex={onOpenLightboxIndex}
        />

        {/* 4. ASYMMETRIC EDITORIAL PORTFOLIO (Tilt + Curtain Reveal + Layout Transition) */}
        <section
          id="desktop-obras"
          className="max-w-[1400px] mx-auto px-8 xl:px-12 py-24 scroll-mt-20"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
            className="flex items-end justify-between gap-8 mb-10"
          >
            <div>
              <p className="text-[11.5px] uppercase tracking-[0.16em] text-[#E0A88C] font-semibold">
                Portfólio Curado
              </p>
              <h2 className="font-display text-[clamp(32px,3vw,46px)] font-bold tracking-[-0.03em] text-[#F6F2EC] mt-2 leading-[1.06]">
                Obras reais em pele.
              </h2>
            </div>

            <div className="flex items-center gap-4">
              <p className="text-[13px] text-[#9E948B] tabular-nums-metric">
                {shownWorks.length} de {filteredHighlights.length} em {activeFilterLabel}
              </p>
              <button
                type="button"
                onClick={() => onOpenQuote('tattoo')}
                className="text-[13px] font-medium text-[#E0A88C] hover:text-[#F2C18D] inline-flex items-center gap-1.5"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#E0A88C]" />
                <span>Orçar com medidas</span>
              </button>
            </div>
          </motion.div>

          {/* Filter Bar with Shared layoutId Spring Pill */}
          <div className="flex items-center gap-2 mb-10 pb-4 border-b border-white/[0.07]">
            {LOOKBOOK_FILTERS.map((tab) => {
              const active = tab.key === lookbookFilter;
              return (
                <button
                  key={tab.key}
                  type="button"
                  data-testid={`desktop-filter-${tab.key}`}
                  onClick={() => onChangeFilter(tab.key)}
                  className={`relative px-4 py-2 rounded-full text-[13.5px] font-medium transition-colors duration-200 ${
                    active ? 'text-[#090808]' : 'text-[#A99F96] hover:text-[#F6F2EC]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="desktop-portfolio-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#F6F2EC]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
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
                <EditorialArtworkCard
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
                className="h-12 px-8 rounded-full border border-[#E0A88C]/26 bg-[#141211] hover:bg-[#1E1B19] hover:border-[#E0A88C]/50 text-[13.5px] font-semibold text-[#F2C18D] inline-flex items-center gap-2 transition-colors duration-200 tabular-nums-metric"
              >
                <span>Ver mais obras ({remainingWorks} restantes)</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </section>

        {/* 5. SCROLL-REVEALING BEFORE/AFTER COVER-UP & SPECIALTIES */}
        <section
          id="desktop-coberturas"
          className="w-full bg-[#0D0B0A] border-y border-white/[0.06] py-28 scroll-mt-20"
        >
          <div className="max-w-[1400px] mx-auto px-8 xl:px-12 grid grid-cols-12 gap-12 xl:gap-16 items-center">
            <div className="col-span-5">
              {coverupModal?.beforeAfterPair ? (
                <div className="max-w-[440px] mx-auto">
                  <ScrollRevealCoverup
                    beforeSrc={coverupModal.beforeAfterPair.beforeSrc}
                    afterSrc={coverupModal.beforeAfterPair.afterSrc}
                    beforeLabel={coverupModal.beforeAfterPair.beforeLabel}
                    afterLabel={coverupModal.beforeAfterPair.afterLabel}
                    caption={coverupModal.beforeAfterPair.caption}
                  />
                </div>
              ) : null}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.72, ease: EASE_EDITORIAL }}
              className="col-span-7"
            >
              <p className="text-[11.5px] uppercase tracking-[0.16em] text-[#E0A88C] font-semibold">
                Especialidades &amp; Coberturas
              </p>
              <h2 className="font-display text-[clamp(30px,2.8vw,44px)] font-bold tracking-[-0.03em] text-[#F6F2EC] mt-2 leading-[1.08]">
                Transformação precisa, do decalque à cicatrização.
              </h2>
              <p className="mt-3 text-[15px] text-[#B8AEA5] leading-relaxed max-w-[580px]">
                Conforme você rola a página, a cobertura ao lado se revela automaticamente —
                você também pode arrastar para comparar qualquer detalhe.
              </p>

              <div className="mt-9 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {SPECIALTY_ROWS.map((row) => {
                  const isActive = selectedSpecialtyId === row.id;
                  return (
                    <button
                      key={row.id}
                      type="button"
                      onMouseEnter={() => setSelectedSpecialtyId(row.id)}
                      onClick={() => onOpenGuideModal(row.id)}
                      className="group w-full py-5 flex items-center gap-5 text-left transition-colors duration-200 hover:bg-white/[0.015] px-2 -mx-2 rounded-[12px]"
                    >
                      <span
                        className={`font-display text-[13px] font-bold tabular-nums-metric transition-colors ${
                          isActive ? 'text-[#EA6A20]' : 'text-[#6F665E]'
                        }`}
                      >
                        {row.num}
                      </span>

                      <div className="w-14 h-14 rounded-[12px] overflow-hidden bg-[#161413] border border-white/[0.08] shrink-0">
                        <ResilientImage
                          src={row.thumbSrc}
                          alt={row.title}
                          loading="lazy"
                          style={{ objectPosition: row.thumbPos }}
                          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="font-display text-[19px] font-semibold text-[#F6F2EC] group-hover:text-[#F2C18D] transition-colors">
                          {row.title}
                        </h3>
                        <p className="text-[13.5px] text-[#9E948B] mt-0.5 leading-snug">
                          {row.shortDesc}
                        </p>
                      </div>

                      <span className="w-9 h-9 rounded-full border border-white/[0.1] group-hover:border-[#E0A88C]/50 group-hover:bg-[#E0A88C]/10 flex items-center justify-center shrink-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="w-4 h-4 text-[#C6BDB5] group-hover:text-[#F2C18D]" />
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 flex items-center gap-5">
                <button
                  type="button"
                  onClick={() => onOpenQuote('cobertura')}
                  className="h-11 px-6 rounded-full bg-[#128C7E] hover:bg-[#0F776B] text-white text-[13.5px] font-semibold inline-flex items-center gap-2 tactile-press"
                >
                  <WhatsAppGlyph className="w-4 h-4" />
                  <span>Avaliar cobertura no WhatsApp</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenGuideModal('coberturas')}
                  className="text-[13.5px] font-medium text-[#E0A88C] hover:text-[#F2C18D] inline-flex items-center gap-1"
                >
                  <span>Abrir guia de coberturas</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 6. BASTIDORES & CINEMA REELS THEATER */}
        <section
          id="desktop-bastidores"
          className="max-w-[1400px] mx-auto px-8 xl:px-12 py-24 scroll-mt-20"
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
            className="flex items-end justify-between gap-6 mb-10"
          >
            <div>
              <p className="text-[11.5px] uppercase tracking-[0.16em] text-[#E0A88C] font-semibold">
                Em Sessão &amp; Bastidores
              </p>
              <h2 className="font-display text-[clamp(30px,2.8vw,42px)] font-bold tracking-[-0.03em] text-[#F6F2EC] mt-2 leading-[1.08]">
                O estúdio em movimento.
              </h2>
            </div>
            <p className="text-[13px] text-[#9E948B] tabular-nums-metric">
              {REELS_SHOWCASE.length} vídeos reais gravados no estúdio
            </p>
          </motion.div>

          <div className="grid grid-cols-12 gap-8 items-stretch">
            <motion.button
              type="button"
              initial={{ opacity: 0, clipPath: 'inset(6% 0% 0% 0% round 26px)' }}
              whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 26px)' }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.72, ease: EASE_EDITORIAL }}
              onClick={() => onOpenReel(activeSpotlightReel)}
              className="col-span-5 group relative rounded-[26px] overflow-hidden bg-[#121010] border border-[#E0A88C]/18 min-h-[540px] text-left shadow-[0_28px_72px_rgba(0,0,0,0.65)]"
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
                    'linear-gradient(180deg, rgba(9,8,8,0.08) 0%, rgba(9,8,8,0.04) 48%, rgba(9,8,8,0.92) 100%)',
                }}
              />

              <div className="absolute inset-x-0 bottom-0 p-7 flex items-end justify-between gap-4">
                <div className="min-w-0">
                  <span className="inline-block text-[11px] uppercase tracking-[0.12em] text-[#F2C18D] font-semibold">
                    {activeSpotlightReel.category}
                  </span>
                  <h3 className="font-display text-[22px] font-bold text-[#F6F2EC] leading-tight mt-1">
                    {activeSpotlightReel.shortTitle}
                  </h3>
                  <p className="text-[13px] text-[#C6BDB5] mt-1.5 line-clamp-2 max-w-[340px]">
                    {activeSpotlightReel.captionSummary}
                  </p>
                </div>

                <span className="w-12 h-12 rounded-full bg-black/55 backdrop-blur-md border border-[#E0A88C]/40 flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:bg-[#EA6A20] group-hover:border-[#EA6A20] transition-all duration-200">
                  <Volume2 className="w-5 h-5 text-[#F6F2EC]" />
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
                    initial={{ opacity: 0, clipPath: 'inset(10% 0% 0% 0% round 20px)', y: 16 }}
                    whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 20px)', y: 0 }}
                    viewport={{ once: true, amount: 0.08 }}
                    transition={{
                      duration: 0.52,
                      delay: idx * 0.04,
                      ease: EASE_EDITORIAL,
                    }}
                    onMouseEnter={() => setActiveSpotlightIndex(idx)}
                    onClick={() => onOpenReel(reel)}
                    className={`group relative rounded-[20px] overflow-hidden bg-[#131110] text-left min-h-[260px] transition-all duration-300 ${
                      isSelected
                        ? 'ring-2 ring-[#E0A88C]/75 shadow-[0_18px_40px_rgba(224,168,140,0.14)]'
                        : 'ring-1 ring-white/[0.08] hover:ring-[#E0A88C]/35'
                    }`}
                  >
                    <ResilientImage
                      src={reel.thumbnailSrc}
                      alt={reel.title}
                      loading="lazy"
                      style={{ objectPosition: reel.thumbnailPosition ?? '50% 38%' }}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(10,9,9,0.08) 0%, rgba(10,9,9,0.22) 50%, rgba(10,9,9,0.88) 100%)',
                      }}
                    />

                    <span className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-black/55 backdrop-blur-sm border border-white/25 flex items-center justify-center group-hover:bg-[#EA6A20] group-hover:border-[#EA6A20] transition-colors">
                      <Play className="w-3.5 h-3.5 fill-white text-white ml-0.5" />
                    </span>

                    <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4">
                      <p className="text-[10.5px] uppercase tracking-[0.1em] text-[#F2C18D] font-semibold">
                        {reel.category}
                      </p>
                      <p className="font-display text-[14.5px] font-bold text-[#F6F2EC] leading-tight mt-0.5 line-clamp-2">
                        {reel.shortTitle}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. GOOGLE REVIEWS */}
        <section
          id="desktop-avaliacoes"
          className="w-full bg-[#0D0B0A] border-y border-white/[0.06] py-24 scroll-mt-20"
        >
          <div className="max-w-[1400px] mx-auto px-8 xl:px-12">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
              className="flex items-end justify-between gap-6 mb-12"
            >
              <div>
                <div className="inline-flex items-center gap-2.5 mb-3">
                  <GoogleG className="w-5 h-5" />
                  <span className="text-[11.5px] uppercase tracking-[0.14em] text-[#E0A88C] font-semibold">
                    Avaliações verificadas no Google
                  </span>
                </div>
                <h2 className="font-display text-[clamp(30px,2.8vw,42px)] font-bold tracking-[-0.03em] text-[#F6F2EC] leading-[1.08] flex items-center gap-3.5">
                  <span>Nota {BRAND_PROFILE.rating}</span>
                  <span className="inline-flex items-center gap-1" aria-label="5 estrelas">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} className="w-6 h-6 fill-[#EA6A20] text-[#EA6A20]" />
                    ))}
                  </span>
                </h2>
                <p className="text-[14.5px] text-[#9E948B] mt-2">
                  Baseado em {BRAND_PROFILE.reviewsCount} avaliações reais de clientes no Centro de Bertioga.
                </p>
              </div>

              <a
                href={BRAND_PROFILE.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 px-5 rounded-full border border-[#E0A88C]/26 hover:border-[#F2C18D]/55 bg-[#161413] text-[13px] font-semibold text-[#F2C18D] inline-flex items-center gap-2 transition-colors"
              >
                <span>Avaliar no Google</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </motion.div>

            <div className="grid grid-cols-3 gap-5">
              {visibleReviews.map((rev, idx) => (
                <motion.article
                  key={rev.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{
                    duration: 0.5,
                    delay: Math.min(idx * 0.05, 0.15),
                    ease: EASE_EDITORIAL,
                  }}
                  className="rounded-[22px] p-7 bg-[#151312] border border-[#E0A88C]/14 flex flex-col justify-between gap-6 transition-colors duration-300 hover:border-[#E0A88C]/32"
                >
                  <div>
                    <div className="flex items-center gap-0.5 mb-4" aria-label="5 estrelas">
                      {Array.from({ length: rev.stars }).map((_, sIdx) => (
                        <Star key={sIdx} className="w-3.5 h-3.5 fill-[#EA6A20] text-[#EA6A20]" />
                      ))}
                    </div>
                    <p className="text-[15px] leading-[1.68] text-[#E6DED7]">
                      “{rev.text}”
                    </p>
                  </div>

                  <div className="flex items-center gap-3 pt-4 border-t border-white/[0.06]">
                    {rev.avatarSrc ? (
                      <ResilientImage
                        src={rev.avatarSrc}
                        alt={rev.author}
                        loading="lazy"
                        className="w-10 h-10 rounded-full object-cover border border-[#E0A88C]/30 shrink-0"
                      />
                    ) : (
                      <span className="w-10 h-10 rounded-full bg-[#241E1B] border border-[#E0A88C]/30 text-[#F2C18D] text-[12px] font-bold flex items-center justify-center shrink-0">
                        {getAuthorInitials(rev.author)}
                      </span>
                    )}
                    <div className="min-w-0">
                      <p className="text-[13.5px] font-semibold text-[#F6F2EC] truncate">
                        {rev.author}
                      </p>
                      <p className="text-[11.5px] text-[#9E948B] truncate">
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
                  className="text-[13.5px] font-medium text-[#E0A88C] hover:text-[#F2C18D] underline underline-offset-4 decoration-[#E0A88C]/40"
                >
                  {showAllReviews
                    ? 'Mostrar menos avaliações'
                    : `Ver todas as ${REAL_GOOGLE_REVIEWS.length} avaliações em destaque`}
                </button>
              </div>
            )}
          </div>
        </section>

        {/* 8. FAQ SPLIT */}
        <section className="max-w-[1400px] mx-auto px-8 xl:px-12 py-24 grid grid-cols-12 gap-14 items-start">
          <div className="col-span-4 sticky top-28">
            <p className="text-[11.5px] uppercase tracking-[0.16em] text-[#E0A88C] font-semibold">
              Dúvidas Frequentes
            </p>
            <h2 className="font-display text-[clamp(28px,2.5vw,38px)] font-bold tracking-[-0.03em] text-[#F6F2EC] mt-2 leading-[1.1]">
              Antes de agendar sua sessão.
            </h2>
            <p className="text-[14.5px] text-[#9E948B] mt-4 leading-relaxed">
              Ainda tem alguma dúvida sobre tamanho, referência ou cobertura? Fale direto com o André no WhatsApp.
            </p>
            <button
              type="button"
              onClick={() => onOpenQuote('tattoo')}
              className="mt-6 h-11 px-5 rounded-full border border-[#128C7E]/50 bg-[#128C7E]/15 hover:bg-[#128C7E] text-[#F6F2EC] text-[13px] font-semibold inline-flex items-center gap-2 transition-colors"
            >
              <WhatsAppGlyph className="w-4 h-4" />
              <span>Tirar dúvida no WhatsApp</span>
            </button>
          </div>

          <div className="col-span-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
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
                    <span className="font-display text-[18px] font-semibold text-[#F6F2EC] group-hover:text-[#F2C18D] transition-colors">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#E0A88C] shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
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
                      <p className="pb-6 pr-12 text-[14.5px] text-[#C6BDB5] leading-[1.7]">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 9. CLOSING CTA & STUDIO FOOTER */}
        <footer
          id="desktop-estudio"
          className="border-t border-white/[0.08] bg-[#0B0A09] scroll-mt-20"
        >
          <div className="max-w-[1400px] mx-auto px-8 xl:px-12 py-20 grid grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.68, ease: EASE_EDITORIAL }}
              className="col-span-7"
            >
              <h2 className="font-display text-[clamp(34px,3.4vw,52px)] font-bold tracking-[-0.03em] text-[#F6F2EC] leading-[1.04]">
                Pronto para tirar sua ideia do papel?
              </h2>
              <p className="mt-4 text-[15.5px] text-[#A99F96] max-w-[520px] leading-relaxed">
                Envie sua referência, região do corpo e tamanho aproximado — atendimento direto pelo WhatsApp oficial.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenQuote('tattoo')}
                  className="h-12 px-7 rounded-full bg-[#128C7E] hover:bg-[#0F776B] text-white text-[14px] font-semibold inline-flex items-center gap-2.5 shadow-[0_10px_28px_rgba(18,140,126,0.28)] tactile-press"
                >
                  <WhatsAppGlyph className="w-4 h-4" />
                  <span>Iniciar orçamento guiado</span>
                </button>

                <a
                  href={BRAND_PROFILE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-12 px-5 rounded-full border border-white/[0.1] bg-[#151312] hover:border-[#E0A88C]/35 text-[13.5px] font-medium text-[#F6F2EC] inline-flex items-center gap-2 transition-colors"
                >
                  <InstagramSunsetGlyph className="w-4 h-4" />
                  <span>{BRAND_PROFILE.instagramHandle}</span>
                </a>

                <a
                  href={BRAND_PROFILE.threadsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-12 px-5 rounded-full border border-white/[0.1] bg-[#151312] hover:border-[#E0A88C]/35 text-[13.5px] font-medium text-[#F6F2EC] inline-flex items-center gap-2 transition-colors"
                >
                  <ThreadsGlyph className="w-4 h-4 text-[#F6F2EC]" />
                  <span>Threads</span>
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.68, delay: 0.08, ease: EASE_EDITORIAL }}
              className="col-span-5 rounded-[24px] p-7 bg-[#141211] border border-[#E0A88C]/16 space-y-5"
            >
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#E0A88C] shrink-0 mt-0.5" />
                <div>
                  <p className="font-display text-[17px] font-bold text-[#F6F2EC] leading-snug">
                    {BRAND_PROFILE.addressShort}
                  </p>
                  <p className="text-[13px] text-[#9E948B] mt-1">
                    Bertioga - SP · CEP 11250-117 · Espaço acessível
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.07] flex items-center justify-between gap-3 text-[13px]">
                <span className="inline-flex items-center gap-2 text-[#C6BDB5]">
                  <Clock className="w-4 h-4 text-[#E0A88C]" />
                  <span>{STORE_HOURS.compactSchedule}</span>
                </span>
                <span className="text-[#E6DED7] shrink-0 font-medium">
                  {studioStatus.shortBadge}
                </span>
              </div>

              <div className="pt-1 flex items-center gap-3">
                <a
                  href={BRAND_PROFILE.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 h-11 rounded-full bg-[#1E1B19] hover:bg-[#272320] border border-[#E0A88C]/20 text-[13px] font-semibold text-[#F6F2EC] inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <GoogleMapsGlyph className="w-3.5 h-4" />
                  <span>Abrir no Google Maps</span>
                </a>
              </div>
            </motion.div>
          </div>

          <div className="border-t border-white/[0.05]">
            <div className="max-w-[1400px] mx-auto px-8 xl:px-12 py-6 flex items-center justify-between text-[12px] text-[#8A8077]">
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
