import React, { useEffect, useRef } from 'react';
import { Award, Star } from 'lucide-react';
import { BRAND_PROFILE } from '../utils/brandLogic';
import { ResilientImage } from './ResilientImage';

interface HeroStage3DProps {
  onOpenAwardGuide?: () => void;
}

export function HeroStage3D({ onOpenAwardGuide }: HeroStage3DProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const portraitLayerRef = useRef<HTMLDivElement>(null);
  const emblemLayerRef = useRef<HTMLDivElement>(null);
  const rimLayerRef = useRef<HTMLDivElement>(null);

  const targetRef = useRef({ rx: 0, ry: 0, px: 0, py: 0 });
  const currentRef = useRef({ rx: 0, ry: 0, px: 0, py: 0 });
  const scrollOffsetRef = useRef(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    let rafId = 0;
    let isRunning = true;

    const handleScroll = () => {
      scrollOffsetRef.current = Math.min(180, Math.max(0, window.scrollY));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    const tick = () => {
      if (!isRunning) return;
      const cur = currentRef.current;
      const tgt = targetRef.current;

      // Smooth damped lerp (zero overshoot, Premium personality)
      cur.rx += (tgt.rx - cur.rx) * 0.1;
      cur.ry += (tgt.ry - cur.ry) * 0.1;
      cur.px += (tgt.px - cur.px) * 0.1;
      cur.py += (tgt.py - cur.py) * 0.1;

      const scrollShift = scrollOffsetRef.current;

      if (rimLayerRef.current) {
        rimLayerRef.current.style.transform = `translate3d(${-cur.px * 10}px, ${-cur.py * 8 + scrollShift * 0.08}px, 0)`;
      }

      if (portraitLayerRef.current) {
        portraitLayerRef.current.style.transform = `perspective(1000px) rotateX(${cur.rx * 0.65}deg) rotateY(${cur.ry * 0.65}deg) translate3d(${cur.px * 5}px, ${cur.py * 4 + scrollShift * 0.16}px, 0) scale(1.03)`;
      }

      if (emblemLayerRef.current) {
        emblemLayerRef.current.style.transform = `perspective(1000px) rotateX(${cur.rx * 1.15}deg) rotateY(${cur.ry * 1.15}deg) translate3d(${-cur.px * 7}px, ${-cur.py * 5 - scrollShift * 0.05}px, 24px)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'hidden') {
        isRunning = false;
        cancelAnimationFrame(rafId);
      } else if (!isRunning) {
        isRunning = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    rafId = requestAnimationFrame(tick);

    return () => {
      isRunning = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    targetRef.current = {
      rx: -ny * 7,
      ry: nx * 9,
      px: nx,
      py: ny,
    };
  };

  const handlePointerLeave = () => {
    targetRef.current = { rx: 0, ry: 0, px: 0, py: 0 };
  };

  return (
    <header
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative"
    >
      {/* 3D Layered Dark-Studio Portrait Stage */}
      <div className="relative h-[264px] w-full overflow-hidden bg-[#111010]">
        {/* Layer 0: Subtle warm copper-amber cyclorama rim light */}
        <div
          ref={rimLayerRef}
          aria-hidden="true"
          className="pointer-events-none absolute -inset-6 opacity-80"
          style={{
            background:
              'radial-gradient(62% 58% at 50% 30%, rgba(234, 106, 32, 0.2) 0%, rgba(224, 168, 140, 0.08) 42%, transparent 74%)',
          }}
        />

        {/* Layer 1: High-res Studio Portrait (full head headroom + tattooed shoulders) */}
        <div
          ref={portraitLayerRef}
          className="absolute inset-0 will-change-transform"
          style={{ transformOrigin: '50% 35%' }}
        >
          <ResilientImage
            src={BRAND_PROFILE.heroPortraitUrl}
            alt="André Lima — Tatuador premiado em Bertioga/SP"
            loading="eager"
            className="w-full h-full object-cover object-[50%_5%]"
          />
        </div>

        {/* Seamless dark obsidian dissolve into shell canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(17,16,16,0.06) 0%, rgba(17,16,16,0.18) 48%, rgba(17,16,16,0.84) 82%, #111010 100%)',
          }}
        />

        {/* Subtle 1º Lugar Award Pill in Top Corner */}
        {onOpenAwardGuide && (
          <button
            type="button"
            onClick={onOpenAwardGuide}
            data-testid="hero-award-pill"
            className="absolute top-3 right-3 z-20 inline-flex items-center gap-1.5 rounded-full bg-[#141211]/82 border border-[#E0A88C]/30 px-2.5 py-1 text-[10.5px] font-semibold text-[#F2C18D] shadow-[0_6px_18px_rgba(0,0,0,0.48)] backdrop-blur-sm tactile-press hover:border-[#EA6A20]/60"
          >
            <Award className="w-3 h-3 text-[#EA6A20] shrink-0" />
            <span>1º Lugar 2026</span>
          </button>
        )}
      </div>

      {/* Layer 2: Floating Transparent Molten-Gold Official Lettering Crest + Identity */}
      <div className="px-4 -mt-14 relative z-10 text-center">
        <div
          ref={emblemLayerRef}
          className="mx-auto max-w-[238px] h-[68px] flex items-center justify-center will-change-transform"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <ResilientImage
            src={BRAND_PROFILE.goldLogoUrl}
            alt="Logotipo oficial André Lima Tattoo Studio"
            loading="eager"
            className="h-full w-auto max-w-full object-contain drop-shadow-[0_8px_22px_rgba(0,0,0,0.88)]"
          />
        </div>

        <h1 className="font-display text-[22px] font-bold tracking-tight text-[#F6F2EC] mt-1">
          {BRAND_PROFILE.brandName}
        </h1>
        <p className="text-[12.5px] text-[#C6BDB5] mt-0.5">
          Realismo · Black &amp; Grey · Colorido · Bertioga
        </p>
        <p className="text-[11.5px] text-[#968C83] mt-1 inline-flex items-center justify-center gap-1.5">
          <Star className="w-3 h-3 fill-[#EA6A20] text-[#EA6A20]" />
          <span className="font-semibold text-[#F2C18D] tabular-nums-metric">
            {BRAND_PROFILE.rating}
          </span>
          <span>({BRAND_PROFILE.reviewsCount} avaliações)</span>
          <span aria-hidden="true">·</span>
          <span>Premiado 1º Lugar</span>
        </p>
      </div>
    </header>
  );
}
