import { useRef, useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  FileText,
  Eye,
  EyeOff,
  Download,
  ExternalLink,
  Sparkles,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import PortfolioImage from './PortfolioImage';
import {
  RetroCameraSvg,
  FilmStripSvg,
  GraduationCapSvg,
  SparkleDoodle,
  StarburstDoodle,
} from './Decorations';

const TRACK_BADGE_TONES = {
  butter: 'bg-butter text-espresso',
  peach: 'bg-peach-soft text-espresso',
  sage: 'bg-sage-soft text-espresso',
};

function ContinuousGalleryTrack({ track, onOpenPhoto }) {
  const scrollerRef = useRef(null);
  const posRef = useRef(0);
  const draggingRef = useRef(false);
  const touchingRef = useRef(false);
  const pauseUntilRef = useRef(0);
  const startXRef = useRef(0);
  const startScrollRef = useRef(0);
  const dragDistanceRef = useRef(0);

  const [isDragging, setIsDragging] = useState(false);

  // Looping 60fps auto-scroll dengan wrap-around mulus + tetap bisa di-drag/swipe manual
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const initPos = () => {
      const half = el.scrollWidth / 2;
      if (track.direction === 'right' && half > 0 && el.scrollLeft < 2) {
        el.scrollLeft = half;
        posRef.current = half;
      } else {
        posRef.current = el.scrollLeft;
      }
    };

    initPos();
    const initTimer = setTimeout(initPos, 250);

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const half = el.scrollWidth / 2;

      if (half > 0) {
        if (!prefersReduced && !draggingRef.current && !touchingRef.current && now >= pauseUntilRef.current) {
          const delta = track.speed * dt;
          if (track.direction === 'left') {
            posRef.current += delta;
            if (posRef.current >= half) posRef.current -= half;
          } else {
            posRef.current -= delta;
            if (posRef.current <= 0) posRef.current += half;
          }
          el.scrollLeft = posRef.current;
        } else {
          // Sinkronkan posisi saat user menggeser manual agar tidak loncat/macet
          let current = el.scrollLeft;
          if (current >= half) {
            current -= half;
            el.scrollLeft = current;
          } else if (current <= 0 && track.direction === 'right') {
            current += half;
            el.scrollLeft = current;
          }
          posRef.current = current;
        }
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => {
      clearTimeout(initTimer);
      cancelAnimationFrame(rafId);
    };
  }, [track.direction, track.speed]);

  const handlePointerDown = (e) => {
    if (e.pointerType === 'touch') return; // biar swipe native HP tetap super mulus
    const el = scrollerRef.current;
    if (!el) return;
    draggingRef.current = true;
    setIsDragging(true);
    dragDistanceRef.current = 0;
    startXRef.current = e.clientX;
    startScrollRef.current = el.scrollLeft;
    el.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!draggingRef.current || e.pointerType === 'touch') return;
    const el = scrollerRef.current;
    if (!el) return;
    const dx = e.clientX - startXRef.current;
    dragDistanceRef.current = Math.max(dragDistanceRef.current, Math.abs(dx));
    const half = el.scrollWidth / 2;
    let next = startScrollRef.current - dx;
    if (half > 0) {
      if (next >= half) {
        next -= half;
        startScrollRef.current -= half;
      } else if (next < 0) {
        next += half;
        startScrollRef.current += half;
      }
    }
    el.scrollLeft = next;
    posRef.current = next;
  };

  const endPointerDrag = (e) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setIsDragging(false);
    pauseUntilRef.current = performance.now() + 450;
    scrollerRef.current?.releasePointerCapture?.(e.pointerId);
  };

  const handleTouchStart = () => {
    touchingRef.current = true;
  };

  const handleTouchEnd = () => {
    touchingRef.current = false;
    pauseUntilRef.current = performance.now() + 650;
  };

  const handleWheel = (e) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      pauseUntilRef.current = performance.now() + 600;
    }
  };

  const nudge = useCallback((dir) => {
    const el = scrollerRef.current;
    if (!el) return;
    pauseUntilRef.current = performance.now() + 900;
    el.scrollBy({ left: dir * 320, behavior: 'smooth' });
  }, []);

  const handleCardClick = (photo) => {
    if (dragDistanceRef.current >= 7) return;
    onOpenPhoto?.({ ...photo, tone: track.tone, trackTitle: track.title });
  };

  // Gandakan array foto untuk looping mulus tak terbatas
  const loopedPhotos = [...track.photos, ...track.photos];

  return (
    <div id={`galeri-${track.id}`} className="scroll-mt-24">
      {/* Header per Jalur Galeri */}
      <div className="mx-auto mb-5 flex max-w-6xl flex-wrap items-end justify-between gap-4 px-4 sm:px-6">
        <div>
          <div className="flex items-center gap-2.5">
            <span
              className={`rounded-full border border-espresso/15 px-3 py-0.5 font-sans text-xs font-bold ${
                TRACK_BADGE_TONES[track.tone] || TRACK_BADGE_TONES.butter
              }`}
            >
              {track.index}
            </span>
            <h3 className="font-display text-2xl font-bold italic text-espresso sm:text-3xl">
              {track.title}
            </h3>
          </div>
          <p className="mt-1 font-sans text-sm font-medium text-cocoa">{track.subtitle}</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => nudge(-1)}
            aria-label={`Geser kiri ${track.title}`}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-espresso/20 bg-paper text-espresso transition hover:bg-butter"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => nudge(1)}
            aria-label={`Geser kanan ${track.title}`}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-espresso/20 bg-paper text-espresso transition hover:bg-butter"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Track Galeri Bergerak Non-Stop + Bisa Di-Drag/Swipe */}
      <div
        ref={scrollerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endPointerDrag}
        onPointerCancel={endPointerDrag}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onWheel={handleWheel}
        className={`no-scrollbar select-none overflow-x-auto px-4 pb-4 sm:px-6 ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        <div className="flex w-max items-stretch gap-5">
          {loopedPhotos.map((photo, idx) => (
            <motion.article
              key={`${photo.id}-${idx}`}
              whileHover={isDragging ? undefined : { y: -6, rotate: idx % 2 === 0 ? -0.8 : 0.8 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              onClick={() => handleCardClick(photo)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onOpenPhoto?.({ ...photo, tone: track.tone, trackTitle: track.title });
                }
              }}
              aria-label={`Lihat foto ${photo.caption}`}
              className="group w-[245px] shrink-0 rounded-2xl border border-espresso/15 bg-paper p-2.5 pb-4 shadow-editorial transition-shadow hover:shadow-polaroid sm:w-[290px]"
            >
              <div className="relative overflow-hidden rounded-xl bg-sand">
                <PortfolioImage
                  src={photo.src}
                  alt={photo.alt}
                  label={photo.caption}
                  meta={photo.tag}
                  tone={track.tone}
                  compact
                  className="aspect-[4/4.6]"
                  imgClassName="pointer-events-none group-hover:scale-105"
                />
                <span className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-paper/90 text-espresso opacity-90 shadow-sm transition group-hover:bg-butter">
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>

              <div className="mt-3 flex items-baseline justify-between gap-2 px-1">
                <p className="font-hand text-2xl font-semibold leading-none text-espresso group-hover:text-terracotta">
                  {photo.caption}
                </p>
                <span className="shrink-0 rounded-full bg-sand px-2.5 py-0.5 font-sans text-[11px] font-bold text-cocoa">
                  {photo.tag}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function GraduationGallerySection({ onShutterSnap }) {
  const [lightboxPhoto, setLightboxPhoto] = useState(null);
  const [showPdfPreview, setShowPdfPreview] = useState(false);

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
    <section
      id="galeri"
      className="relative overflow-hidden bg-cream py-16 sm:py-24"
    >
      {/* Elemen Dekoratif Ramai & Beranimasi di Bagian Galeri */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -16, 0], rotate: [-10, 12, -10] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute right-6 top-12 hidden select-none md:block"
      >
        <RetroCameraSvg className="h-14 w-16 drop-shadow-sm" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 14, 0], rotate: [12, -8, 12] }}
        transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        className="pointer-events-none absolute left-6 top-20 hidden select-none xl:block"
      >
        <FilmStripSvg className="h-10 w-16 opacity-90 drop-shadow-sm" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -18, 0], rotate: [-14, 14, -14] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }}
        className="pointer-events-none absolute right-10 top-1/2 hidden select-none xl:block"
      >
        <GraduationCapSvg className="h-14 w-14 opacity-90 drop-shadow-sm" />
      </motion.div>

      {/* Judul Utama Galeri */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        className="relative mx-auto mb-12 max-w-6xl px-4 sm:px-6"
      >
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-espresso/15 bg-butter px-3.5 py-1 font-sans text-xs font-bold text-espresso">
            <Sparkles className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
            <span>Galeri Momen Wisuda</span>
          </span>
          <SparkleDoodle className="h-5 w-5 text-terracotta" delay={0.3} />
          <StarburstDoodle className="h-7 w-7 text-butter" />
        </div>
        <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-espresso sm:text-4xl md:text-5xl">
          Kumpulan jepretan <span className="italic text-terracotta">hari kelulusan</span>
        </h2>
        <p className="mt-2 max-w-xl font-sans text-sm font-medium text-cocoa sm:text-base">
          Cuplikan momen wisuda bareng keluarga, sahabat, dan potret kelulusan di kampus. Klik
          foto mana saja untuk melihat lebih jelas.
        </p>
      </motion.div>

      {/* 3 Jalur Galeri Wisuda Non-Stop + Bisa Digeser Manual */}
      <div className="space-y-14 sm:space-y-16">
        {PORTFOLIO_DATA.galleryTracks.map((track) => (
          <ContinuousGalleryTrack
            key={track.id}
            track={track}
            onOpenPhoto={handleOpenPhoto}
          />
        ))}
      </div>

      {/* Akses PDF Portofolio Lokal (Tanpa Link Luar) */}
      <div className="mx-auto mt-14 max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ type: 'spring', stiffness: 250, damping: 22 }}
          className="rounded-3xl border border-espresso/15 bg-paper p-6 shadow-editorial sm:p-8"
        >
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div className="flex items-start gap-3.5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-butter text-espresso">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-xl font-bold text-espresso sm:text-2xl">
                  {PORTFOLIO_DATA.documents.pdfTitle}
                </h3>
                <p className="mt-1 font-sans text-sm font-medium text-cocoa">
                  Mau lihat versi PDF lengkapnya? Bisa langsung preview atau unduh dari sini.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setShowPdfPreview((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-full bg-espresso px-5 py-2.5 font-sans text-sm font-bold text-paper transition hover:bg-terracotta"
              >
                {showPdfPreview ? (
                  <>
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                    <span>Tutup PDF</span>
                  </>
                ) : (
                  <>
                    <Eye className="h-4 w-4" aria-hidden="true" />
                    <span>Preview PDF</span>
                  </>
                )}
              </motion.button>

              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                href={PORTFOLIO_DATA.documents.pdfPath}
                download={PORTFOLIO_DATA.documents.pdfDownloadName}
                className="inline-flex items-center gap-2 rounded-full border border-espresso/20 bg-butter px-5 py-2.5 font-sans text-sm font-bold text-espresso transition hover:bg-peach-soft"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Unduh PDF</span>
              </motion.a>

              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                href={PORTFOLIO_DATA.documents.pdfPath}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-espresso/20 bg-cream px-4 py-2.5 font-sans text-sm font-bold text-espresso transition hover:bg-sand"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Buka</span>
              </motion.a>
            </div>
          </div>

          <AnimatePresence>
            {showPdfPreview && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.32 }}
                className="overflow-hidden"
              >
                <div className="mt-6 border-t border-line pt-5">
                  <div className="overflow-hidden rounded-2xl border border-line bg-cream">
                    <iframe
                      title="Preview PDF Portofolio Analog.Ijat"
                      src={`${PORTFOLIO_DATA.documents.pdfPath}#view=FitH`}
                      className="h-[460px] w-full sm:h-[600px]"
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Foto */}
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
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-2xl bg-paper p-3.5 pb-5 shadow-polaroid sm:p-5"
            >
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                aria-label="Tutup foto"
                className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-butter text-espresso shadow-sm transition hover:bg-terracotta hover:text-paper"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="overflow-hidden rounded-xl bg-sand">
                <PortfolioImage
                  src={lightboxPhoto.src}
                  alt={lightboxPhoto.alt}
                  label={lightboxPhoto.caption}
                  tone={lightboxPhoto.tone}
                  className="max-h-[70vh] w-full"
                  imgClassName="object-contain bg-sand"
                />
              </div>

              <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 px-1">
                <p className="font-hand text-2xl font-bold text-espresso">
                  {lightboxPhoto.caption}
                </p>
                <span className="rounded-full bg-butter-soft px-3 py-1 font-sans text-xs font-bold text-espresso">
                  {lightboxPhoto.trackTitle}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
