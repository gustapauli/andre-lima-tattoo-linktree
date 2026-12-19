import React, { useRef } from 'react';

interface TiltKeycap3DProps {
  href: string;
  testId: string;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  subtitleTabular?: boolean;
}

export function TiltKeycap3D({
  href,
  testId,
  icon,
  title,
  subtitle,
  subtitleTabular = false,
}: TiltKeycap3DProps) {
  const cardRef = useRef<HTMLAnchorElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const nx = x / rect.width - 0.5;
    const ny = y / rect.height - 0.5;

    const rx = (-ny * 9).toFixed(2);
    const ry = (nx * 10).toFixed(2);

    el.style.transform = `perspective(680px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(2px)`;
    el.style.setProperty('--glint-x', `${x.toFixed(1)}px`);
    el.style.setProperty('--glint-y', `${y.toFixed(1)}px`);
    el.style.setProperty('--glint-o', '1');
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = '';
    el.style.setProperty('--glint-o', '0');
  };

  const handlePointerDown = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = 'perspective(680px) scale(0.972)';
  };

  const handlePointerUp = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = '';
  };

  return (
    <a
      ref={cardRef}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-testid={testId}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerLeave}
      className="forge-keycap rounded-[13px] px-2.5 py-2.5 flex items-center gap-2 will-change-transform"
    >
      <span className="forge-well relative z-10">{icon}</span>
      <div className="min-w-0 text-left relative z-10">
        <p className="text-[13px] font-semibold text-[#F6F2EC] leading-tight truncate">
          {title}
        </p>
        <p
          className={`text-[10px] tracking-[-0.01em] text-[#A99F96] leading-tight mt-0.5 truncate ${
            subtitleTabular ? 'tabular-nums-metric' : ''
          }`}
        >
          {subtitle}
        </p>
      </div>
    </a>
  );
}
