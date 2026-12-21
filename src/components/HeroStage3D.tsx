import React, { useEffect, useRef } from 'react';
import { Star } from 'lucide-react';
import { BRAND_PROFILE } from '../utils/brandLogic';
import { ResilientImage } from './ResilientImage';

export function HeroStage3D() {
  const stageRef = useRef<HTMLDivElement>(null);
  const portraitLayerRef = useRef<HTMLDivElement>(null);
  const identityLayerRef = useRef<HTMLDivElement>(null);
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

      cur.rx += (tgt.rx - cur.rx) * 0.1;
      cur.ry += (tgt.ry - cur.ry) * 0.1;
      cur.px += (tgt.px - cur.px) * 0.1;
      cur.py += (tgt.py - cur.py) * 0.1;

      const isDesktop = window.innerWidth >= 1024;
      const scrollShift = isDesktop ? 0 : scrollOffsetRef.current;

      if (rimLayerRef.current) {
        rimLayerRef.current.style.transform = `translate3d(${-cur.px * 10}px, ${-cur.py * 8 + scrollShift * 0.08}px, 0)`;
      }

      if (portraitLayerRef.current) {
        portraitLayerRef.current.style.transform = `perspective(1050px) rotateX(${cur.rx * 0.55}deg) rotateY(${cur.ry * 0.55}deg) translate3d(${cur.px * 4.5}px, ${cur.py * 3.5 + scrollShift * 0.14}px, 0) scale(1.02)`;
      }

      if (identityLayerRef.current) {
        identityLayerRef.current.style.transform = `perspective(1050px) rotateX(${cur.rx * 0.7}deg) rotateY(${cur.ry * 0.7}deg) translate3d(${-cur.px * 4}px, ${-cur.py * 3 - scrollShift * 0.04}px, 16px)`;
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
      rx: -ny * 6,
      ry: nx * 8,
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
      {/* 3D Layered Dark-Studio Portrait Stage (André Lima + Prêmio Melhores do Ano 2026) */}
      <div className="relative h-[370px] sm:h-[390px] lg:h-[356px] w-full overflow-hidden bg-[#111010] lg:rounded-t-[24px]">
        {/* Layer 0: Subtle warm copper-amber studio rim light */}
        <div
          ref={rimLayerRef}
          aria-hidden="true"
          className="pointer-events-none absolute -inset-6 opacity-75"
          style={{
            background:
              'radial-gradient(60% 56% at 50% 28%, rgba(234, 106, 32, 0.16) 0%, rgba(224, 168, 140, 0.06) 44%, transparent 74%)',
          }}
        />

        {/* Layer 1: Centered Studio Portrait framing André Lima, trophy star & 2026 award plaque */}
        <div
          ref={portraitLayerRef}
          className="absolute inset-0 will-change-transform"
          style={{ transformOrigin: '50% 36%' }}
        >
          <ResilientImage
            src={BRAND_PROFILE.heroPortraitUrl}
            alt="André Lima — Tatuador premiado em 1º lugar Melhores do Ano 2026 em Bertioga/SP"
            loading="eager"
            className="w-full h-full object-cover object-[50%_18%]"
          />
        </div>

        {/* Seamless dark obsidian dissolve into shell canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(17,16,16,0.04) 0%, rgba(17,16,16,0.06) 66%, rgba(17,16,16,0.74) 88%, #111010 100%)',
          }}
        />
      </div>

      {/* Layer 2: Clean Typographic Identity (zero logo, zero floating badge) */}
      <div
        ref={identityLayerRef}
        className="px-4 -mt-5 relative z-10 text-center will-change-transform"
      >
        <h1 className="font-display text-[23px] font-bold tracking-tight text-[#F6F2EC] leading-tight">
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
