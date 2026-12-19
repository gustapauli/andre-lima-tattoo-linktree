import { useEffect, useRef } from 'react';
import { motion, PanInfo, useDragControls } from 'motion/react';
import { Play, X } from 'lucide-react';
import {
  REELS_SHOWCASE,
  ReelVideoItem,
  STUDIO_MODALS,
  StudioModalId,
  buildWhatsAppUrl,
} from '../utils/brandLogic';
import { ResilientImage } from './ResilientImage';
import { WhatsAppGlyph } from './BrandGlyphs';
import { BeforeAfterCoverup3D } from './BeforeAfterCoverup3D';

interface StudioGuidesSheetProps {
  activeModalId: StudioModalId;
  onSelectModalId: (id: StudioModalId) => void;
  onClose: () => void;
  onWatchReel: (reel: ReelVideoItem) => void;
}

export function StudioGuidesSheet({
  activeModalId,
  onSelectModalId,
  onClose,
  onWatchReel,
}: StudioGuidesSheetProps) {
  const dragControls = useDragControls();
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const modalData =
    STUDIO_MODALS.find((m) => m.id === activeModalId) ?? STUDIO_MODALS[0];

  const linkedReel = modalData.linkedReelShortcode
    ? REELS_SHOWCASE.find((r) => r.shortcode === modalData.linkedReelShortcode) ?? null
    : null;

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseRef.current();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
    };
  }, []);

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.y > 90 || info.velocity.y > 180) {
      onCloseRef.current();
    }
  };

  return (
    <motion.div
      data-testid={`studio-modal-${modalData.id}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center atelier-scrim p-0 sm:p-4"
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="studio-guide-title"
        initial={{ y: '100%', opacity: 0.92 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: '100%', opacity: 0.92 }}
        transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
        drag="y"
        dragControls={dragControls}
        dragListener={false}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.45 }}
        onDragEnd={handleDragEnd}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[460px] atelier-sheet rounded-t-[22px] sm:rounded-[20px] overflow-hidden max-h-[90vh] flex flex-col"
      >
        <div
          onPointerDown={(e) => dragControls.start(e)}
          className="pt-2.5 pb-1.5 flex justify-center sm:hidden cursor-grab active:cursor-grabbing touch-none"
        >
          <div className="w-9 h-1 rounded-full bg-white/20" />
        </div>

        {/* Header + Tab Switcher */}
        <div className="px-4 pt-2 border-b border-white/[0.08]">
          <div className="flex items-center justify-between gap-2 pb-2.5">
            <span className="text-[12px] font-medium text-[#E0A88C]">
              {modalData.badgeText}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar guia do estúdio"
              className="w-8 h-8 rounded-full bg-white/[0.06] text-[#C6BDB5] hover:text-white flex items-center justify-center tactile-press"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-4 overflow-x-auto scrollbar-none">
            {STUDIO_MODALS.map((tab) => {
              const active = tab.id === modalData.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectModalId(tab.id)}
                  className={`pb-2.5 text-[12.5px] font-medium whitespace-nowrap border-b-2 transition-colors duration-150 ${
                    active
                      ? 'border-[#EA6A20] text-[#F6F2EC]'
                      : 'border-transparent text-[#968C83] hover:text-[#C6BDB5]'
                  }`}
                >
                  {tab.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-5 overflow-y-auto scrollbar-none space-y-5">
          <div>
            <h2 id="studio-guide-title" className="text-[18px] font-bold text-[#F6F2EC] leading-snug">
              {modalData.title}
            </h2>
            <p className="text-[13px] text-[#C6BDB5] mt-1.5 leading-relaxed">
              {modalData.subtitle}
            </p>
          </div>

          {/* Interactive 3D Before/After Cover-up Showcase */}
          {modalData.beforeAfterPair && (
            <BeforeAfterCoverup3D
              beforeSrc={modalData.beforeAfterPair.beforeSrc}
              afterSrc={modalData.beforeAfterPair.afterSrc}
              beforeLabel={modalData.beforeAfterPair.beforeLabel}
              afterLabel={modalData.beforeAfterPair.afterLabel}
              caption={modalData.beforeAfterPair.caption}
            />
          )}

          {/* Gallery Photos */}
          {modalData.galleryImages.length > 0 && (
            <div
              className={`grid gap-2.5 ${
                modalData.galleryImages.length > 1 ? 'grid-cols-2' : 'grid-cols-1'
              }`}
            >
              {modalData.galleryImages.map((img) => (
                <figure key={img.src} className="space-y-1.5">
                  <div className="aspect-[4/5] rounded-[12px] overflow-hidden border border-white/[0.08] bg-[#0B0A0A]">
                    <ResilientImage
                      src={img.src}
                      alt={img.label}
                      style={{ objectPosition: img.objectPosition ?? '50% 38%' }}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="text-[11.5px] text-[#968C83] leading-tight">
                    {img.label}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}

          {/* Linked Video Proof */}
          {linkedReel && (
            <button
              type="button"
              data-testid="guide-watch-reel"
              onClick={() => {
                onClose();
                onWatchReel(linkedReel);
              }}
              className="w-full rounded-[12px] p-2.5 bg-[#1F1C1A] border border-white/10 flex items-center gap-3 text-left tactile-press hover:border-[#E0A88C]/35"
            >
              <div className="w-11 h-11 rounded-[9px] overflow-hidden relative shrink-0">
                <ResilientImage
                  src={linkedReel.thumbnailSrc}
                  alt={linkedReel.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute inset-0 bg-black/45 flex items-center justify-center">
                  <Play className="w-4 h-4 fill-white text-white ml-0.5" />
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-medium text-[#E0A88C]">Assistir bastidores em vídeo</p>
                <p className="text-[13px] font-semibold text-[#F6F2EC] truncate">
                  {linkedReel.title}
                </p>
              </div>
            </button>
          )}

          {/* Numbered Steps */}
          {modalData.steps && modalData.steps.length > 0 && (
            <div className="space-y-3 pt-1">
              {modalData.stepsTitle && (
                <p className="text-[13px] font-semibold text-[#F6F2EC]">
                  {modalData.stepsTitle}
                </p>
              )}
              <div className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
                {modalData.steps.map((st) => (
                  <div key={st.step} className="py-2.5 flex items-baseline gap-3">
                    <span className="text-[12px] font-semibold text-[#EA6A20] tabular-nums-metric shrink-0">
                      {st.step}
                    </span>
                    <div>
                      <p className="text-[13px] font-semibold text-[#F6F2EC] leading-snug">
                        {st.title}
                      </p>
                      <p className="text-[12px] text-[#C6BDB5] mt-0.5 leading-relaxed">
                        {st.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Feature List */}
          <div className="divide-y divide-white/[0.07]">
            {modalData.cards.map((card) => (
              <div key={card.title} className="py-3 first:pt-0 last:pb-0">
                <h3 className="text-[13.5px] font-semibold text-[#F6F2EC] leading-snug">
                  {card.title}
                </h3>
                <p className="text-[12.5px] text-[#C6BDB5] mt-1 leading-relaxed">
                  {card.detail}
                </p>
              </div>
            ))}
          </div>

          {modalData.importantNote && (
            <p className="text-[12px] text-[#C6BDB5] leading-relaxed border-l-2 border-[#EA6A20] pl-3">
              {modalData.importantNote}
            </p>
          )}
        </div>

        {/* Sticky Bottom CTA */}
        <div className="p-3.5 border-t border-white/[0.08] bg-[#121010]">
          <a
            href={buildWhatsAppUrl(modalData.whatsappPrompt)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full rounded-[12px] py-3 px-4 font-semibold text-[13.5px] text-white bg-[#128C7E] hover:bg-[#0F776B] flex items-center justify-center gap-2 tactile-press"
          >
            <WhatsAppGlyph className="w-4 h-4 shrink-0" />
            <span>{modalData.whatsappCtaLabel}</span>
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}
