import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Star } from 'lucide-react';
import { GoogleReviewItem } from '../utils/brandLogic';
import { ResilientImage } from './ResilientImage';

interface GlidingReviewsStripProps {
  reviews: GoogleReviewItem[];
}

const HOLD_MS = 4800;
const SLIDE_MS = 650;

function getAuthorInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'AL';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function GlidingReviewsStrip({ reviews }: GlidingReviewsStripProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [disableTransition, setDisableTransition] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);

  const resumeTimerRef = useRef<number | null>(null);
  const resetTimerRef = useRef<number | null>(null);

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
    axisLocked: 'x' | 'y' | null;
  }>({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    axisLocked: null,
  });

  const slides = useMemo(() => {
    if (reviews.length <= 1) return reviews;
    return [...reviews, reviews[0]];
  }, [reviews]);

  const activeDot = reviews.length > 0 ? slideIndex % reviews.length : 0;

  useEffect(() => {
    setSlideIndex(0);
    setDisableTransition(false);
  }, [reviews]);

  useEffect(() => {
    if (reviews.length <= 1 || slideIndex !== reviews.length) return;

    resetTimerRef.current = window.setTimeout(() => {
      setDisableTransition(true);
      setSlideIndex(0);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setDisableTransition(false);
        });
      });
    }, SLIDE_MS + 30);

    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, [reviews.length, slideIndex]);

  useEffect(() => {
    if (reviews.length <= 1 || isPaused || prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      if (document.visibilityState === 'hidden') return;
      setSlideIndex((prev) => {
        if (prev >= reviews.length) return 0;
        return prev + 1;
      });
    }, HOLD_MS);

    return () => window.clearInterval(timer);
  }, [reviews.length, isPaused, prefersReducedMotion]);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current !== null) window.clearTimeout(resumeTimerRef.current);
      if (resetTimerRef.current !== null) window.clearTimeout(resetTimerRef.current);
    };
  }, []);

  const pauseTemporarily = (delayMs = 1500) => {
    if (resumeTimerRef.current !== null) {
      window.clearTimeout(resumeTimerRef.current);
    }
    setIsPaused(true);
    resumeTimerRef.current = window.setTimeout(() => {
      setIsPaused(false);
    }, delayMs);
  };

  const handleSelectDot = (idx: number) => {
    setDisableTransition(false);
    setSlideIndex(idx);
    pauseTemporarily(4500);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reviews.length <= 1) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    setIsPaused(true);
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      axisLocked: null,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragRef.current;
    if (!state.active || state.pointerId !== e.pointerId) return;

    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;

    if (state.axisLocked === null) {
      if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
        state.axisLocked = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
        if (state.axisLocked === 'x') {
          try {
            e.currentTarget.setPointerCapture(e.pointerId);
          } catch {
            // Ignore synthetic capture failures
          }
        } else {
          state.active = false;
          pauseTemporarily(900);
          return;
        }
      } else {
        return;
      }
    }

    if (state.axisLocked !== 'x') return;
    setDragOffsetPx(Math.max(-90, Math.min(90, dx)));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragRef.current;
    if (!state.active || state.pointerId !== e.pointerId) return;

    const dx = e.clientX - state.startX;
    state.active = false;
    setDragOffsetPx(0);

    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore
    }

    if (state.axisLocked === 'x' && Math.abs(dx) > 36 && reviews.length > 1) {
      setDisableTransition(false);
      if (dx < 0) {
        setSlideIndex((prev) => (prev >= reviews.length ? 0 : prev + 1));
      } else {
        setSlideIndex((prev) => (prev <= 0 ? reviews.length - 1 : prev - 1));
      }
    }

    pauseTemporarily(2800);
  };

  return (
    <div data-testid="gliding-reviews-strip" className="select-none">
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="overflow-hidden touch-pan-y cursor-grab active:cursor-grabbing rounded-[14px]"
      >
        <div
          data-testid="gliding-reviews-track"
          className="flex will-change-transform"
          style={{
            transform: `translate3d(calc(-${slideIndex * 100}% + ${dragOffsetPx}px), 0, 0)`,
            transitionProperty: disableTransition || dragOffsetPx !== 0 ? 'none' : 'transform',
            transitionDuration: prefersReducedMotion ? '150ms' : `${SLIDE_MS}ms`,
            transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {slides.map((rev, idx) => (
            <div key={`${rev.id}-${idx}`} className="w-full shrink-0 px-0.5">
              <article
                data-testid={idx < reviews.length ? `review-card-${rev.id}` : undefined}
                className="ember-review-card rounded-[14px] p-4 min-h-[146px] flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      {rev.avatarSrc ? (
                        <ResilientImage
                          src={rev.avatarSrc}
                          alt={rev.author}
                          loading={idx < 3 ? 'eager' : 'lazy'}
                          className="w-9 h-9 rounded-full object-cover border border-[#E0A88C]/30 shrink-0"
                        />
                      ) : (
                        <span
                          aria-hidden="true"
                          className="w-9 h-9 rounded-full bg-[#241E1B] border border-[#E0A88C]/30 text-[#F2C18D] text-[12px] font-bold flex items-center justify-center shrink-0"
                        >
                          {getAuthorInitials(rev.author)}
                        </span>
                      )}
                      <div className="min-w-0">
                        <p className="text-[13px] font-semibold text-[#F6F2EC] leading-tight truncate">
                          {rev.author}
                        </p>
                        <p className="text-[11px] text-[#968C83] leading-tight truncate mt-0.5">
                          {rev.timeAgo}
                        </p>
                      </div>
                    </div>

                    <span className="flex items-center gap-0.5 shrink-0" aria-label="5 estrelas">
                      {Array.from({ length: rev.stars }).map((_, sIdx) => (
                        <Star key={sIdx} className="w-3.5 h-3.5 fill-[#EA6A20] text-[#EA6A20]" />
                      ))}
                    </span>
                  </div>

                  <p className="text-[12.5px] text-[#DED6CE] mt-3 leading-relaxed line-clamp-3">
                    “{rev.text}”
                  </p>
                </div>

                <p className="text-[11px] text-[#A99F96] truncate">{rev.badge}</p>
              </article>
            </div>
          ))}
        </div>
      </div>

      {reviews.length > 1 && (
        <div
          className="mt-2.5 flex items-center justify-center gap-1.5"
          role="tablist"
          aria-label="Selecionar avaliação do Google"
        >
          {reviews.map((rev, idx) => {
            const active = idx === activeDot;
            return (
              <button
                key={rev.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Ver avaliação de ${rev.author}`}
                onClick={() => handleSelectDot(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  active ? 'w-4 bg-[#EA6A20]' : 'w-1.5 bg-white/20 hover:bg-white/35'
                }`}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
