import Image from 'next/image';
import { SITE_CONTENT } from '@/data/siteContent';

interface EditorialMediaFrameProps {
  src?: string;
  alt: string;
  aspectClass?: string;
  slotCode: string;
  slotTitle: string;
  slotInstruction: string;
  priority?: boolean;
  objectPosition?: string;
}

/**
 * Moldura fotográfica arquitetônica:
 * - Quando `src` está preenchido com foto real em `public/images/`, renderiza via `next/image`.
 * - Enquanto `src` estiver vazio, exibe um quadro editorial limpo com proporção fixa (CLS = 0),
 *   sem jamais usar fotos genéricas de banco de imagens.
 */
export function EditorialMediaFrame({
  src,
  alt,
  aspectClass = 'aspect-[4/5]',
  slotCode,
  slotTitle,
  slotInstruction,
  priority = false,
  objectPosition = '50% 30%',
}: EditorialMediaFrameProps) {
  const hasRealPhoto = Boolean(src && src.trim().length > 0);

  return (
    <div className={`relative w-full h-full bg-graphite overflow-hidden ${aspectClass}`}>
      {hasRealPhoto ? (
        <Image
          src={src!}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 50vw"
          style={{ objectPosition }}
          className="object-cover"
        />
      ) : (
        <div className="w-full h-full relative flex flex-col justify-between p-6 sm:p-8 bg-gradient-to-br from-graphite via-obsidian to-[#121923]">
          {/* Grade arquitetônica ultrafina */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 border border-ivory/[0.07]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-4 left-4 w-3 h-3 border-t border-l border-champagne/40"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 right-4 w-3 h-3 border-b border-r border-champagne/40"
          />

          <div className="relative z-10 flex items-center justify-between text-[10px] uppercase tracking-widecode text-slatex">
            <span>{slotCode}</span>
            <span className="text-champagne/80">{SITE_CONTENT.doctor.crm}</span>
          </div>

          <div className="relative z-10 my-auto py-6 text-center max-w-xs mx-auto">
            <p className="font-serif italic text-2xl sm:text-3xl text-ivory/90 mb-2">
              {SITE_CONTENT.doctor.monogram}
            </p>
            <p className="text-[11px] uppercase tracking-editorial text-champagne font-medium mb-2">
              {slotTitle}
            </p>
            <p className="text-xs text-slatex/85 leading-relaxed">{slotInstruction}</p>
          </div>

          <div className="relative z-10 flex items-center justify-between text-[10px] uppercase tracking-editorial text-slatex/70">
            <span>{SITE_CONTENT.doctor.signature}</span>
            <span>Acervo Oficial</span>
          </div>
        </div>
      )}
    </div>
  );
}
