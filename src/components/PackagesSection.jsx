import { useState, useCallback, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  Check,
  MessageCircle,
  Sparkles,
  Clock,
  Users,
  CalendarCheck,
  Wand2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { PORTFOLIO_DATA, createWhatsAppLink } from '../data/portfolioData';
import PortfolioImage from './PortfolioImage';
import {
  GraduationCapSvg,
  DiplomaScrollSvg,
  FilmStripSvg,
  SparkleDoodle,
  StarburstDoodle,
} from './Decorations';

const STAGE_THEMES = {
  butter: {
    bgGradient: 'linear-gradient(135deg, #FFF1BF 0%, #FFF9E8 52%, #FAF2DC 100%)',
    bigText: 'text-espresso/[0.11]',
    halo: 'bg-butter/85',
    badgeBg: 'bg-espresso text-butter',
    priceBg: 'bg-butter text-espresso border-espresso',
    pillActive: 'bg-butter text-espresso border-espresso',
  },
  peach: {
    bgGradient: 'linear-gradient(135deg, #FCDCC1 0%, #FFF3E8 52%, #F9EFE4 100%)',
    bigText: 'text-terracotta/[0.16]',
    halo: 'bg-peach/50',
    badgeBg: 'bg-terracotta text-paper',
    priceBg: 'bg-terracotta text-paper border-espresso',
    pillActive: 'bg-peach-soft text-espresso border-terracotta',
  },
  sage: {
    bgGradient: 'linear-gradient(135deg, #D9EBD3 0%, #F1F8EE 52%, #EAF3E6 100%)',
    bigText: 'text-espresso/[0.10]',
    halo: 'bg-sage/50',
    badgeBg: 'bg-espresso text-sage-soft',
    priceBg: 'bg-sage text-paper border-espresso',
    pillActive: 'bg-sage-soft text-espresso border-espresso',
  },
};

/**
 * 3 Variasi Transisi Unik & Fluida (1 gaya gerak khas untuk tiap paket — tidak kaku!)
 * - Paket 0 (Sesi Pagi / 200K): "Morning Rise & Curtain Fan" — meluncur naik lembut + foto samping mekar keluar
 * - Paket 1 (Pagi - Siang / 350K): "Fluid Arc Swing" — melengkung luwes dengan spring bouncy + depth orbit
 * - Paket 2 (FullDay / 500K): "Cinema Depth Focus" — zoom depth halus dari fokus lembut ke tajam
 */
function getPackageMotion(pkgId, dir) {
  if (pkgId === 'pagi') {
    return {
      bgInitial: { opacity: 0, y: 70, scale: 0.96 },
      bgAnimate: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.72, ease: [0.16, 1, 0.3, 1] },
      },
      bgExit: {
        opacity: 0,
        y: -50,
        scale: 1.03,
        transition: { duration: 0.38, ease: [0.4, 0, 1, 1] },
      },
      photoInitial: { opacity: 0, y: 110, scale: 0.86, rotate: -5 },
      photoAnimate: {
        opacity: 1,
        y: 0,
        scale: 1,
        rotate: 0,
        transition: { type: 'spring', stiffness: 165, damping: 19, mass: 0.9 },
      },
      photoExit: {
        opacity: 0,
        y: -75,
        scale: 0.9,
        rotate: 4,
        transition: { duration: 0.34, ease: [0.4, 0, 1, 1] },
      },
      leftInitial: { opacity: 0, x: 90, y: 40, rotate: 0, scale: 0.82 },
      leftAnimate: {
        opacity: 0.92,
        x: 0,
        y: 0,
        rotate: -7,
        scale: 1,
        transition: { type: 'spring', stiffness: 150, damping: 20, delay: 0.08 },
      },
      rightInitial: { opacity: 0, x: -90, y: 40, rotate: 0, scale: 0.82 },
      rightAnimate: {
        opacity: 0.92,
        x: 0,
        y: 0,
        rotate: 7,
        scale: 1,
        transition: { type: 'spring', stiffness: 150, damping: 20, delay: 0.12 },
      },
    };
  }

  if (pkgId === 'pagi-siang') {
    return {
      bgInitial: { opacity: 0, x: dir >= 0 ? 120 : -120, scale: 1.08 },
      bgAnimate: {
        opacity: 1,
        x: 0,
        scale: 1,
        transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
      },
      bgExit: {
        opacity: 0,
        x: dir >= 0 ? -120 : 120,
        scale: 0.94,
        transition: { duration: 0.36, ease: [0.4, 0, 1, 1] },
      },
      photoInitial: {
        opacity: 0,
        x: dir >= 0 ? 150 : -150,
        y: -36,
        scale: 0.82,
        rotate: dir >= 0 ? 11 : -11,
      },
      photoAnimate: {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        rotate: 0,
        transition: { type: 'spring', stiffness: 155, damping: 17, mass: 0.95 },
      },
      photoExit: {
        opacity: 0,
        x: dir >= 0 ? -140 : 140,
        y: 28,
        scale: 0.86,
        rotate: dir >= 0 ? -9 : 9,
        transition: { duration: 0.32, ease: [0.4, 0, 1, 1] },
      },
      leftInitial: { opacity: 0, x: dir >= 0 ? 120 : -120, rotate: -14, scale: 0.84 },
      leftAnimate: {
        opacity: 0.92,
        x: 0,
        rotate: -6,
        scale: 1,
        transition: { type: 'spring', stiffness: 145, damping: 18, delay: 0.06 },
      },
      rightInitial: { opacity: 0, x: dir >= 0 ? 140 : -140, rotate: 14, scale: 0.84 },
      rightAnimate: {
        opacity: 0.92,
        x: 0,
        rotate: 6,
        scale: 1,
        transition: { type: 'spring', stiffness: 145, damping: 18, delay: 0.1 },
      },
    };
  }

  // Paket 3: FullDay (500K) — "Cinema Depth Focus"
  return {
    bgInitial: { opacity: 0, scale: 0.82 },
    bgAnimate: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.78, ease: [0.16, 1, 0.3, 1] },
    },
    bgExit: {
      opacity: 0,
      scale: 1.12,
      transition: { duration: 0.36, ease: [0.4, 0, 1, 1] },
    },
    photoInitial: { opacity: 0, scale: 1.16, y: -42, filter: 'blur(6px)' },
    photoAnimate: {
      opacity: 1,
      scale: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
    },
    photoExit: {
      opacity: 0,
      scale: 0.88,
      y: 36,
      filter: 'blur(4px)',
      transition: { duration: 0.32, ease: [0.4, 0, 1, 1] },
    },
    leftInitial: { opacity: 0, y: 80, scale: 0.85, rotate: -12 },
    leftAnimate: {
      opacity: 0.92,
      y: 0,
      scale: 1,
      rotate: -5,
      transition: { duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] },
    },
    rightInitial: { opacity: 0, y: -80, scale: 0.85, rotate: 12 },
    rightAnimate: {
      opacity: 0.92,
      y: 0,
      scale: 1,
      rotate: 5,
      transition: { duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] },
    },
  };
}

export default function PackagesSection({ onSelectForCalendar }) {
  const packages = PORTFOLIO_DATA.pricelist;
  const stageRef = useRef(null);
  const [[activeIndex, direction], setActiveState] = useState([1, 1]);

  const activePkg = packages[activeIndex];
  const theme = STAGE_THEMES[activePkg.tone] || STAGE_THEMES.peach;
  const motionPreset = getPackageMotion(activePkg.id, direction);

  // Parallax halus saat kursor bergerak di atas panggung full-screen
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 80, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 80, damping: 20 });

  const bgShiftX = useTransform(smoothX, [-1, 1], [18, -18]);
  const bgShiftY = useTransform(smoothY, [-1, 1], [10, -10]);
  const fgShiftX = useTransform(smoothX, [-1, 1], [-12, 12]);
  const fgShiftY = useTransform(smoothY, [-1, 1], [-10, 10]);

  const handleStageMouseMove = (e) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    mouseX.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
    mouseY.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
  };

  const handleStageMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const selectIndex = useCallback(
    (nextIdx) => {
      if (nextIdx === activeIndex) return;
      const dir = nextIdx > activeIndex ? 1 : -1;
      setActiveState([nextIdx, dir]);
    },
    [activeIndex]
  );

  const stepPackage = useCallback(
    (delta) => {
      const nextIdx = (activeIndex + delta + packages.length) % packages.length;
      setActiveState([nextIdx, delta]);
    },
    [activeIndex, packages.length]
  );

  return (
    <section id="paket" className="relative border-t border-line">
      {/* PANGGUNG SHOWCASE FULL LAYAR (100% Lebar × 100svh Tinggi!) */}
      <motion.div
        ref={stageRef}
        onMouseMove={handleStageMouseMove}
        onMouseLeave={handleStageMouseLeave}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') stepPackage(-1);
          if (e.key === 'ArrowRight') stepPackage(1);
        }}
        tabIndex={0}
        animate={{ background: theme.bgGradient }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Showcase penuh layar paket wisuda — gunakan Prev atau Next untuk berganti paket"
        className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden pb-10 pt-24 focus:outline-none sm:pb-12 sm:pt-28"
      >
        {/* Pendar Cahaya Tengah yang Berganti Warna Halus */}
        <motion.div
          aria-hidden="true"
          animate={{ scale: [0.95, 1.08, 0.95] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className={`pointer-events-none absolute left-1/2 top-[44%] h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-colors duration-700 sm:h-[560px] sm:w-[560px] ${theme.halo}`}
        />

        {/* Elemen Dekoratif Ceria & Beranimasi di Panggung Full Layar Paket */}
        <motion.div
          aria-hidden="true"
          animate={{ y: [0, -18, 0], rotate: [-12, 14, -12] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute left-[5%] top-[24%] z-20 hidden select-none lg:block"
        >
          <DiplomaScrollSvg className="h-14 w-14 drop-shadow-sm" />
        </motion.div>

        <motion.div
          aria-hidden="true"
          animate={{ y: [0, 16, 0], rotate: [10, -12, 10] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          className="pointer-events-none absolute right-[5%] top-[24%] z-20 hidden select-none lg:block"
        >
          <FilmStripSvg className="h-10 w-16 opacity-90 drop-shadow-sm" />
        </motion.div>

        <SparkleDoodle
          className="pointer-events-none absolute left-[18%] top-[18%] z-20 hidden h-7 w-7 text-terracotta md:block"
          delay={0.2}
        />
        <StarburstDoodle className="pointer-events-none absolute right-[16%] top-[68%] z-20 hidden h-10 w-10 text-butter md:block" />

        {/* BARIS ATAS: Judul & Pil Pilih 3 Paket */}
        <div className="relative z-30 mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-4 px-5 md:flex-row md:px-10">
          <div className="text-center md:text-left">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-espresso/15 bg-paper/90 px-3.5 py-1 font-sans text-xs font-bold text-espresso shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
              <span>Paket Foto Wisuda</span>
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold leading-tight text-espresso sm:text-3xl">
              Pilih paket <span className="italic text-terracotta">wisudamu</span>
            </h2>
          </div>

          {/* Interactive Package Switcher */}
          <div
            role="tablist"
            aria-label="Pilih paket wisuda"
            className="flex flex-wrap items-center justify-center gap-2"
          >
            {packages.map((pkg, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <motion.button
                  key={pkg.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => selectIndex(idx)}
                  className={`relative rounded-full px-4 py-2 font-sans text-xs transition-colors sm:px-5 sm:py-2.5 sm:text-sm ${
                    isSelected
                      ? 'font-extrabold text-espresso'
                      : 'border border-espresso/15 bg-paper/85 font-semibold text-cocoa hover:bg-paper hover:text-espresso'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="fullscreen-pkg-pill"
                      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                      className={`absolute inset-0 -z-10 rounded-full border-2 shadow-sm ${theme.pillActive}`}
                    />
                  )}
                  <span>
                    {pkg.shortTab} · {pkg.price}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* TENGAH FULL LAYAR: LAYERED DEPTH (Teks Raksasa di Belakang + Foto Menonjol di Depan) */}
        <div className="relative my-auto flex min-h-[420px] w-full flex-1 items-center justify-center px-4 py-6 sm:min-h-[500px] sm:px-14">
          {/* LAYER 1: Teks Raksasa di Belakang (Overlapping Crossfade, 3 Variasi Transisi!) */}
          <motion.div
            style={{ x: bgShiftX, y: bgShiftY }}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 flex select-none items-center justify-center overflow-hidden px-4 text-center"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={`bg-txt-${activePkg.id}`}
                initial={motionPreset.bgInitial}
                animate={motionPreset.bgAnimate}
                exit={motionPreset.bgExit}
                className="flex flex-col items-center leading-[0.92]"
              >
                <span
                  className={`font-display text-[clamp(4.2rem,16vw,13rem)] font-bold uppercase tracking-tight ${theme.bigText}`}
                >
                  {activePkg.bigTitle}
                </span>
                <span
                  className={`font-display text-[clamp(3.6rem,12vw,9.5rem)] font-bold italic tracking-tight ${theme.bigText}`}
                >
                  {activePkg.price}
                </span>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* LAYER 2: 2 Foto Kedalaman Samping (Desktop — ikut 3 variasi gerak unik!) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 hidden items-center justify-center md:flex"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={`side-left-${activePkg.id}`}
                initial={motionPreset.leftInitial}
                animate={motionPreset.leftAnimate}
                exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.28 } }}
                className="absolute left-[11%] rounded-2xl border border-espresso/15 bg-paper p-2 pb-4 shadow-editorial lg:left-[15%]"
              >
                <PortfolioImage
                  src={activePkg.previewPhotos[1]}
                  alt=""
                  tone={activePkg.tone}
                  compact
                  className="h-48 w-36 rounded-xl lg:h-60 lg:w-44"
                />
              </motion.div>

              <motion.div
                key={`side-right-${activePkg.id}`}
                initial={motionPreset.rightInitial}
                animate={motionPreset.rightAnimate}
                exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.28 } }}
                className="absolute right-[11%] rounded-2xl border border-espresso/15 bg-paper p-2 pb-4 shadow-editorial lg:right-[15%]"
              >
                <PortfolioImage
                  src={activePkg.previewPhotos[2]}
                  alt=""
                  tone={activePkg.tone}
                  compact
                  className="h-48 w-36 rounded-xl lg:h-60 lg:w-44"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* LAYER 3 (DEPAN MENONJOL): Foto Wisuda Utama di Tengah + Badge Harga */}
          <motion.div
            style={{ x: fgShiftX, y: fgShiftY }}
            className="relative z-20 mx-auto w-[250px] sm:w-[320px] md:w-[355px]"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={`fg-card-${activePkg.id}`}
                initial={motionPreset.photoInitial}
                animate={motionPreset.photoAnimate}
                exit={motionPreset.photoExit}
                className="relative"
              >
                {/* Floating idle breathing agar terasa hidup */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
                  whileHover={{ scale: 1.025 }}
                  className="relative"
                >
                  {/* Topi Toga Melayang di Sudut Kiri Atas */}
                  <motion.div
                    aria-hidden="true"
                    animate={{ y: [0, -11, 0], rotate: [-12, 14, -12] }}
                    transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
                    className="pointer-events-none absolute -left-6 -top-6 z-30"
                  >
                    <GraduationCapSvg className="h-14 w-14 drop-shadow-md sm:h-16 sm:w-16" />
                  </motion.div>

                  {/* Badge Paket di Sudut Kanan Atas */}
                  <span
                    className={`absolute -right-3 -top-3 z-30 inline-flex items-center gap-1 rounded-full px-3.5 py-1 font-sans text-xs font-extrabold shadow-editorial ${theme.badgeBg}`}
                  >
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{activePkg.badge}</span>
                  </span>

                  {/* Bingkai Utama Menonjol */}
                  <div className="rounded-[1.75rem] border-2 border-espresso bg-paper p-3 pb-4 shadow-[0_34px_70px_-18px_rgba(35,31,32,0.45)] sm:p-3.5 sm:pb-5">
                    <div className="overflow-hidden rounded-2xl bg-sand">
                      <PortfolioImage
                        src={activePkg.coverImage}
                        alt={`Contoh foto ${activePkg.name}`}
                        label={activePkg.name}
                        tone={activePkg.tone}
                        compact
                        priority
                        className="aspect-[4/4.6] w-full"
                      />
                    </div>
                    <div className="mt-3 flex items-baseline justify-between gap-2 px-1">
                      <span className="font-hand text-2xl font-bold leading-none text-espresso">
                        {activePkg.name}
                      </span>
                      <span className="shrink-0 font-sans text-xs font-extrabold text-cocoa">
                        0{activeIndex + 1}/0{packages.length}
                      </span>
                    </div>
                  </div>

                  {/* Pill Harga Besar Menonjol di Sudut Kanan Bawah */}
                  <motion.div
                    initial={{ scale: 0.7, rotate: 10 }}
                    animate={{ scale: 1, rotate: -3 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 18, delay: 0.08 }}
                    className={`absolute -bottom-5 -right-4 z-30 rounded-2xl border-2 px-5 py-2.5 shadow-editorial sm:-right-7 ${theme.priceBg}`}
                  >
                    <span className="block font-display text-3xl font-bold leading-none sm:text-4xl">
                      {activePkg.price}
                    </span>
                  </motion.div>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Tombol PREV & NEXT Kiri-Kanan Full Screen */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.1, x: -2 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => stepPackage(-1)}
            aria-label="Paket sebelumnya"
            className="absolute left-3 top-1/2 z-30 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border-2 border-espresso bg-paper/95 text-espresso shadow-editorial backdrop-blur-sm transition hover:bg-butter sm:left-8 sm:h-14 sm:w-14"
          >
            <ChevronLeft className="h-6 w-6" />
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.1, x: 2 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => stepPackage(1)}
            aria-label="Paket berikutnya"
            className="absolute right-3 top-1/2 z-30 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border-2 border-espresso bg-paper/95 text-espresso shadow-editorial backdrop-blur-sm transition hover:bg-butter sm:right-8 sm:h-14 sm:w-14"
          >
            <ChevronRight className="h-6 w-6" />
          </motion.button>
        </div>

        {/* BARIS BAWAH FULL LAYAR: Rincian Paket + Tombol Booking + Indikator */}
        <div className="relative z-30 mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-10">
          <div className="rounded-3xl border-2 border-espresso/15 bg-paper/92 p-5 shadow-editorial backdrop-blur-md sm:p-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={`info-${activePkg.id}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center"
              >
                {/* Judul, Info Singkat & Durasi */}
                <div className="lg:col-span-5">
                  <div className="flex flex-wrap items-baseline gap-x-3">
                    <h3 className="font-display text-2xl font-bold italic text-espresso sm:text-3xl">
                      {activePkg.name}
                    </h3>
                    <span className="font-display text-2xl font-bold text-terracotta sm:text-3xl">
                      {activePkg.price}
                    </span>
                  </div>
                  <p className="mt-2 font-sans text-sm font-medium leading-relaxed text-cocoa">
                    {activePkg.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-cream px-3 py-1 font-sans text-xs font-bold text-espresso">
                      <Clock className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                      {activePkg.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-cream px-3 py-1 font-sans text-xs font-bold text-espresso">
                      <Users className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                      {activePkg.bestFor}
                    </span>
                  </div>
                </div>

                {/* Daftar Rincian */}
                <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
                  {activePkg.includes.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 font-sans text-xs font-semibold leading-relaxed text-espresso sm:text-sm"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-butter text-espresso">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Tombol Aksi */}
                <div className="flex flex-wrap gap-2.5 lg:col-span-3 lg:flex-col">
                  <motion.a
                    whileHover={{ y: -2, scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    href={createWhatsAppLink(activePkg.waMessage)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-terracotta px-5 py-3 font-sans text-sm font-bold text-paper shadow-sm transition hover:bg-espresso"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Booking {activePkg.price} via WA</span>
                  </motion.a>

                  <motion.button
                    type="button"
                    whileHover={{ y: -2, scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() =>
                      onSelectForCalendar?.(`${activePkg.name} (${activePkg.price})`)
                    }
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border-2 border-espresso/20 bg-butter px-5 py-3 font-sans text-sm font-bold text-espresso transition hover:bg-peach-soft"
                  >
                    <CalendarCheck className="h-4 w-4 text-terracotta" aria-hidden="true" />
                    <span>Pilih Tanggal</span>
                  </motion.button>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Baris Titik Navigasi */}
            <div className="mt-5 flex items-center justify-center gap-2.5 border-t border-line pt-4">
              {packages.map((pkg, idx) => (
                <button
                  key={pkg.id}
                  type="button"
                  aria-label={`Pilih ${pkg.name}`}
                  onClick={() => selectIndex(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? 'w-10 bg-terracotta'
                      : 'w-2.5 bg-espresso/20 hover:bg-espresso/45'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* BAGIAN BOOKING CUSTOM (Tepat di Bawah Showcase Full Layar) */}
      <div className="bg-sand/60 px-4 py-12 sm:px-6 sm:py-16">
        <motion.div
          id="booking-custom"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ type: 'spring', stiffness: 250, damping: 22 }}
          className="mx-auto max-w-6xl scroll-mt-24 rounded-3xl border-2 border-dashed border-terracotta/55 bg-paper p-6 shadow-editorial sm:p-8"
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-butter px-3.5 py-1 font-sans text-xs font-bold text-espresso">
                <Wand2 className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                <span>Booking Custom</span>
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold italic text-espresso sm:text-3xl">
                Punya jam atau konsep wisuda sendiri? Bisa custom!
              </h3>
              <p className="mt-2 font-sans text-sm font-medium leading-relaxed text-cocoa sm:text-base">
                Mau foto pre-wisuda, sesi rombongan teman satu jurusan, pindah lokasi khusus,
                atau durasi di luar paket standar? Langsung atur jadwal &amp; konsepnya bareng Ijat.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onSelectForCalendar?.('Booking Custom Wisuda')}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-terracotta px-6 py-3.5 font-sans text-sm font-bold text-paper shadow-sm transition hover:bg-espresso"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                <span>Isi Form Booking Custom</span>
              </motion.button>

              <motion.a
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
                href={createWhatsAppLink(
                  'Halo Ijat (Analog.Ijat), saya mau tanya soal Booking Custom untuk sesi wisuda nih!'
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-espresso/20 bg-butter px-6 py-3.5 font-sans text-sm font-bold text-espresso transition hover:bg-peach-soft"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chat Custom via WA</span>
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
