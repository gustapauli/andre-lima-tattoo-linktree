import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CuratedHighlightItem } from '../utils/brandLogic';
import { ResilientImage } from './ResilientImage';

interface GlidingTattooStrip3DProps {
  items: CuratedHighlightItem[];
  onSelectItemId: (itemId: string) => void;
}

const CARD_WIDTH = 166;
const GLIDE_SPEED = 0.068; // calm continuous gallery rotation
const ARC_RADIUS = 440;
const HYDRATE_WINDOW = 5; // hydrate img src lazily when within 5 slots of center

export function GlidingTattooStrip3D({ items, onSelectItemId }: GlidingTattooStrip3DProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const veilRefs = useRef<(HTMLDivElement | null)[]>([]);
  const rimRefs = useRef<(HTMLDivElement | null)[]>([]);
  const hydratedSetRef = useRef<Set<number>>(new Set());

  const progressRef = useRef(0);
  const velocityRef = useRef(0);
  const isHoveredRef = useRef(false);
  const isInteractingRef = useRef(false);
  const isInViewportRef = useRef(true);
  const isTabVisibleRef = useRef(true);
  const resumeAtRef = useRef(0);

  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setPrefersReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const dragRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    startY: number;
    lastX: number;
    lastTime: number;
    startProgress: number;
    hasMoved: boolean;
    axisLocked: 'x' | 'y' | null;
  }>({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastTime: 0,
    startProgress: 0,
    hasMoved: false,
    axisLocked: null,
  });

  const shouldArc = items.length >= 3 && !prefersReducedMotion;

  // Duplicate only for 3-4 item sets so the 3D arc wrap threshold stays offscreen
  const virtualItems = useMemo(() => {
    if (!shouldArc) return items;
    if (items.length <= 4) {
      return [...items, ...items];
    }
    return items;
  }, [items, shouldArc]);

  const totalSlots = virtualItems.length;

  const hydrateCardImage = useCallback((idx: number, el: HTMLButtonElement) => {
    if (hydratedSetRef.current.has(idx)) return;
    const img = el.querySelector('img[data-src]') as HTMLImageElement | null;
    if (img && img.dataset.src) {
      img.src = img.dataset.src;
      img.removeAttribute('data-src');
      hydratedSetRef.current.add(idx);
    }
  }, []);

  const updateCards = useCallback(() => {
    if (totalSlots <= 0) return;
    const currentProg = progressRef.current;

    for (let i = 0; i < totalSlots; i++) {
      const el = cardRefs.current[i];
      if (!el) continue;

      let diff = (((i - currentProg) % totalSlots) + totalSlots) % totalSlots;
      if (diff > totalSlots / 2) diff -= totalSlots;

      const absDiff = Math.abs(diff);

      // Stream upcoming images smoothly just before they curve into view
      if (absDiff <= HYDRATE_WINDOW) {
        hydrateCardImage(i, el);
      }

      if (absDiff > 2.45) {
        el.style.opacity = '0';
        el.style.pointerEvents = 'none';
        el.style.visibility = 'hidden';
        continue;
      }

      // Concave 3D gallery arc curving into warm obsidian depth
      const rad = diff * 0.355;
      const x = ARC_RADIUS * Math.sin(rad);
      const z = ARC_RADIUS * (Math.cos(rad) - 1);
      const rotY = rad * (180 / Math.PI);
      const rotX = 3.5;
      const scale = Math.max(0.74, 1 - absDiff * 0.085);
      const opacity = Math.max(0, 1 - Math.pow(absDiff / 2.38, 2));

      el.style.visibility = 'visible';
      el.style.opacity = String(opacity);
      el.style.pointerEvents = absDiff < 1.35 ? 'auto' : 'none';
      el.style.zIndex = String(Math.round(50 - absDiff * 10));
      el.style.transform = `translate3d(${x.toFixed(2)}px, 0px, ${z.toFixed(2)}px) rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX}deg) scale(${scale.toFixed(4)})`;

      const veil = veilRefs.current[i];
      if (veil) {
        const depthDarken = Math.min(0.48, Math.max(0, absDiff * 0.24));
        veil.style.opacity = depthDarken.toFixed(3);
      }

      const rim = rimRefs.current[i];
      if (rim) {
        const focusGlow = Math.max(0, 1 - absDiff * 1.45);
        rim.style.opacity = focusGlow.toFixed(3);
      }
    }
  }, [totalSlots, hydrateCardImage]);

  useEffect(() => {
    progressRef.current = 0;
    velocityRef.current = 0;
    hydratedSetRef.current = new Set();
    cardRefs.current = cardRefs.current.slice(0, totalSlots);
    veilRefs.current = veilRefs.current.slice(0, totalSlots);
    rimRefs.current = rimRefs.current.slice(0, totalSlots);
    updateCards();
  }, [items, totalSlots, updateCards]);

  // GPU hygiene: pause rAF cleanly when off-screen or tab hidden
  useEffect(() => {
    if (!shouldArc || totalSlots <= 0) return;

    const stageEl = stageRef.current;
    let observer: IntersectionObserver | null = null;
    if (stageEl && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          isInViewportRef.current = entries[0]?.isIntersecting ?? true;
        },
        { rootMargin: '80px' }
      );
      observer.observe(stageEl);
    }

    const handleVisibility = () => {
      isTabVisibleRef.current = document.visibilityState === 'visible';
    };
    document.addEventListener('visibilitychange', handleVisibility);

    let animId = 0;
    let lastTime = performance.now();

    const loop = (now: number) => {
      const dt = Math.min(64, now - lastTime) / 1000;
      lastTime = now;

      if (isInViewportRef.current && isTabVisibleRef.current) {
        if (!isInteractingRef.current) {
          if (Math.abs(velocityRef.current) > 0.006) {
            progressRef.current =
              (((progressRef.current + velocityRef.current * dt) % totalSlots) + totalSlots) %
              totalSlots;
            velocityRef.current *= Math.exp(-5.4 * dt);
          } else {
            velocityRef.current = 0;
            const isPaused = isHoveredRef.current || now < resumeAtRef.current;
            if (!isPaused) {
              progressRef.current = (progressRef.current + GLIDE_SPEED * dt) % totalSlots;
            }
          }
          updateCards();
        }
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(animId);
      observer?.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [shouldArc, totalSlots, updateCards]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!shouldArc || totalSlots <= 0) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    isInteractingRef.current = true;
    velocityRef.current = 0;
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastTime: performance.now(),
      startProgress: progressRef.current,
      hasMoved: false,
      axisLocked: null,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragRef.current;
    if (!state.active || state.pointerId !== e.pointerId || totalSlots <= 0) return;

    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;

    if (state.axisLocked === null) {
      if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
        state.axisLocked = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
        if (state.axisLocked === 'x') {
          try {
            e.currentTarget.setPointerCapture(e.pointerId);
          } catch {
            // Ignore capture failures on synthetic events
          }
        } else {
          state.active = false;
          isInteractingRef.current = false;
          return;
        }
      } else {
        return;
      }
    }

    if (state.axisLocked !== 'x') return;

    if (Math.abs(dx) > 6) {
      state.hasMoved = true;
    }

    const now = performance.now();
    const dt = Math.max(8, now - state.lastTime) / 1000;
    const instantVel = -(e.clientX - state.lastX) / 138 / dt;
    velocityRef.current = Math.max(-4.8, Math.min(4.8, instantVel * 0.55 + velocityRef.current * 0.45));
    state.lastX = e.clientX;
    state.lastTime = now;

    const stepShift = dx / 138;
    progressRef.current =
      (((state.startProgress - stepShift) % totalSlots) + totalSlots) % totalSlots;
    updateCards();
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragRef.current;
    if (!state.active || state.pointerId !== e.pointerId) return;

    state.active = false;
    isInteractingRef.current = false;
    if (!state.hasMoved) {
      velocityRef.current = 0;
    }
    resumeAtRef.current = performance.now() + 900;

    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore
    }
  };

  if (items.length <= 2) {
    return (
      <div className="grid grid-cols-2 gap-2.5">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            data-testid={`highlight-card-${item.id}`}
            onClick={() => onSelectItemId(item.id)}
            className="group atelier-card rounded-[14px] overflow-hidden text-left tactile-press"
          >
            <div className="h-[202px] w-full overflow-hidden bg-[#131110]">
              <ResilientImage
                src={item.imageSrc}
                alt={item.title}
                loading="eager"
                style={{ objectPosition: item.imageObjectPosition ?? '50% 36%' }}
                className="w-full h-full object-cover hover-zoom-img"
              />
            </div>
            <div className="px-2.5 py-2">
              <p className="text-[12.5px] font-semibold text-[#F6F2EC] truncate">
                {item.shortTitle}
              </p>
              <p className="text-[11px] text-[#968C83] truncate mt-0.5">{item.categoryTag}</p>
            </div>
          </button>
        ))}
      </div>
    );
  }

  if (prefersReducedMotion) {
    return (
      <div className="flex gap-2.5 overflow-x-auto scrollbar-none snap-x -mx-4 px-4 lg:mx-0 lg:px-0 pb-1">
        {items.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            data-testid={`highlight-card-${item.id}`}
            onClick={() => onSelectItemId(item.id)}
            style={{ width: `${CARD_WIDTH}px` }}
            className="group shrink-0 snap-start atelier-card rounded-[14px] overflow-hidden text-left tactile-press"
          >
            <div className="h-[196px] w-full overflow-hidden bg-[#131110]">
              <ResilientImage
                src={item.imageSrc}
                alt={item.title}
                loading={idx < 4 ? 'eager' : 'lazy'}
                style={{ objectPosition: item.imageObjectPosition ?? '50% 36%' }}
                className="w-full h-full object-cover hover-zoom-img"
              />
            </div>
            <div className="px-2.5 py-2">
              <p className="text-[12.5px] font-semibold text-[#F6F2EC] leading-tight truncate">
                {item.shortTitle}
              </p>
              <p className="text-[10.5px] text-[#968C83] leading-tight truncate mt-0.5">
                {item.categoryTag}
              </p>
            </div>
          </button>
        ))}
      </div>
    );
  }

  return (
    <div
      ref={stageRef}
      data-testid="portfolio-arc-stage"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
      style={{ perspective: '1120px', perspectiveOrigin: '50% 50%' }}
      className="relative -mx-4 lg:mx-0 h-[268px] lg:h-[296px] lg:rounded-[18px] lg:border lg:border-[#E0A88C]/10 lg:bg-[#0D0C0C]/65 overflow-hidden select-none cursor-grab active:cursor-grabbing touch-pan-y flex items-center justify-center my-0.5"
    >
      {/* Subtle warm obsidian canvas edge fade masks */}
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-9 lg:w-20 z-50 bg-gradient-to-r from-[#111010] lg:from-[#0D0C0C] to-transparent" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-9 lg:w-20 z-50 bg-gradient-to-l from-[#111010] lg:from-[#0D0C0C] to-transparent" />

      {virtualItems.map((item, idx) => {
        const isInitialWindow = idx <= HYDRATE_WINDOW || idx >= totalSlots - 4;
        return (
          <button
            key={`${item.id}-${idx}`}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            type="button"
            data-testid={idx < items.length ? `highlight-card-${item.id}` : undefined}
            onClick={() => {
              if (dragRef.current.hasMoved) return;
              onSelectItemId(item.id);
            }}
            style={{
              position: 'absolute',
              width: `${CARD_WIDTH}px`,
              transformStyle: 'preserve-3d',
              transformOrigin: 'center center',
              willChange: 'transform, opacity',
            }}
            className="group atelier-card rounded-[15px] overflow-hidden text-left select-none shadow-[0_16px_34px_rgba(0,0,0,0.62)]"
          >
            {/* Dynamic Copper Top-Edge Specular Rim when Centered */}
            <div
              ref={(el) => {
                rimRefs.current[idx] = el;
              }}
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] z-20"
              style={{
                opacity: 0,
                background:
                  'linear-gradient(90deg, transparent 5%, #E0A88C 35%, #EA6A20 50%, #E0A88C 65%, transparent 95%)',
              }}
            />

            <div className="relative h-[198px] w-full overflow-hidden bg-[#131110] pointer-events-none">
              {isInitialWindow ? (
                <ResilientImage
                  src={item.imageSrc}
                  alt={item.title}
                  loading="eager"
                  draggable={false}
                  style={{ objectPosition: item.imageObjectPosition ?? '50% 36%' }}
                  className="w-full h-full object-cover hover-zoom-img"
                />
              ) : (
                <img
                  data-src={item.imageSrc}
                  alt={item.title}
                  decoding="async"
                  draggable={false}
                  referrerPolicy="no-referrer"
                  style={{ objectPosition: item.imageObjectPosition ?? '50% 36%' }}
                  className="w-full h-full object-cover hover-zoom-img"
                />
              )}

              <div
                ref={(el) => {
                  veilRefs.current[idx] = el;
                }}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[#0B0A0A]"
                style={{ opacity: 0 }}
              />
            </div>

            <div className="px-2.5 py-2 pointer-events-none">
              <p className="text-[12.5px] font-semibold text-[#F6F2EC] leading-tight truncate">
                {item.shortTitle}
              </p>
              <p className="text-[10.5px] text-[#968C83] leading-tight truncate mt-0.5">
                {item.categoryTag}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
