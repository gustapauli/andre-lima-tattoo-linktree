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

/* Emil Kowalski custom strong easing curves */
const EASE_OUT_STRONG = [0.23, 1, 0.32, 1] as const;
const SPRING_APPLE = { type: 'spring' as const, stiffness: 320, damping: 32, mass: 0.7 };
const SPRING_TILT = { stiffness: 190, damping: 24, mass: 0.45 };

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
  title: string;
  shortDesc: string;
  thumbSrc: string;
  thumbPos: string;
}[] = [
  {
    id: 'realismo',
    title: 'Realismo & Black & Grey',
    shortDesc: 'Contraste profundo, textura natural e acabamento premiado em 1º lugar.',
    thumbSrc: '/images/destaque-01-onca-realismo.webp',
    thumbPos: '50% 34%',
  },
  {
    id: 'coberturas',
    title: 'Coberturas (Cover-up)',
    shortDesc: 'Planejamento anatômico para renovar tatuagens antigas com solidez.',
    thumbSrc: '/images/destaque-19-espartano-cobertura.webp',
    thumbPos: '50% 38%',
  },
  {
    id: 'femininas-colorido',
    title: 'Femininas, Florais & Colorido',
    shortDesc: 'Traços delicados, botânicos orgânicos e saturação vibrante.',
    thumbSrc: '/images/destaque-16-oriental-colorido.webp',
    thumbPos: '50% 42%',
  },
  {
    id: 'studio',
    title: 'Sua Sessão & Higiene',
    shortDesc: 'Estúdio premiado no Centro de Bertioga com ajuste livre do decalque.',
    thumbSrc: BRAND_PROFILE.awardPhotoUrl,
    thumbPos: '50% 24%',
  },
];

/* Balanced 7-item rounded bento rhythm */
function getBentoSlotClass(idx: number): string {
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

/* Shared Liquid Glass utility class */
const LIQUID_GLASS_SURFACE =
  'bg-white/[0.045] backdrop-blur-2xl saturate-[1.35] border border-white/[0.12] shadow-[inset_0_1px_0_rgba(255,255,255,0.18),inset_0_-1px_0_rgba(255,255,255,0.03),0_20px_50px_rgba(0,0,0,0.48)]';

/**
 * 3D Liquid Glass Artwork Tile:
 * - True perspective rotateX / rotateY spring physics
 * - Dynamic specular liquid-glass glare following pointer
 * - Internal scroll-linked image parallax
 * - Floating frosted glass caption on hover
 */
interface GlassArtwork3DProps {
  item: CuratedHighlightItem;
  idx: number;
  isHeroItem: boolean;
  onClick: () => void;
}

function GlassArtwork3D({ item, idx, isHeroItem, onClick }: GlassArtwork3DProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);

  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), SPRING_TILT);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), SPRING_TILT);
  const glare = useMotionTemplate`radial-gradient(380px circle at ${gx}% ${gy}%, rgba(255,255,255,0.22), rgba(255,255,255,0.04) 40%, transparent 65%)`;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const imgParallaxY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  const handleMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== 'mouse') return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mx.set(px - 0.5);
    my.set(py - 0.5);
    gx.set(px * 100);
    gy.set(py * 100);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.button
      ref={ref}
      layout
      type="button"
      data-testid={`desktop-work-card-${item.id}`}
      initial={{ opacity: 0, scale: 0.94, y: 22 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.58,
        delay: Math.min((idx % 7) * 0.04, 0.22),
        ease: EASE_OUT_STRONG,
      }}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1050,
        transformStyle: 'preserve-3d',
      }}
      whileTap={{ scale: 0.98 }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onClick={onClick}
      className={`group relative rounded-[26px] overflow-hidden bg-[#121215] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 shadow-[0_18px_46px_rgba(0,0,0,0.45)] ${getBentoSlotClass(
        idx
      )}`}
    >
      <motion.div
        style={{ y: imgParallaxY }}
        className="absolute -inset-y-[7%] inset-x-0 will-change-transform"
      >
        <ResilientImage
          src={item.imageSrc}
          alt={item.title}
          loading={idx < 6 ? 'eager' : 'lazy'}
          decoding="async"
          style={{ objectPosition: item.imageObjectPosition ?? '50% 36%' }}
          className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.06]"
        />
      </motion.div>

      {/* Specular Liquid Glass Glare Layer */}
      <motion.div
        aria-hidden="true"
        style={{ background: glare }}
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />

      {/* Crisp Refractive Glass Rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[26px] ring-1 ring-inset ring-white/[0.12] group-hover:ring-white/[0.28] transition-all duration-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]"
      />

      {/* Floating Frosted Glass Caption Bar */}
      <div
        className={`pointer-events-none absolute inset-x-3.5 bottom-3.5 p-3.5 rounded-[18px] bg-[#0B0B0D]/55 backdrop-blur-xl saturate-[1.4] border border-white/[0.14] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] flex items-center justify-between gap-3 transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          isHeroItem
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-2.5 group-hover:opacity-100 group-hover:translate-y-0'
        }`}
      >
        <div className="min-w-0">
          <p className="text-[11px] font-medium text-white/65 tracking-[0.02em]">
            {item.categoryTag}
          </p>
          <p
            className={`font-display font-semibold text-[#F5F5F7] leading-tight truncate mt-0.5 ${
              isHeroItem ? 'text-[18px]' : 'text-[14.5px]'
            }`}
          >
            {item.shortTitle}
          </p>
        </div>
        <span className="w-8 h-8 rounded-full bg-white/[0.12] border border-white/[0.2] text-white flex items-center justify-center shrink-0">
          <Expand className="w-3.5 h-3.5" />
        </span>
      </div>
    </motion.button>
  );
}

/**
 * 3D Liquid Glass Scroll-Revealing Before/After Cover-up Frame
 * Automatically sweeps from "Antes" to "Depois" as you scroll, with 3D pointer tilt & manual drag.
 */
interface GlassScrollCoverup3DProps {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel: string;
  afterLabel: string;
  caption: string;
}

function GlassScrollCoverup3D({
  beforeSrc,
  afterSrc,
  beforeLabel,
  afterLabel,
  caption,
}: GlassScrollCoverup3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [manualOverride, setManualOverride] = useState<number | null>(null);
  const draggingRef = useRef(false);

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotX = useSpring(useTransform(tiltY, [-0.5, 0.5], [5, -5]), SPRING_TILT);
  const rotY = useSpring(useTransform(tiltX, [-0.5, 0.5], [-6, 6]), SPRING_TILT);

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
    if (draggingRef.current) {
      updateSplitFromClientX(e.clientX);
    }
    if (e.pointerType === 'mouse') {
      const el = frameRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      tiltX.set((e.clientX - rect.left) / rect.width - 0.5);
      tiltY.set((e.clientY - rect.top) / rect.height - 0.5);
    }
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

  const handlePointerLeave = () => {
    draggingRef.current = false;
    tiltX.set(0);
    tiltY.set(0);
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
    <figure ref={containerRef} className="space-y-4">
      <motion.div
        ref={frameRef}
        role="slider"
        tabIndex={0}
        aria-label="Comparar antes e depois da cobertura"
        aria-valuemin={6}
        aria-valuemax={94}
        aria-valuenow={Math.round(activePercent)}
        data-testid="desktop-coverup-scroll-reveal"
        style={{
          rotateX: rotX,
          rotateY: rotY,
          transformPerspective: 1100,
          transformStyle: 'preserve-3d',
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerLeave}
        onKeyDown={handleKeyDown}
        className="relative w-full aspect-[4/5] max-h-[540px] rounded-[30px] overflow-hidden bg-[#0E0E10] border border-white/[0.14] select-none touch-none cursor-ew-resize shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_32px_80px_rgba(0,0,0,0.65)] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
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

        {/* Glass Divider Line & Knob */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 w-[1.5px] bg-white/90"
          style={{ left: `${activePercent}%`, transform: 'translateX(-50%)' }}
        >
          <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/[0.14] backdrop-blur-xl border border-white/40 text-white flex items-center justify-center shadow-[0_8px_28px_rgba(0,0,0,0.65)]">
            <MoveHorizontal className="w-4 h-4" />
          </span>
        </div>

        <span className="pointer-events-none absolute top-4 left-4 rounded-full bg-black/50 backdrop-blur-xl border border-white/15 px-3.5 py-1 text-[11px] font-medium text-white/90">
          {beforeLabel}
        </span>
        <span className="pointer-events-none absolute top-4 right-4 rounded-full bg-white/90 px-3.5 py-1 text-[11px] font-semibold text-[#0A0A0C]">
          {afterLabel}
        </span>
      </motion.div>

      <figcaption className="flex items-center justify-between gap-3 text-[12.5px] text-white/55 px-1">
        <span>{caption}</span>
        {manualOverride !== null ? (
          <button
            type="button"
            onClick={() => setManualOverride(null)}
            className="text-white/90 hover:text-white shrink-0 underline underline-offset-4"
          >
            Voltar ao scroll
          </button>
        ) : (
          <span className="text-white/80 shrink-0">
            Role ou arraste
          </span>
        )}
      </figcaption>
    </figure>
  );
}

/**
 * 3D Perspective Scroll-Linked Kinetic Strip:
 * Slides horizontally in opposite directions with subtle 3D depth curve on scroll.
 */
interface KineticDepthStripProps {
  items: CuratedHighlightItem[];
  onSelectIndex: (index: number) => void;
}

function KineticDepthStrip({ items, onSelectIndex }: KineticDepthStripProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const xTop = useTransform(scrollYProgress, [0, 1], ['3%', '-14%']);
  const xBottom = useTransform(scrollYProgress, [0, 1], ['-13%', '3%']);
  const rotX = useTransform(scrollYProgress, [0, 0.5, 1], [6, 0, -5]);

  const topRow = items.slice(0, 8);
  const bottomRow = items.slice(8, 16);

  if (topRow.length < 4 || bottomRow.length < 4) return null;

  return (
    <section
      ref={ref}
      aria-label="Galeria em profundidade"
      className="w-full py-14 overflow-x-clip"
      style={{ perspective: '1300px' }}
    >
      <motion.div style={{ rotateX: rotX, transformStyle: 'preserve-3d' }} className="space-y-4">
        <motion.div style={{ x: xTop }} className="flex gap-4 will-change-transform px-6">
          {topRow.map((item, idx) => (
            <button
              key={`t-${item.id}`}
              type="button"
              onClick={() => onSelectIndex(idx)}
              className="group relative shrink-0 w-[265px] xl:w-[305px] aspect-[4/3] rounded-[22px] overflow-hidden bg-[#121215] border border-white/[0.1] shadow-[0_18px_40px_rgba(0,0,0,0.45)] text-left transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-1 hover:scale-[1.02]"
            >
              <ResilientImage
                src={item.imageSrc}
                alt={item.title}
                loading="lazy"
                style={{ objectPosition: item.imageObjectPosition ?? '50% 36%' }}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-x-2.5 bottom-2.5 px-3 py-2 rounded-[14px] bg-black/50 backdrop-blur-xl border border-white/[0.14] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                <p className="font-display text-[13px] font-semibold text-white truncate">
                  {item.shortTitle}
                </p>
              </div>
            </button>
          ))}
        </motion.div>

        <motion.div style={{ x: xBottom }} className="flex gap-4 will-change-transform px-6">
          {bottomRow.map((item, idx) => (
            <button
              key={`b-${item.id}`}
              type="button"
              onClick={() => onSelectIndex(idx + 8)}
              className="group relative shrink-0 w-[265px] xl:w-[305px] aspect-[4/3] rounded-[22px] overflow-hidden bg-[#121215] border border-white/[0.1] shadow-[0_18px_40px_rgba(0,0,0,0.45)] text-left transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-1 hover:scale-[1.02]"
            >
              <ResilientImage
                src={item.imageSrc}
                alt={item.title}
                loading="lazy"
                style={{ objectPosition: item.imageObjectPosition ?? '50% 36%' }}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-x-2.5 bottom-2.5 px-3 py-2 rounded-[14px] bg-black/50 backdrop-blur-xl border border-white/[0.14] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                <p className="font-display text-[13px] font-semibold text-white truncate">
                  {item.shortTitle}
                </p>
              </div>
            </button>
          ))}
        </motion.div>
      </motion.div>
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

  const heroRef = useRef<HTMLElement>(null);
  const spotlightVideoRef = useRef<HTMLVideoElement>(null);

  const primaryChannel = WHATSAPP_CHANNELS[0];
  const coverupModal = useMemo(
    () => STUDIO_MODALS.find((m) => m.id === 'coberturas'),
    []
  );

  // Subtle top scroll indicator
  const { scrollYProgress: pageProgress } = useScroll();
  const smoothPageProgress = useSpring(pageProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  // 3D Hero portrait spring physics
  const heroMx = useMotionValue(0);
  const heroMy = useMotionValue(0);
  const heroGx = useMotionValue(50);
  const heroGy = useMotionValue(50);
  const heroRotX = useSpring(useTransform(heroMy, [-0.5, 0.5], [5, -5]), SPRING_TILT);
  const heroRotY = useSpring(useTransform(heroMx, [-0.5, 0.5], [-6, 6]), SPRING_TILT);
  const heroGlare = useMotionTemplate`radial-gradient(460px circle at ${heroGx}% ${heroGy}%, rgba(255,255,255,0.18), transparent 62%)`;

  // Scroll-linked 3D Hero recede
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroCardScale = useTransform(heroScroll, [0, 1], [1, 0.92]);
  const heroCardY = useTransform(heroScroll, [0, 1], [0, 68]);
  const heroCardScrollRotX = useTransform(heroScroll, [0, 1], [0, 8]);
  const heroTextY = useTransform(heroScroll, [0, 1], [0, -32]);
  const heroTextOpacity = useTransform(heroScroll, [0, 0.8], [1, 0.3]);

  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 28);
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
  // Never duplicate the spotlight video in the adjacent reel grid!
  const secondaryReels = useMemo(
    () =>
      REELS_SHOWCASE.map((reel, originalIndex) => ({ reel, originalIndex })).filter(
        ({ originalIndex }) => originalIndex !== activeSpotlightIndex
      ),
    [activeSpotlightIndex]
  );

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

  const handleHeroMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    heroMx.set(px - 0.5);
    heroMy.set(py - 0.5);
    heroGx.set(px * 100);
    heroGy.set(py * 100);
  };

  const handleHeroLeave = () => {
    heroMx.set(0);
    heroMy.set(0);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen w-full bg-[#070709] text-[#F5F5F7] relative overflow-x-clip">
      {/* Subtle Apple-style Scroll Progress Line */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothPageProgress, transformOrigin: '0% 50%' }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-white/80 z-50 pointer-events-none"
      />

      {/* Ambient Titanium / Silver Depth Lighting (Zero Claude orange) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(58% 45% at 72% 14%, rgba(215, 220, 232, 0.085) 0%, transparent 72%), radial-gradient(48% 40% at 18% 68%, rgba(185, 192, 206, 0.055) 0%, transparent 72%)',
        }}
      />

      {/* 1. FLOATING LIQUID GLASS NAVIGATION BAR */}
      <header className="sticky top-4 z-40 px-8 xl:px-12 pointer-events-none">
        <div
          className={`pointer-events-auto max-w-[1340px] mx-auto h-[62px] px-4 rounded-full flex items-center justify-between gap-6 transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
            navScrolled
              ? 'bg-[#121216]/78 backdrop-blur-2xl saturate-[1.5] border border-white/[0.15] shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_16px_44px_rgba(0,0,0,0.58)]'
              : 'bg-white/[0.04] backdrop-blur-xl saturate-[1.3] border border-white/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]'
          }`}
        >
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-3 shrink-0 pl-1 text-left"
          >
            <div className="w-8 h-8 rounded-full overflow-hidden border border-white/20 bg-[#141418]">
              <ResilientImage
                src={BRAND_PROFILE.profileAvatarUrl}
                alt={BRAND_PROFILE.brandName}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-display text-[14.5px] font-semibold tracking-[-0.02em] text-[#F5F5F7]">
              André Lima Tattoo
            </span>
          </button>

          <nav aria-label="Navegação principal" className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`relative px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors duration-200 ${
                    isActive ? 'text-[#F5F5F7]' : 'text-white/55 hover:text-white/90'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="desktop-glass-nav-pill"
                      transition={SPRING_APPLE}
                      className="absolute inset-0 rounded-full bg-white/[0.12] border border-white/[0.16] shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0 pr-0.5">
            <a
              href={BRAND_PROFILE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram André Lima Tattoo"
              className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] flex items-center justify-center transition-colors"
            >
              <InstagramSunsetGlyph className="w-[16px] h-[16px]" />
            </a>
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => onOpenQuote('tattoo')}
              className="h-9 px-4 rounded-full bg-[#F5F5F7] hover:bg-white text-[#0A0A0C] text-[13px] font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Orçamento</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </motion.button>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        {/* 2. 3D LIQUID GLASS HERO */}
        <section
          ref={heroRef}
          onPointerMove={handleHeroMove}
          onPointerLeave={handleHeroLeave}
          className="max-w-[1340px] mx-auto px-8 xl:px-12 pt-10 pb-16 xl:pt-12 xl:pb-20 grid grid-cols-12 gap-12 xl:gap-16 items-center min-h-[calc(100vh-88px)] max-h-[940px]"
          style={{ perspective: '1300px' }}
        >
          {/* Left Typographic Narrative */}
          <motion.div
            style={{ y: heroTextY, opacity: heroTextOpacity }}
            className="col-span-6 space-y-8 will-change-transform"
          >
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE_OUT_STRONG }}
              className="text-[12.5px] font-medium tracking-[0.06em] uppercase text-white/55"
            >
              {BRAND_PROFILE.awardLabel} · {BRAND_PROFILE.cityState}
            </motion.p>

            <div>
              <h1 className="font-display font-bold tracking-[-0.04em] leading-[0.97] text-[clamp(48px,5vw,76px)] text-[#F5F5F7]">
                <span className="block overflow-hidden pb-1">
                  <motion.span
                    className="block"
                    initial={{ y: '105%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.72, delay: 0.05, ease: EASE_OUT_STRONG }}
                  >
                    Arte na pele
                  </motion.span>
                </span>
                <span className="block overflow-hidden pb-1">
                  <motion.span
                    className="block text-white/50"
                    initial={{ y: '105%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.72, delay: 0.14, ease: EASE_OUT_STRONG }}
                  >
                    feita para durar.
                  </motion.span>
                </span>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.62, delay: 0.24, ease: EASE_OUT_STRONG }}
                className="mt-6 text-[16.5px] leading-[1.65] text-white/65 max-w-[490px]"
              >
                Realismo, Black &amp; Grey, Colorido e Coberturas autorais no Centro de Bertioga.
                Atendimento exclusivo, higiene impecável e orçamento individualizado via WhatsApp.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.58, delay: 0.32, ease: EASE_OUT_STRONG }}
              className="flex items-center gap-3.5 pt-1"
            >
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                data-testid="desktop-hero-quote-cta"
                onClick={() => onOpenQuote('tattoo')}
                className="h-[52px] px-7 rounded-full bg-[#F5F5F7] hover:bg-white text-[#0A0A0C] text-[14.5px] font-semibold inline-flex items-center gap-2.5 transition-colors"
              >
                <WhatsAppGlyph className="w-[18px] h-[18px] text-[#128C7E] shrink-0" />
                <span>Pedir orçamento</span>
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollToSection('desktop-obras')}
                className={`h-[52px] px-7 rounded-full text-[14.5px] font-medium text-[#F5F5F7] hover:bg-white/[0.1] inline-flex items-center gap-2 transition-colors ${LIQUID_GLASS_SURFACE}`}
              >
                <span>Ver {filteredHighlights.length} obras</span>
                <ArrowUpRight className="w-4 h-4 text-white/75" />
              </motion.button>
            </motion.div>

            {/* Clean Glass Metrics Bar */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.58, delay: 0.4, ease: EASE_OUT_STRONG }}
              className={`rounded-[24px] p-5 grid grid-cols-3 gap-6 max-w-[520px] ${LIQUID_GLASS_SURFACE}`}
            >
              <div>
                <p className="font-display text-[24px] font-bold text-[#F5F5F7] tabular-nums-metric flex items-center gap-1.5 leading-none">
                  <span>{BRAND_PROFILE.rating}</span>
                  <Star className="w-4 h-4 fill-[#F5F5F7] text-[#F5F5F7]" />
                </p>
                <p className="text-[11.5px] text-white/55 mt-1.5">
                  {BRAND_PROFILE.reviewsCount} avaliações
                </p>
              </div>
              <div className="border-l border-white/[0.1] pl-5">
                <p className="font-display text-[24px] font-bold text-[#F5F5F7] tabular-nums-metric leading-none">
                  55
                </p>
                <p className="text-[11.5px] text-white/55 mt-1.5">
                  Obras catalogadas
                </p>
              </div>
              <div className="border-l border-white/[0.1] pl-5">
                <p className="font-display text-[24px] font-bold text-[#F5F5F7] tabular-nums-metric leading-none">
                  9,5 mil
                </p>
                <p className="text-[11.5px] text-white/55 mt-1.5">
                  Seguidores
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.48 }}
              className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12.5px] text-white/60"
            >
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors tabular-nums-metric"
              >
                {primaryChannel.displayPhone}
              </a>
              <span className="text-white/25" aria-hidden="true">·</span>
              <span>{studioStatus.statusLabel}</span>
              <span className="text-white/25" aria-hidden="true">·</span>
              <a
                href={BRAND_PROFILE.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Centro, Bertioga/SP
              </a>
            </motion.div>
          </motion.div>

          {/* Right 3D Liquid-Glass Portrait Stage */}
          <div className="col-span-6 flex justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.85, ease: EASE_OUT_STRONG }}
              style={{
                rotateX: heroRotX,
                rotateY: heroRotY,
                scale: heroCardScale,
                y: heroCardY,
                transformStyle: 'preserve-3d',
              }}
              className="relative w-full max-w-[530px] aspect-[4/5] rounded-[34px] overflow-hidden bg-[#111115] border border-white/[0.16] shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_40px_100px_rgba(0,0,0,0.72)] will-change-transform"
            >
              <motion.div
                style={{ rotateX: heroCardScrollRotX }}
                className="w-full h-full"
              >
                <ResilientImage
                  src={BRAND_PROFILE.heroPortraitUrl}
                  alt="André Lima — Tatuador premiado em 1º lugar Melhores do Ano 2026 em Bertioga/SP"
                  loading="eager"
                  className="w-full h-full object-cover object-[50%_18%]"
                />
              </motion.div>

              {/* Dynamic Cursor Glare */}
              <motion.div
                aria-hidden="true"
                style={{ background: heroGlare }}
                className="pointer-events-none absolute inset-0"
              />

              {/* Subtle Bottom Glass Dissolve */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(10,10,14,0) 58%, rgba(10,10,14,0.74) 100%)',
                }}
              />
            </motion.div>
          </div>
        </section>

        {/* 3. 3D PERSPECTIVE SCROLL-LINKED DEPTH STRIP */}
        <KineticDepthStrip items={filteredHighlights} onSelectIndex={onOpenLightboxIndex} />

        {/* 4. ROUNDED 3D LIQUID-GLASS BENTO PORTFOLIO */}
        <section
          id="desktop-obras"
          className="max-w-[1340px] mx-auto px-8 xl:px-12 py-24 scroll-mt-24"
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.58, ease: EASE_OUT_STRONG }}
            className="flex flex-wrap items-end justify-between gap-6 mb-10"
          >
            <div>
              <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-white/45">
                Portfólio Curado
              </p>
              <h2 className="font-display text-[clamp(32px,3vw,46px)] font-bold tracking-[-0.035em] text-[#F5F5F7] mt-1.5 leading-[1.06]">
                Obras reais em pele.
              </h2>
            </div>

            <p className="text-[13.5px] text-white/50 tabular-nums-metric">
              {shownWorks.length} de {filteredHighlights.length} em {activeFilterLabel}
            </p>
          </motion.div>

          {/* Liquid Glass Segmented Filter Switcher */}
          <div className="mb-10 inline-flex items-center gap-1 p-1.5 rounded-full bg-white/[0.045] backdrop-blur-2xl border border-white/[0.11] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]">
            {LOOKBOOK_FILTERS.map((tab) => {
              const active = tab.key === lookbookFilter;
              return (
                <button
                  key={tab.key}
                  type="button"
                  data-testid={`desktop-filter-${tab.key}`}
                  onClick={() => onChangeFilter(tab.key)}
                  className={`relative px-4 py-2 rounded-full text-[13px] font-medium transition-colors duration-200 ${
                    active ? 'text-[#0A0A0C]' : 'text-white/60 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="desktop-glass-filter-pill"
                      transition={SPRING_APPLE}
                      className="absolute inset-0 rounded-full bg-[#F5F5F7] shadow-[0_4px_14px_rgba(0,0,0,0.3)]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <motion.div layout className="grid grid-cols-12 gap-5 auto-rows-fr">
            <AnimatePresence mode="popLayout">
              {shownWorks.map((item, idx) => (
                <GlassArtwork3D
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
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                data-testid="desktop-catalog-load-more"
                onClick={() => setVisibleCount((prev) => prev + LOAD_MORE_STEP)}
                className={`h-12 px-8 rounded-full text-[13.5px] font-semibold text-[#F5F5F7] hover:bg-white/[0.1] inline-flex items-center gap-2 transition-colors tabular-nums-metric ${LIQUID_GLASS_SURFACE}`}
              >
                <span>Ver mais obras ({remainingWorks} restantes)</span>
                <ArrowUpRight className="w-4 h-4" />
              </motion.button>
            </div>
          )}
        </section>

        {/* 5. 3D SCROLL-REVEALING COVER-UP & LIQUID GLASS SPECIALTIES */}
        <section id="desktop-coberturas" className="max-w-[1340px] mx-auto px-8 xl:px-12 py-24 scroll-mt-24">
          <div className="grid grid-cols-12 gap-12 xl:gap-16 items-center">
            <div className="col-span-5">
              {coverupModal?.beforeAfterPair ? (
                <GlassScrollCoverup3D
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
              transition={{ duration: 0.62, ease: EASE_OUT_STRONG }}
              className="col-span-7"
            >
              <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-white/45">
                Especialidades &amp; Coberturas
              </p>
              <h2 className="font-display text-[clamp(30px,2.8vw,44px)] font-bold tracking-[-0.035em] text-[#F5F5F7] mt-1.5 leading-[1.08]">
                Transformação precisa, do decalque à cicatrização.
              </h2>
              <p className="mt-3 text-[15.5px] text-white/60 leading-relaxed max-w-[560px]">
                Ao rolar a página, a cobertura ao lado se revela automaticamente em 3D.
                Você também pode arrastar para comparar qualquer detalhe.
              </p>

              <div className="mt-8 space-y-3">
                {SPECIALTY_ROWS.map((row) => (
                  <motion.button
                    key={row.id}
                    type="button"
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.99 }}
                    transition={SPRING_APPLE}
                    onClick={() => onOpenGuideModal(row.id)}
                    className={`group w-full p-4 rounded-[22px] flex items-center gap-4 text-left hover:bg-white/[0.08] transition-colors ${LIQUID_GLASS_SURFACE}`}
                  >
                    <div className="w-14 h-14 rounded-[15px] overflow-hidden bg-[#141418] border border-white/[0.1] shrink-0">
                      <ResilientImage
                        src={row.thumbSrc}
                        alt={row.title}
                        loading="lazy"
                        style={{ objectPosition: row.thumbPos }}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-[17.5px] font-semibold text-[#F5F5F7]">
                        {row.title}
                      </h3>
                      <p className="text-[13px] text-white/55 mt-0.5 leading-snug">
                        {row.shortDesc}
                      </p>
                    </div>
                    <span className="w-9 h-9 rounded-full bg-white/[0.06] border border-white/[0.12] flex items-center justify-center shrink-0 group-hover:bg-white group-hover:text-[#0A0A0C] transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </motion.button>
                ))}
              </div>

              <div className="mt-8 flex items-center gap-3.5">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onOpenQuote('cobertura')}
                  className="h-11 px-6 rounded-full bg-[#F5F5F7] hover:bg-white text-[#0A0A0C] text-[13.5px] font-semibold inline-flex items-center gap-2 transition-colors"
                >
                  <WhatsAppGlyph className="w-4 h-4 text-[#128C7E]" />
                  <span>Avaliar cobertura</span>
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onOpenGuideModal('coberturas')}
                  className={`h-11 px-5 rounded-full text-[13.5px] font-medium text-[#F5F5F7] hover:bg-white/[0.1] inline-flex items-center gap-1.5 transition-colors ${LIQUID_GLASS_SURFACE}`}
                >
                  <span>Abrir guia</span>
                  <ArrowUpRight className="w-4 h-4" />
                </motion.button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 6. BASTIDORES — ZERO DUPLICATE VIDEO! (1 Spotlight + 5 Distinct Reels) */}
        <section
          id="desktop-bastidores"
          className="max-w-[1340px] mx-auto px-8 xl:px-12 py-24 scroll-mt-24"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.56, ease: EASE_OUT_STRONG }}
            className="flex items-end justify-between gap-6 mb-10"
          >
            <div>
              <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-white/45">
                Em Sessão &amp; Bastidores
              </p>
              <h2 className="font-display text-[clamp(30px,2.8vw,42px)] font-bold tracking-[-0.035em] text-[#F5F5F7] mt-1.5 leading-[1.08]">
                O estúdio em movimento.
              </h2>
            </div>
            <p className="text-[13px] text-white/50 tabular-nums-metric">
              {REELS_SHOWCASE.length} vídeos reais gravados no estúdio
            </p>
          </motion.div>

          <div className="grid grid-cols-12 gap-6 items-stretch">
            {/* Active Spotlight Video (Unique, NOT repeated in right grid!) */}
            <motion.button
              type="button"
              whileTap={{ scale: 0.99 }}
              onClick={() => onOpenReel(activeSpotlightReel)}
              className="col-span-5 group relative rounded-[30px] overflow-hidden bg-[#101014] border border-white/[0.14] min-h-[540px] text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_30px_70px_rgba(0,0,0,0.62)]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSpotlightReel.videoSrc}
                  initial={{ opacity: 0.4, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, filter: 'blur(0px)' }}
                  exit={{ opacity: 0.4, filter: 'blur(4px)' }}
                  transition={{ duration: 0.35, ease: EASE_OUT_STRONG }}
                  className="absolute inset-0"
                >
                  <video
                    ref={spotlightVideoRef}
                    src={activeSpotlightReel.videoSrc}
                    poster={activeSpotlightReel.thumbnailSrc}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              <div className="pointer-events-none absolute inset-x-4 bottom-4 p-4 rounded-[22px] bg-[#0B0B0E]/60 backdrop-blur-2xl saturate-[1.45] border border-white/[0.16] shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <span className="block text-[11px] text-white/60 font-medium">
                    {activeSpotlightReel.category} · Reproduzindo agora
                  </span>
                  <h3 className="font-display text-[19px] font-semibold text-[#F5F5F7] leading-tight mt-0.5 truncate">
                    {activeSpotlightReel.shortTitle}
                  </h3>
                </div>
                <span className="w-11 h-11 rounded-full bg-white/[0.14] border border-white/[0.24] text-white flex items-center justify-center shrink-0 group-hover:bg-white group-hover:text-[#0A0A0C] transition-colors">
                  <Volume2 className="w-4 h-4" />
                </span>
              </div>
            </motion.button>

            {/* Right: 5 OTHER Distinct Reels (Zero Duplicates!) */}
            <div className="col-span-7 grid grid-cols-6 gap-4">
              {secondaryReels.map(({ reel, originalIndex }, idx) => (
                <motion.button
                  key={reel.id}
                  type="button"
                  initial={{ opacity: 0, scale: 0.95, y: 16 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{
                    duration: 0.48,
                    delay: idx * 0.04,
                    ease: EASE_OUT_STRONG,
                  }}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  onMouseEnter={() => setActiveSpotlightIndex(originalIndex)}
                  onClick={() => onOpenReel(reel)}
                  className={`group relative rounded-[24px] overflow-hidden bg-[#121216] border border-white/[0.12] text-left shadow-[0_16px_40px_rgba(0,0,0,0.45)] min-h-[260px] ${
                    idx < 2 ? 'col-span-3' : 'col-span-2'
                  }`}
                >
                  <ResilientImage
                    src={reel.thumbnailSrc}
                    alt={reel.title}
                    loading="lazy"
                    style={{ objectPosition: reel.thumbnailPosition ?? '50% 38%' }}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-106"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(10,10,14,0.06) 0%, rgba(10,10,14,0.18) 52%, rgba(10,10,14,0.86) 100%)',
                    }}
                  />

                  <span className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/[0.14] backdrop-blur-xl border border-white/[0.25] text-white flex items-center justify-center group-hover:bg-white group-hover:text-[#0A0A0C] transition-colors">
                    <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                  </span>

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4">
                    <p className="text-[11px] text-white/65 font-medium">
                      {reel.category}
                    </p>
                    <p className="font-display text-[15px] font-semibold text-[#F5F5F7] leading-tight mt-0.5 line-clamp-2">
                      {reel.shortTitle}
                    </p>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </section>

        {/* 7. LIQUID GLASS GOOGLE REVIEWS */}
        <section id="desktop-avaliacoes" className="max-w-[1340px] mx-auto px-8 xl:px-12 py-24 scroll-mt-24">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.56, ease: EASE_OUT_STRONG }}
            className="flex items-end justify-between gap-6 mb-10"
          >
            <div>
              <div className="inline-flex items-center gap-2 mb-2.5">
                <GoogleG className="w-4 h-4" />
                <span className="text-[12px] uppercase tracking-[0.14em] text-white/50 font-medium">
                  Avaliações verificadas no Google
                </span>
              </div>
              <h2 className="font-display text-[clamp(30px,2.8vw,42px)] font-bold tracking-[-0.035em] text-[#F5F5F7] leading-[1.08] flex items-center gap-3">
                <span>Nota {BRAND_PROFILE.rating}</span>
                <span className="inline-flex items-center gap-1" aria-label="5 estrelas">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="w-5 h-5 fill-[#F5F5F7] text-[#F5F5F7]" />
                  ))}
                </span>
              </h2>
            </div>

            <motion.a
              whileTap={{ scale: 0.97 }}
              href={BRAND_PROFILE.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`h-11 px-5 rounded-full text-[13px] font-semibold text-[#F5F5F7] hover:bg-white/[0.1] inline-flex items-center gap-2 transition-colors ${LIQUID_GLASS_SURFACE}`}
            >
              <span>Avaliar no Google</span>
              <ArrowUpRight className="w-4 h-4" />
            </motion.a>
          </motion.div>

          <div className="grid grid-cols-3 gap-5">
            {visibleReviews.map((rev, idx) => (
              <motion.article
                key={rev.id}
                initial={{ opacity: 0, y: 18, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{
                  duration: 0.48,
                  delay: Math.min(idx * 0.05, 0.15),
                  ease: EASE_OUT_STRONG,
                }}
                whileHover={{ y: -4 }}
                className={`rounded-[26px] p-7 flex flex-col justify-between gap-6 transition-colors hover:bg-white/[0.065] ${LIQUID_GLASS_SURFACE}`}
              >
                <div>
                  <div className="flex items-center gap-0.5 mb-4" aria-label="5 estrelas">
                    {Array.from({ length: rev.stars }).map((_, sIdx) => (
                      <Star key={sIdx} className="w-3.5 h-3.5 fill-white/85 text-white/85" />
                    ))}
                  </div>
                  <p className="text-[15px] leading-[1.68] text-white/88">
                    “{rev.text}”
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-white/[0.08]">
                  {rev.avatarSrc ? (
                    <ResilientImage
                      src={rev.avatarSrc}
                      alt={rev.author}
                      loading="lazy"
                      className="w-9 h-9 rounded-full object-cover border border-white/20 shrink-0"
                    />
                  ) : (
                    <span className="w-9 h-9 rounded-full bg-white/[0.08] border border-white/15 text-white text-[11px] font-semibold flex items-center justify-center shrink-0">
                      {getAuthorInitials(rev.author)}
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="text-[13.5px] font-semibold text-[#F5F5F7] truncate">
                      {rev.author}
                    </p>
                    <p className="text-[11.5px] text-white/50 truncate">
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
                className="text-[13.5px] font-medium text-white/70 hover:text-white underline underline-offset-4 transition-colors"
              >
                {showAllReviews
                  ? 'Mostrar menos avaliações'
                  : `Ver todas as ${REAL_GOOGLE_REVIEWS.length} avaliações`}
              </button>
            </div>
          )}
        </section>

        {/* 8. FAQ SPLIT */}
        <section className="max-w-[1340px] mx-auto px-8 xl:px-12 py-24 grid grid-cols-12 gap-14 items-start">
          <div className="col-span-4 sticky top-28">
            <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-white/45">
              Dúvidas Frequentes
            </p>
            <h2 className="font-display text-[clamp(28px,2.5vw,38px)] font-bold tracking-[-0.035em] text-[#F5F5F7] mt-1.5 leading-[1.1]">
              Antes da sua sessão.
            </h2>
            <p className="text-[14.5px] text-white/55 mt-4 leading-relaxed">
              Ficou alguma dúvida sobre cobertura, referência ou tamanho? Fale direto com o André.
            </p>
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => onOpenQuote('tattoo')}
              className={`mt-6 h-11 px-5 rounded-full text-[13px] font-semibold text-[#F5F5F7] hover:bg-white/[0.1] inline-flex items-center gap-2 transition-colors ${LIQUID_GLASS_SURFACE}`}
            >
              <WhatsAppGlyph className="w-4 h-4 text-[#128C7E]" />
              <span>Tirar dúvida no WhatsApp</span>
            </motion.button>
          </div>

          <div className="col-span-8 space-y-3">
            {STUDIO_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`rounded-[22px] overflow-hidden transition-colors ${
                    isOpen
                      ? 'bg-white/[0.07] border border-white/[0.18]'
                      : LIQUID_GLASS_SURFACE
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-6 text-left"
                  >
                    <span className="font-display text-[17px] font-semibold text-[#F5F5F7]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-white/70 shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                        isOpen ? 'rotate-180' : 'rotate-0'
                      }`}
                    />
                  </button>
                  <div
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-250 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden min-h-0">
                      <p className="px-6 pb-5 pr-12 text-[14.5px] text-white/68 leading-[1.7]">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 9. LIQUID GLASS STUDIO FOOTER */}
        <footer id="desktop-estudio" className="max-w-[1340px] mx-auto px-8 xl:px-12 pb-12 pt-8 scroll-mt-24">
          <div className={`rounded-[34px] p-12 grid grid-cols-12 gap-12 items-center ${LIQUID_GLASS_SURFACE}`}>
            <div className="col-span-7">
              <h2 className="font-display text-[clamp(32px,3.2vw,48px)] font-bold tracking-[-0.035em] text-[#F5F5F7] leading-[1.06]">
                Pronto para tirar sua ideia do papel?
              </h2>
              <p className="mt-4 text-[15.5px] text-white/60 max-w-[500px] leading-relaxed">
                Envie sua referência, região do corpo e tamanho aproximado direto no WhatsApp oficial.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onOpenQuote('tattoo')}
                  className="h-12 px-7 rounded-full bg-[#F5F5F7] hover:bg-white text-[#0A0A0C] text-[14px] font-semibold inline-flex items-center gap-2.5 transition-colors"
                >
                  <WhatsAppGlyph className="w-4 h-4 text-[#128C7E]" />
                  <span>Solicitar orçamento</span>
                </motion.button>
                <a
                  href={BRAND_PROFILE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-12 px-5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.14] text-[13.5px] font-medium text-[#F5F5F7] inline-flex items-center gap-2 transition-colors"
                >
                  <InstagramSunsetGlyph className="w-4 h-4" />
                  <span>Instagram</span>
                </a>
                <a
                  href={BRAND_PROFILE.threadsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-12 px-5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.14] text-[13.5px] font-medium text-[#F5F5F7] inline-flex items-center gap-2 transition-colors"
                >
                  <ThreadsGlyph className="w-4 h-4 text-[#F5F5F7]" />
                  <span>Threads</span>
                </a>
              </div>
            </div>

            <div className="col-span-5 rounded-[24px] p-6 bg-black/35 border border-white/[0.1] space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-white/75 shrink-0 mt-1" />
                <div>
                  <p className="font-display text-[16px] font-semibold text-[#F5F5F7]">
                    {BRAND_PROFILE.addressShort}
                  </p>
                  <p className="text-[13px] text-white/50 mt-0.5">
                    Bertioga - SP · CEP 11250-117
                  </p>
                </div>
              </div>
              <div className="pt-3.5 border-t border-white/[0.08] flex items-center justify-between gap-2 text-[12.5px] text-white/65">
                <span className="inline-flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-white/60" />
                  <span>{STORE_HOURS.compactSchedule}</span>
                </span>
                <span className="text-white/90 font-medium">{studioStatus.shortBadge}</span>
              </div>
              <a
                href={BRAND_PROFILE.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-11 rounded-full bg-white/[0.08] hover:bg-white/[0.14] border border-white/[0.14] text-[13px] font-semibold text-[#F5F5F7] inline-flex items-center justify-center gap-2 transition-colors"
              >
                <GoogleMapsGlyph className="w-3.5 h-4" />
                <span>Abrir no Google Maps</span>
              </a>
            </div>
          </div>

          <div className="mt-8 px-2 flex items-center justify-between text-[12px] text-white/40">
            <p>
              {BRAND_PROFILE.brandName} · {BRAND_PROFILE.awardLabel} ({BRAND_PROFILE.awardSource})
            </p>
            <p className="tabular-nums-metric">
              WhatsApp oficial {primaryChannel.displayPhone}
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}
