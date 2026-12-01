import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import PrintImage from './PrintImage';
import PortfolioImage from './PortfolioImage';

const INTRO_TONES = {
  butter: 'bg-butter-soft border-espresso/15',
  peach: 'bg-peach-soft border-espresso/15',
  sage: 'bg-sage-soft border-espresso/15',
  terracotta: 'bg-[#FBE4DC] border-espresso/15',
};

function SeriesTrackBlock({ series, seriesIdx, onOpenPhoto }) {
  const blockRef = useRef(null);
  const scrollRowRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: blockRef,
    offset: ['start end', 'end start'],
  });

  const isOdd = seriesIdx % 2 === 1;
  const xShift = useTransform(
    scrollYProgress,
    [0, 1],
    isOdd ? [-44, 34] : [34, -52]
  );

  const nudgeScroll = (dir) => {
    scrollRowRef.current?.scrollBy({
      left: dir * 360,
      behavior: 'smooth',
    });
  };

  const toneClass = INTRO_TONES[series.tone] || INTRO_TONES.butter;

  return (
    <div id={`seri-${series.index}`} ref={blockRef} className="series-block scroll-mt-24">
      {/* Editorial Series Header Row */}
      <div className="mx-auto mb-5 flex max-w-7xl flex-wrap items-baseline justify-between gap-4 px-5 md:px-10">
        <div className="flex items-baseline gap-4">
          <span className="font-mono text-xs font-bold tracking-[0.2em] text-terracotta">
            {series.index}
          </span>
          <div>
            <h3 className="font-display text-2xl font-bold italic leading-snug text-espresso sm:text-3xl md:text-4xl">
              {series.title}
            </h3>
            <p className="mt-0.5 font-sans text-sm font-medium text-cocoa">
              {series.subtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden rounded-full bg-sand px-3 py-1 font-sans text-xs font-bold text-cocoa md:inline-block">
            {series.badge}
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => nudgeScroll(-1)}
              aria-label={`Geser kiri ${series.title}`}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-espresso/20 bg-paper text-espresso transition hover:border-terracotta hover:bg-butter"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => nudgeScroll(1)}
              aria-label={`Geser kanan ${series.title}`}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-espresso/20 bg-paper text-espresso transition hover:border-terracotta hover:bg-butter"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Hairline Divider */}
      <div className="mb-7 h-px w-full bg-line" />

      {/* Scroll-Driven + Swipeable Horizontal Print Track */}
      <div ref={scrollRowRef} className="no-scrollbar overflow-x-auto px-5 pb-4 md:px-10">
        <motion.div style={{ x: xShift }} className="flex w-max items-stretch gap-5 md:gap-8">
          {/* Series Lead Story Card */}
          <div
            className={`flex w-[72vw] max-w-[290px] shrink-0 flex-col justify-between rounded-xl border p-6 shadow-soft md:w-[23vw] md:max-w-[300px] md:p-7 ${toneClass}`}
          >
            <div>
              <span className="font-sans text-xs font-bold uppercase tracking-wider text-cocoa">
                {series.badge}
              </span>
              <p className="mt-5 font-display text-2xl font-bold italic leading-snug text-espresso">
                {series.title}
              </p>
              <p className="mt-3 font-sans text-sm font-medium leading-relaxed text-cocoa">
                {series.summary}
              </p>
            </div>

            <div className="mt-8 border-t border-espresso/15 pt-4">
              <p className="font-sans text-xs font-semibold text-cocoa">
                Klik foto buat perbesar · Tahan 1 detik buat efek cuci film
              </p>
            </div>
          </div>

          {series.prints.map((print) => (
            <PrintImage
              key={print.src}
              src={print.src}
              alt={print.alt}
              note={print.note}
              tag={print.tag}
              tone={series.tone}
              onOpenLightbox={onOpenPhoto}
              className="w-[70vw] max-w-[300px] shrink-0 sm:w-[44vw] md:w-[27vw] md:max-w-[350px]"
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
}

export default function SeriesSection({ onShutterSnap }) {
  const [lightboxPhoto, setLightboxPhoto] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxPhoto(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleOpenPhoto = (photo) => {
    onShutterSnap?.();
    setLightboxPhoto(photo);
  };

  return (
    <section id="karya" className="relative overflow-hidden py-20 md:py-28">
      {/* Section Heading */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55 }}
        className="mx-auto max-w-7xl px-5 md:px-10"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full bg-butter px-3.5 py-1 font-sans text-xs font-bold text-espresso">
          <Sparkles className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
          <span>Seri Karya Pilihan</span>
        </span>

        <h2 className="mt-4 max-w-2xl font-display text-3xl font-bold italic leading-[1.15] text-espresso sm:text-5xl">
          Tiga seri wisuda, dan jepretan seru di luar kampus
        </h2>
        <p className="mt-3 max-w-xl font-sans text-sm font-medium leading-relaxed text-cocoa sm:text-base">
          Geser ke samping atau scroll ke bawah buat lihat deretan fotonya. Klik foto buat
          perbesar, atau tahan 1 detik buat coba efek cuci film.
        </p>
      </motion.div>

      {/* 4 Horizontal Scroll Tracks */}
      <div className="mt-14 space-y-20 md:mt-20 md:space-y-28">
        {PORTFOLIO_DATA.series.map((series, idx) => (
          <SeriesTrackBlock
            key={series.index}
            series={series}
            seriesIdx={idx}
            onOpenPhoto={handleOpenPhoto}
          />
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxPhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/70 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={lightboxPhoto.alt}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.93, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-2xl bg-paper p-3.5 pb-5 shadow-polaroid sm:p-5"
            >
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                aria-label="Tutup tampilan foto"
                className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-butter text-espresso shadow-sm transition hover:bg-terracotta hover:text-paper"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="overflow-hidden rounded-xl bg-sand">
                <PortfolioImage
                  src={lightboxPhoto.src}
                  alt={lightboxPhoto.alt}
                  label={lightboxPhoto.tag}
                  meta={lightboxPhoto.note}
                  tone={lightboxPhoto.tone}
                  className="max-h-[70vh] w-full"
                  imgClassName="object-contain bg-sand"
                />
              </div>

              <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 px-1">
                <p className="font-hand text-2xl font-semibold text-espresso">
                  {lightboxPhoto.note}
                </p>
                <span className="rounded-full bg-butter-soft px-3 py-1 font-sans text-xs font-bold text-espresso">
                  {lightboxPhoto.tag}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
