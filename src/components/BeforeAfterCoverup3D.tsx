import React, { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

interface BeforeAfterCoverup3DProps {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel: string;
  afterLabel: string;
  caption: string;
}

export function BeforeAfterCoverup3D({
  beforeSrc,
  afterSrc,
  beforeLabel,
  afterLabel,
  caption,
}: BeforeAfterCoverup3DProps) {
  const [splitPercent, setSplitPercent] = useState<number>(52);
  const frameRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef<boolean>(false);

  const updateSplitFromClientX = (clientX: number) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = ((clientX - rect.left) / rect.width) * 100;
    setSplitPercent(Math.max(8, Math.min(92, Math.round(ratio))));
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
    const el = frameRef.current;
    if (!el) return;

    if (draggingRef.current) {
      updateSplitFromClientX(e.clientX);
    }

    if (
      e.pointerType === 'mouse' &&
      !(
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      )
    ) {
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.transform = `perspective(950px) rotateX(${(-ny * 5).toFixed(2)}deg) rotateY(${(nx * 6).toFixed(2)}deg)`;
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
    if (frameRef.current) {
      frameRef.current.style.transform = '';
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSplitPercent((prev) => Math.max(8, prev - 6));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSplitPercent((prev) => Math.min(92, prev + 6));
    }
  };

  return (
    <figure className="space-y-2">
      <div
        ref={frameRef}
        role="slider"
        tabIndex={0}
        aria-label="Comparar antes e depois da cobertura"
        aria-valuemin={8}
        aria-valuemax={92}
        aria-valuenow={splitPercent}
        data-testid="coverup-before-after-slider"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerLeave}
        onKeyDown={handleKeyDown}
        className="relative w-full aspect-[4/5] max-h-[360px] rounded-[15px] overflow-hidden border border-[#E0A88C]/25 bg-[#0B0A0A] select-none touch-none cursor-ew-resize shadow-[0_14px_34px_rgba(0,0,0,0.58)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EA6A20]"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Full AFTER Layer */}
        <ResilientImage
          src={afterSrc}
          alt="Depois da cobertura — Guerreiro Espartano Caveira"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover object-[50%_38%] pointer-events-none"
        />

        {/* Clipped BEFORE Layer */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
        >
          <ResilientImage
            src={beforeSrc}
            alt="Antes da cobertura — Tatuagem antiga"
            loading="eager"
            className="w-full h-full object-cover object-[50%_46%]"
          />
        </div>

        {/* Copper Divider Line & Tactile Handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 w-[2px] bg-[#F2C18D] shadow-[0_0_12px_rgba(234,106,32,0.85)]"
          style={{ left: `${splitPercent}%`, transform: 'translateX(-50%)' }}
        >
          <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#161413]/95 border border-[#F2C18D]/80 text-[#F2C18D] flex items-center justify-center shadow-[0_4px_16px_rgba(0,0,0,0.7)]">
            <MoveHorizontal className="w-4 h-4" />
          </span>
        </div>

        {/* Crisp Minimal Labels */}
        <span className="pointer-events-none absolute top-2.5 left-2.5 rounded-full bg-black/72 border border-white/15 px-2.5 py-0.5 text-[10.5px] font-semibold text-[#F6F2EC]">
          {beforeLabel}
        </span>
        <span className="pointer-events-none absolute top-2.5 right-2.5 rounded-full bg-[#EA6A20]/90 border border-[#F2C18D]/40 px-2.5 py-0.5 text-[10.5px] font-semibold text-white">
          {afterLabel}
        </span>
      </div>

      <figcaption className="text-[11.5px] text-[#968C83] leading-snug text-center">
        {caption}
      </figcaption>
    </figure>
  );
}
