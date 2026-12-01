import { useState, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  Camera,
  Sparkles,
  Zap,
  MessageCircle,
  ArrowDown,
  RefreshCw,
} from 'lucide-react';
import { PORTFOLIO_DATA, createWhatsAppLink } from '../data/portfolioData';
import PortfolioImage from './PortfolioImage';

const wordVariants = {
  hidden: { opacity: 0, y: 24, rotate: -2 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    rotate: 0,
    transition: {
      type: 'spring',
      stiffness: 320,
      damping: 18,
      delay: 0.08 + i * 0.08,
    },
  }),
};

const TONE_PILLS = {
  butter: 'bg-butter text-espresso',
  peach: 'bg-peach-soft text-espresso',
  sage: 'bg-sage-soft text-espresso',
  terracotta: 'bg-[#FBE2DA] text-espresso',
};

export default function HeroSection({ onNavigate, onShutterSnap }) {
  const sectionRef = useRef(null);
  const polaroids = PORTFOLIO_DATA.heroPolaroids;

  const [activeIdx, setActiveIdx] = useState(0);
  const [cardFlash, setCardFlash] = useState(false);
  const [snapCount, setSnapCount] = useState(0);

  // Mouse parallax motion values for floating analog stickers & doodles
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 18 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 18 });

  const stickerAX = useTransform(smoothX, [-1, 1], [-16, 16]);
  const stickerAY = useTransform(smoothY, [-1, 1], [-12, 12]);
  const stickerBX = useTransform(smoothX, [-1, 1], [18, -18]);
  const stickerBY = useTransform(smoothY, [-1, 1], [14, -14]);
  const stickerCX = useTransform(smoothX, [-1, 1], [-12, 12]);
  const stickerCY = useTransform(smoothY, [-1, 1], [16, -16]);

  const handleMouseMove = (e) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const triggerSnap = (targetIdx) => {
    setCardFlash(true);
    setSnapCount((c) => c + 1);
    setActiveIdx((prev) =>
      typeof targetIdx === 'number' ? targetIdx : (prev + 1) % polaroids.length
    );
    if (onShutterSnap) onShutterSnap();
    setTimeout(() => setCardFlash(false), 260);
  };

  const currentCard = polaroids[activeIdx];
  const nextCard = polaroids[(activeIdx + 1) % polaroids.length];
  const backCard = polaroids[(activeIdx + 2) % polaroids.length];

  return (
    <section
      id="profil"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden bg-gradient-to-br from-cream via-[#FFFBF2] to-sand/85 pb-16 pt-28 sm:pb-24 sm:pt-36"
    >
      {/* Warm sunlit pastel background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-16 h-80 w-80 rounded-full bg-butter/50 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-10 h-96 w-96 rounded-full bg-peach/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-sage/20 blur-3xl"
      />

      {/* Interactive Mouse-Parallax Floating Doodles */}
      <motion.div
        style={{ x: stickerAX, y: stickerAY }}
        aria-hidden="true"
        className="pointer-events-none absolute left-6 top-28 hidden select-none lg:block"
      >
        <motion.div
          animate={{ rotate: [0, 12, -8, 0], y: [0, -8, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-espresso/20 bg-butter text-terracotta shadow-soft"
        >
          <Sparkles className="h-5 w-5" />
        </motion.div>
      </motion.div>

      <motion.div
        style={{ x: stickerBX, y: stickerBY }}
        aria-hidden="true"
        className="pointer-events-none absolute right-8 top-28 hidden select-none lg:block"
      >
        <motion.div
          animate={{ rotate: [0, -14, 10, 0], y: [0, 9, 0] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-espresso/20 bg-sage-soft text-espresso shadow-soft"
        >
          <Zap className="h-5 w-5 text-terracotta" />
        </motion.div>
      </motion.div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Playful Profile Intro */}
          <div className="lg:col-span-6">
            {/* Interactive Name / Camera Sticker Row */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 18 }}
              className="mb-5 flex flex-wrap items-center gap-2.5"
            >
              <motion.span
                whileHover={{ scale: 1.08, rotate: -4 }}
                transition={{ type: 'spring', stiffness: 380, damping: 15 }}
                className="inline-flex cursor-default items-center gap-2 rounded-full border-2 border-espresso/20 bg-butter px-4 py-1.5 font-sans text-xs font-bold text-espresso shadow-sm"
              >
                <Camera className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                <span>{PORTFOLIO_DATA.brand.photographerName}</span>
              </motion.span>

              <motion.button
                type="button"
                whileHover={{ scale: 1.08, rotate: 4 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => triggerSnap()}
                className="inline-flex items-center gap-1.5 rounded-full border-2 border-espresso/15 bg-peach-soft px-3.5 py-1.5 font-sans text-xs font-bold text-espresso shadow-sm transition hover:bg-butter"
              >
                <Zap className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                <span>Cekrek!</span>
              </motion.button>
            </motion.div>

            {/* Word-by-Word Spring Headline */}
            <h1 className="flex flex-wrap gap-x-3 gap-y-1 font-display text-4xl font-bold leading-[1.14] text-espresso sm:text-5xl lg:text-[3.4rem]">
              {PORTFOLIO_DATA.brand.headlineWords.map((word, idx) => (
                <motion.span
                  key={`${word}-${idx}`}
                  custom={idx}
                  initial="hidden"
                  animate="visible"
                  variants={wordVariants}
                  whileHover={{ y: -4, color: '#E76F51' }}
                  transition={{ type: 'spring', stiffness: 360, damping: 16 }}
                  className={
                    word === 'Analog.Ijat'
                      ? 'italic text-terracotta'
                      : word === 'Ijat'
                        ? 'underline decoration-butter decoration-[6px] underline-offset-4'
                        : ''
                  }
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            {/* Casual, Short Bio */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22, delay: 0.35 }}
              className="mt-5 max-w-xl font-sans text-base font-medium leading-relaxed text-cocoa sm:text-lg"
            >
              {PORTFOLIO_DATA.brand.bio}
            </motion.p>

            {/* Quick Fun Category Chips */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22, delay: 0.45 }}
              className="mt-5 flex flex-wrap gap-2"
            >
              {PORTFOLIO_DATA.focusCards.map((item) => (
                <motion.button
                  key={item.id}
                  type="button"
                  whileHover={{ y: -3, scale: 1.05 }}
                  whileTap={{ scale: 0.94 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 16 }}
                  onClick={() => onNavigate?.('karya', item.id)}
                  className={`rounded-full border border-espresso/15 px-3.5 py-1.5 font-sans text-xs font-bold shadow-sm ${
                    TONE_PILLS[item.tone] || TONE_PILLS.butter
                  }`}
                >
                  # {item.title}
                </motion.button>
              ))}
            </motion.div>

            {/* Bouncy Primary CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.52 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <motion.a
                whileHover={{ y: -4, scale: 1.04 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 380, damping: 16 }}
                href={createWhatsAppLink(
                  'Halo Ijat (Analog.Ijat), saya mau tanya jadwal foto dong!'
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3.5 font-sans text-sm font-bold text-paper shadow-editorial transition-colors hover:bg-espresso"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chat WhatsApp</span>
              </motion.a>

              <motion.button
                type="button"
                whileHover={{ y: -4, scale: 1.04 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 380, damping: 16 }}
                onClick={() => onNavigate?.('karya')}
                className="inline-flex items-center gap-2 rounded-full border-2 border-espresso/20 bg-butter px-6 py-3.5 font-sans text-sm font-bold text-espresso shadow-sm transition-colors hover:bg-peach-soft"
              >
                <span>Lihat Karya</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </motion.button>
            </motion.div>
          </div>

          {/* Right Column: Interactive Floating Polaroid Deck with Parallax & Click-to-Switch Style */}
          <div className="relative mx-auto w-full max-w-md pt-4 lg:col-span-6 lg:max-w-lg">
            {/* Floating Parallax Camera Sticker (Top-Left) */}
            <motion.div
              style={{ x: stickerCX, y: stickerCY }}
              className="pointer-events-none absolute -left-2 -top-2 z-20 sm:-left-5"
            >
              <motion.span
                animate={{ rotate: [-6, 4, -6], y: [0, -5, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="inline-flex items-center gap-1.5 rounded-full border-2 border-espresso/20 bg-butter px-3.5 py-1.5 font-sans text-xs font-bold text-espresso shadow-soft"
              >
                <Sparkles className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                <span>{currentCard.styleLabel}</span>
              </motion.span>
            </motion.div>

            {/* Animated "Cekrek!" Pop Badge when Polaroid is clicked */}
            <AnimatePresence>
              {snapCount > 0 && cardFlash && (
                <motion.div
                  key={snapCount}
                  initial={{ opacity: 0, scale: 0.6, y: 12, rotate: -10 }}
                  animate={{ opacity: 1, scale: 1.08, y: -14, rotate: 6 }}
                  exit={{ opacity: 0, scale: 0.85, y: -28 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 18 }}
                  className="pointer-events-none absolute right-2 top-0 z-30 rounded-full bg-terracotta px-4 py-1.5 font-sans text-xs font-extrabold text-paper shadow-editorial"
                >
                  Cekrek! ✨
                </motion.div>
              )}
            </AnimatePresence>

            <div className="relative mx-auto h-[420px] w-full max-w-[350px] sm:h-[470px] sm:max-w-[390px]">
              {/* Back-Left Peeking Polaroid */}
              <motion.div
                style={{ x: stickerAX, y: stickerAY }}
                animate={{ rotate: -8 }}
                className="pointer-events-none absolute -left-5 top-10 hidden w-[78%] rounded-2xl border border-espresso/15 bg-paper p-3 pb-9 shadow-polaroid sm:block"
              >
                <PortfolioImage
                  src={backCard.src}
                  alt={backCard.alt}
                  label={backCard.caption}
                  tone={backCard.tone}
                  compact
                  className="aspect-[4/4.5] rounded-xl"
                />
              </motion.div>

              {/* Back-Right Peeking Polaroid */}
              <motion.div
                style={{ x: stickerBX, y: stickerBY }}
                animate={{ rotate: 7.5 }}
                className="pointer-events-none absolute -right-5 top-8 hidden w-[78%] rounded-2xl border border-espresso/15 bg-paper p-3 pb-9 shadow-polaroid sm:block"
              >
                <PortfolioImage
                  src={nextCard.src}
                  alt={nextCard.alt}
                  label={nextCard.caption}
                  tone={nextCard.tone}
                  compact
                  className="aspect-[4/4.5] rounded-xl"
                />
              </motion.div>

              {/* Main Interactive Clickable Polaroid */}
              <motion.button
                type="button"
                key={currentCard.id}
                onClick={() => triggerSnap()}
                initial={{ opacity: 0.75, scale: 0.93, rotate: currentCard.rotate - 4 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  rotate: currentCard.rotate,
                  y: [0, -7, 0],
                }}
                whileHover={{
                  rotate: 0,
                  scale: 1.03,
                  y: -10,
                  transition: { type: 'spring', stiffness: 320, damping: 17 },
                }}
                whileTap={{ scale: 0.96 }}
                transition={{
                  opacity: { duration: 0.22 },
                  scale: { type: 'spring', stiffness: 300, damping: 20 },
                  rotate: { type: 'spring', stiffness: 260, damping: 18 },
                  y: { duration: 4.8, repeat: Infinity, ease: 'easeInOut' },
                }}
                aria-label="Klik polaroid untuk ganti foto dan gaya filter"
                className={`group relative z-10 block w-full cursor-pointer rounded-2xl border-2 border-espresso/15 p-3.5 pb-5 text-left shadow-polaroid transition-colors sm:p-4 sm:pb-6 ${currentCard.frameClass}`}
              >
                {/* Local Flash Overlay inside Polaroid */}
                <AnimatePresence>
                  {cardFlash && (
                    <motion.div
                      initial={{ opacity: 0.85 }}
                      animate={{ opacity: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="pointer-events-none absolute inset-0 z-20 rounded-2xl bg-paper"
                    />
                  )}
                </AnimatePresence>

                <div className="overflow-hidden rounded-xl bg-sand">
                  <PortfolioImage
                    src={currentCard.src}
                    alt={currentCard.alt}
                    label={currentCard.caption}
                    tone={currentCard.tone}
                    priority
                    className="aspect-[4/4.4]"
                    imgClassName={`transition-all duration-500 group-hover:scale-105 ${currentCard.filterClass}`}
                  />
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 px-1">
                  <div>
                    <p className="font-hand text-2xl font-bold leading-none text-espresso">
                      {currentCard.caption}
                    </p>
                    <p className="mt-1 font-sans text-xs font-semibold text-cocoa">
                      Klik buat ganti foto &amp; efek
                    </p>
                  </div>
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-butter text-espresso transition group-hover:rotate-90 group-hover:bg-terracotta group-hover:text-paper">
                    <RefreshCw className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </motion.button>
            </div>

            {/* Interactive Style Switcher Pills under Polaroid */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              {polaroids.map((item, idx) => (
                <motion.button
                  key={item.id}
                  type="button"
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => triggerSnap(idx)}
                  className={`rounded-full px-3 py-1 font-sans text-xs font-bold transition ${
                    idx === activeIdx
                      ? 'bg-espresso text-paper shadow-sm'
                      : 'border border-espresso/15 bg-paper text-cocoa hover:bg-butter-soft hover:text-espresso'
                  }`}
                >
                  {item.styleLabel}
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
