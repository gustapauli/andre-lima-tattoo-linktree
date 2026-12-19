import { useEffect, useRef, useState } from 'react';
import { motion, PanInfo, useDragControls } from 'motion/react';
import { Check, X } from 'lucide-react';
import {
  QUOTE_BODY_REGIONS,
  QUOTE_SERVICE_OPTIONS,
  QUOTE_SIZE_RANGES,
  QUOTE_TATTOO_STYLES,
  QuoteServiceType,
  WHATSAPP_CHANNELS,
  buildCustomQuotePrompt,
  buildCustomQuoteWhatsAppUrl,
  buildWhatsAppUrl,
} from '../utils/brandLogic';
import { WhatsAppGlyph } from './BrandGlyphs';

interface QuoteBuilderSheetProps {
  initialService?: QuoteServiceType;
  initialStyleLabel?: string;
  onClose: () => void;
}

export function QuoteBuilderSheet({
  initialService = 'tattoo',
  initialStyleLabel = QUOTE_TATTOO_STYLES[0],
  onClose,
}: QuoteBuilderSheetProps) {
  const [service, setService] = useState<QuoteServiceType>(initialService);
  const [styleLabel, setStyleLabel] = useState<string>(initialStyleLabel);
  const [bodyRegion, setBodyRegion] = useState<string>(QUOTE_BODY_REGIONS[0]);
  const [sizeLabel, setSizeLabel] = useState<string>(
    initialService === 'fechamento' ? QUOTE_SIZE_RANGES[3] : QUOTE_SIZE_RANGES[1]
  );
  const [hasReferencePhoto, setHasReferencePhoto] = useState<boolean>(true);
  const [customNotes, setCustomNotes] = useState<string>('');
  const dragControls = useDragControls();
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const primaryChannel = WHATSAPP_CHANNELS[0];
  const activeOption =
    QUOTE_SERVICE_OPTIONS.find((item) => item.id === service) ?? QUOTE_SERVICE_OPTIONS[0];

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseRef.current();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
    };
  }, []);

  const handleSelectService = (nextService: QuoteServiceType) => {
    setService(nextService);
    if (nextService === 'fechamento') {
      setSizeLabel(QUOTE_SIZE_RANGES[3]);
    }
  };

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.y > 90 || info.velocity.y > 180) {
      onCloseRef.current();
    }
  };

  const previewText = buildCustomQuotePrompt({
    service,
    styleLabel,
    bodyRegion,
    sizeLabel,
    hasReferencePhoto,
    customNotes,
  });

  const waUrl = buildCustomQuoteWhatsAppUrl({
    service,
    styleLabel,
    bodyRegion,
    sizeLabel,
    hasReferencePhoto,
    customNotes,
  });

  return (
    <motion.div
      data-testid="quote-builder-modal"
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
        aria-labelledby="quote-builder-title"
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
        className="w-full max-w-[460px] atelier-sheet rounded-t-[22px] sm:rounded-[20px] overflow-hidden max-h-[90vh] flex flex-col text-[#F6F2EC]"
      >
        <div
          onPointerDown={(e) => dragControls.start(e)}
          className="pt-3 pb-2 flex justify-center sm:hidden cursor-grab active:cursor-grabbing touch-none"
        >
          <div className="w-9 h-1 rounded-full bg-white/20" />
        </div>

        {/* Header */}
        <div className="px-4 py-3 border-b border-white/[0.08] flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h2 id="quote-builder-title" className="text-[16px] font-bold text-[#F6F2EC] truncate">
              Pedido de Orçamento no WhatsApp
            </h2>
            <p className="text-[12px] text-[#968C83] truncate tabular-nums-metric">
              {primaryChannel.displayPhone} · Orçamento personalizado
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar montador de orçamento"
            className="w-8 h-8 rounded-full bg-white/[0.06] text-[#C6BDB5] hover:text-white flex items-center justify-center shrink-0 tactile-press"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-5 overflow-y-auto scrollbar-none space-y-5">
          {/* 1. Tipo de Projeto */}
          <div>
            <p className="text-[12.5px] font-semibold text-[#F6F2EC] mb-2">Tipo de projeto</p>
            <div className="divide-y divide-white/[0.07] border border-white/[0.08] rounded-[12px] bg-[#121010] overflow-hidden">
              {QUOTE_SERVICE_OPTIONS.map((opt) => {
                const active = opt.id === service;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    data-testid={`quote-service-${opt.id}`}
                    onClick={() => handleSelectService(opt.id)}
                    className={`w-full px-3.5 py-2.5 text-left flex items-center justify-between gap-2 transition-colors ${
                      active ? 'bg-white/[0.07]' : 'hover:bg-white/[0.03]'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold text-[#F6F2EC] truncate">{opt.label}</p>
                      <p className="text-[11.5px] text-[#968C83] truncate">{opt.artistLabel}</p>
                    </div>
                    <span
                      className={`w-4.5 h-4.5 rounded-full border flex items-center justify-center shrink-0 ${
                        active
                          ? 'bg-[#EA6A20] border-[#EA6A20] text-white'
                          : 'border-white/25 text-transparent'
                      }`}
                    >
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="text-[11.5px] text-[#968C83] mt-2 leading-relaxed">
              {activeOption.helperText}
            </p>
          </div>

          {/* 2. Estilo */}
          <div>
            <p className="text-[12.5px] font-semibold text-[#F6F2EC] mb-2">Estilo</p>
            <div className="flex flex-wrap gap-1.5">
              {QUOTE_TATTOO_STYLES.map((item) => {
                const selected = item === styleLabel;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setStyleLabel(item)}
                    className={`px-3 py-1.5 rounded-[9px] text-[12px] font-medium border transition-colors tactile-press ${
                      selected
                        ? 'bg-[#F6F2EC] text-[#111010] border-[#F6F2EC]'
                        : 'bg-[#1D1A19] text-[#C6BDB5] border-white/10'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Região do corpo */}
          <div>
            <p className="text-[12.5px] font-semibold text-[#F6F2EC] mb-2">Região do corpo</p>
            <div className="flex flex-wrap gap-1.5">
              {QUOTE_BODY_REGIONS.map((region) => {
                const selected = region === bodyRegion;
                return (
                  <button
                    key={region}
                    type="button"
                    onClick={() => setBodyRegion(region)}
                    className={`px-3 py-1.5 rounded-[9px] text-[12px] font-medium border transition-colors tactile-press ${
                      selected
                        ? 'bg-[#F6F2EC] text-[#111010] border-[#F6F2EC]'
                        : 'bg-[#1D1A19] text-[#C6BDB5] border-white/10'
                    }`}
                  >
                    {region}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Tamanho aproximado */}
          <div>
            <p className="text-[12.5px] font-semibold text-[#F6F2EC] mb-2">Tamanho aproximado</p>
            <div className="grid grid-cols-2 gap-1.5">
              {QUOTE_SIZE_RANGES.map((size) => {
                const selected = size === sizeLabel;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSizeLabel(size)}
                    className={`px-3 py-2 rounded-[9px] text-[12px] font-medium text-left border transition-colors tactile-press ${
                      selected
                        ? 'bg-[#F6F2EC] text-[#111010] border-[#F6F2EC]'
                        : 'bg-[#1D1A19] text-[#C6BDB5] border-white/10'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Reference Photo Checkbox */}
          <button
            type="button"
            onClick={() => setHasReferencePhoto((prev) => !prev)}
            className="w-full py-1 text-left flex items-start gap-2.5"
          >
            <span
              className={`w-4.5 h-4.5 rounded-[5px] mt-0.5 flex items-center justify-center border shrink-0 ${
                hasReferencePhoto
                  ? 'bg-[#EA6A20] border-[#EA6A20] text-white'
                  : 'bg-transparent border-white/30 text-transparent'
              }`}
            >
              <Check className="w-3 h-3 stroke-[3]" />
            </span>
            <span className="text-[12px] text-[#C6BDB5] leading-snug">
              {service === 'cobertura'
                ? 'Vou anexar uma foto com boa luz natural da tatuagem atual ao abrir o chat.'
                : 'Vou anexar minha imagem de referência logo ao abrir o WhatsApp.'}
            </span>
          </button>

          {/* Extra Notes */}
          <div>
            <label
              htmlFor="quote-custom-notes"
              className="block text-[12.5px] font-semibold text-[#F6F2EC] mb-1.5"
            >
              Observação (opcional)
            </label>
            <input
              id="quote-custom-notes"
              type="text"
              maxLength={120}
              value={customNotes}
              onChange={(e) => setCustomNotes(e.target.value)}
              placeholder="Ex: Quero preto e cinza sombreado, preferência no sábado..."
              className="w-full rounded-[10px] bg-[#0B0A0A] border border-white/12 px-3 py-2.5 text-[16px] sm:text-[13px] text-[#F6F2EC] placeholder:text-[#746B64] focus:outline-none focus:border-[#EA6A20]"
            />
          </div>

          <p className="text-[11.5px] text-[#968C83] border-l-2 border-[#EA6A20]/50 pl-3 leading-relaxed whitespace-pre-line">
            {previewText}
          </p>
        </div>

        {/* Sticky Footer */}
        <div className="p-3.5 border-t border-white/[0.08] bg-[#121010] space-y-2">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="quote-builder-submit"
            className="w-full rounded-[12px] py-3 px-4 font-semibold text-[13.5px] text-white bg-[#128C7E] hover:bg-[#0F776B] flex items-center justify-center gap-2 tactile-press"
          >
            <WhatsAppGlyph className="w-4 h-4 shrink-0" />
            <span>Enviar orçamento no WhatsApp</span>
          </a>

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center text-[12px] text-[#968C83] hover:text-[#F6F2EC] py-0.5"
          >
            Ou abrir conversa livre diretamente
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}
