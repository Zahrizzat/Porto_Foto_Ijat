import { useState, useEffect } from 'react';
import { Camera } from 'lucide-react';

const TONE_STYLES = {
  butter: {
    bg: 'from-butter-soft via-cream to-butter/60',
    badge: 'bg-butter text-espresso',
  },
  peach: {
    bg: 'from-peach-soft via-cream to-peach/35',
    badge: 'bg-peach-soft text-espresso',
  },
  sage: {
    bg: 'from-sage-soft via-cream to-sage/35',
    badge: 'bg-sage-soft text-espresso',
  },
  terracotta: {
    bg: 'from-[#FCE2DA] via-cream to-terracotta/25',
    badge: 'bg-terracotta/20 text-espresso',
  },
};

/**
 * Komponen gambar aman dengan fallback bergaya kartu film analog terang.
 * Tetap estetik & tanpa ikon gambar rusak bila file gambar belum ditambahkan.
 */
export default function PortfolioImage({
  src,
  alt,
  label,
  meta,
  tone = 'butter',
  className = '',
  imgClassName = '',
  compact = false,
  priority = false,
}) {
  const [hasError, setHasError] = useState(!src);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setHasError(!src);
    setIsLoaded(false);
  }, [src]);

  const style = TONE_STYLES[tone] || TONE_STYLES.butter;

  return (
    <div
      className={`relative overflow-hidden bg-cream-warm ${className}`}
      role={hasError ? 'img' : undefined}
      aria-label={hasError ? alt : undefined}
    >
      {!hasError && src && (
        <>
          {!isLoaded && (
            <div
              aria-hidden="true"
              className={`absolute inset-0 animate-pulse bg-gradient-to-br ${style.bg}`}
            />
          )}
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onLoad={() => setIsLoaded(true)}
            onError={() => setHasError(true)}
            className={`h-full w-full object-cover transition-all duration-700 ease-out ${isLoaded ? 'opacity-100' : 'opacity-0'
              } ${imgClassName}`}
          />
        </>
      )}

      {hasError && (
        <div
          className={`relative flex h-full w-full flex-col justify-between bg-gradient-to-br ${style.bg} p-4 text-espresso`}
        >
          {/* Soft viewfinder corners */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-3 h-3 w-3 border-l-2 border-t-2 border-espresso/35"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3 top-3 h-3 w-3 border-r-2 border-t-2 border-espresso/35"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b-2 border-l-2 border-espresso/35"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b-2 border-r-2 border-espresso/35"
          />

          <div className="relative z-10 flex items-center justify-between gap-2 text-[10px] font-mono font-semibold uppercase tracking-wider text-cocoa">
            <span className="truncate">{meta || 'ANALOG.IJAT'}</span>
            <span className={`rounded-full border border-espresso/20 px-2 py-0.5 ${style.badge}`}>
              35MM
            </span>
          </div>

          <div className="relative z-10 my-auto flex flex-col items-center justify-center py-3 text-center">
            <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-full border-2 border-espresso bg-paper text-terracotta shadow-scrapbook-solid">
              <Camera className="h-5 w-5" aria-hidden="true" />
            </div>
            {label && (
              <p className="font-display text-sm font-bold leading-snug text-espresso sm:text-base">
                {label}
              </p>
            )}
            {!compact && (
              <p className="mt-1 max-w-[190px] text-xs leading-relaxed text-cocoa">
                Slot foto portofolio — siap diisi atau dilihat lewat dokumen PDF
              </p>
            )}
          </div>

          <div className="relative z-10 flex items-center justify-between border-t border-espresso/15 pt-2 text-[10px] font-mono text-cocoa">
            <span>FRAME READY</span>
            <span>ISO 400</span>
          </div>
        </div>
      )}
    </div>
  );
}
