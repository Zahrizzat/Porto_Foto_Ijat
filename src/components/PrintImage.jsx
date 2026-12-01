import { useState, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import PortfolioImage from './PortfolioImage';

/**
 * Bingkai cetak analog terinspirasi dari Odette Ferro:
 * - Tahan 1 detik pada foto untuk efek cuci film (hold to develop)
 * - Klik foto untuk membuka tampilan Lightbox besar
 * - Catatan tulisan tangan (Caveat) di bawah setiap frame 4:5
 */
export default function PrintImage({
  src,
  alt,
  note,
  tag = 'Analog.Ijat',
  tone = 'butter',
  className = '',
  onOpenLightbox,
}) {
  const [holding, setHolding] = useState(false);
  const [blank, setBlank] = useState(false);
  const [developing, setDeveloping] = useState(false);

  const timerRef = useRef(null);
  const didDevelopRef = useRef(false);

  const cancelHold = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setHolding(false);
  }, []);

  const startHold = useCallback(() => {
    cancelHold();
    didDevelopRef.current = false;
    setHolding(true);

    timerRef.current = setTimeout(() => {
      didDevelopRef.current = true;
      setHolding(false);
      setBlank(true);
      setDeveloping(false);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setBlank(false);
          setDeveloping(true);
        });
      });

      setTimeout(() => setDeveloping(false), 1900);
    }, 950);
  }, [cancelHold]);

  const handleClick = () => {
    if (didDevelopRef.current) {
      didDevelopRef.current = false;
      return;
    }
    onOpenLightbox?.({ src, alt, note, tag, tone });
  };

  return (
    <motion.figure
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className={`group select-none ${className}`}
    >
      <div
        role="button"
        tabIndex={0}
        onClick={handleClick}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleClick();
          }
        }}
        onPointerDown={startHold}
        onPointerUp={cancelHold}
        onPointerLeave={cancelHold}
        onPointerCancel={cancelHold}
        onContextMenu={(e) => e.preventDefault()}
        aria-label={`${alt} — klik untuk perbesar atau tahan untuk efek cuci film`}
        className={`print-frame cursor-pointer rounded-xl border border-espresso/10 bg-paper p-2 shadow-editorial transition-shadow duration-300 group-hover:shadow-polaroid ${
          blank ? 'is-blank' : ''
        } ${developing ? 'is-developing' : ''}`}
      >
        <div
          className="relative overflow-hidden rounded-lg bg-sand"
          style={{ aspectRatio: '4 / 5' }}
        >
          <div className={`hold-progress ${holding ? 'is-running' : ''}`} />

          <PortfolioImage
            src={src}
            alt={alt}
            label={tag}
            meta={note}
            tone={tone}
            compact
            className="h-full w-full"
            imgClassName="group-hover:scale-[1.04]"
          />

          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-espresso/80 via-espresso/30 to-transparent p-3.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <span className="font-sans text-xs font-bold text-butter">{tag}</span>
            <span className="inline-flex items-center gap-1.5 font-sans text-xs font-bold text-paper">
              {developing ? (
                'cuci film…'
              ) : (
                <>
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Perbesar</span>
                </>
              )}
            </span>
          </div>

          <div className="pointer-events-none absolute inset-0 rounded-lg border-2 border-terracotta/85 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </div>

        <figcaption className="mt-2.5 flex items-baseline justify-between gap-2 px-1 pb-1">
          <span className="font-hand text-xl font-semibold leading-none text-espresso/90 transition-colors group-hover:text-terracotta">
            {note}
          </span>
          <span className="shrink-0 font-mono text-[10px] font-bold uppercase tracking-wider text-muted">
            {developing ? 'cuci…' : '35mm'}
          </span>
        </figcaption>
      </div>
    </motion.figure>
  );
}
