import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Camera, Sparkles, MessageCircle, ArrowDown } from 'lucide-react';
import { PORTFOLIO_DATA, createWhatsAppLink } from '../data/portfolioData';
import PortfolioImage from './PortfolioImage';
import {
  DragSelectReveal,
  GraduationCapSvg,
  DiplomaScrollSvg,
  RetroCameraSvg,
  FilmStripSvg,
  SparkleDoodle,
  StarburstDoodle,
} from './Decorations';

const smoothReveal = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      delay,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function HeroSection({ onNavigate }) {
  const sectionRef = useRef(null);
  const { portrait, action, creative } = PORTFOLIO_DATA.heroPhotos;

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 20 });

  const capAX = useTransform(smoothX, [-1, 1], [-16, 16]);
  const capAY = useTransform(smoothY, [-1, 1], [-12, 12]);
  const capBX = useTransform(smoothX, [-1, 1], [18, -18]);
  const capBY = useTransform(smoothY, [-1, 1], [14, -14]);
  const photoDriftX = useTransform(smoothX, [-1, 1], [-5, 5]);
  const photoDriftY = useTransform(smoothY, [-1, 1], [-4, 4]);

  const handleMouseMove = (e) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    mouseX.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
    mouseY.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="profil"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-gradient-to-br from-cream via-[#FFFBF2] to-sand/80 pb-14 pt-24 sm:pb-16 sm:pt-28"
    >
      {/* Grid editorial halus */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(35,31,32,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(35,31,32,0.04) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* Pendar cahaya pastel lembut */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-16 h-80 w-80 rounded-full bg-butter/50 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-8 h-96 w-96 rounded-full bg-peach/25 blur-3xl"
      />

      {/* Elemen Dekoratif Ramai & Beranimasi di Profil */}
      <motion.div
        style={{ x: capAX, y: capAY }}
        aria-hidden="true"
        className="pointer-events-none absolute left-[3%] top-[20%] z-20 hidden select-none xl:block"
      >
        <motion.div
          animate={{ y: [14, -22, 14], rotate: [-14, 16, -14] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <GraduationCapSvg className="h-14 w-14 drop-shadow-sm" />
        </motion.div>
      </motion.div>

      <motion.div
        style={{ x: capBX, y: capBY }}
        aria-hidden="true"
        className="pointer-events-none absolute right-[3%] top-[18%] z-20 hidden select-none xl:block"
      >
        <motion.div
          animate={{ y: [18, -26, 18], rotate: [14, -18, 14] }}
          transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
        >
          <DiplomaScrollSvg className="h-14 w-14 drop-shadow-sm" />
        </motion.div>
      </motion.div>

      <motion.div
        style={{ x: capBX, y: capAY }}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 left-[4%] z-20 hidden select-none xl:block"
      >
        <motion.div
          animate={{ y: [0, -14, 0], rotate: [-8, 10, -8] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
        >
          <FilmStripSvg className="h-10 w-16 opacity-90 drop-shadow-sm" />
        </motion.div>
      </motion.div>

      <motion.div
        style={{ x: capAX, y: capBY }}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-14 right-[4%] z-20 hidden select-none xl:block"
      >
        <motion.div
          animate={{ y: [0, -16, 0], rotate: [8, -10, 8] }}
          transition={{ duration: 4.9, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }}
        >
          <RetroCameraSvg className="h-12 w-14 drop-shadow-sm" />
        </motion.div>
      </motion.div>

      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-14">
        {/* Header Bar Editorial Rapi */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-espresso/15 pb-4 lg:mb-10"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-butter px-3.5 py-1 font-sans text-xs font-extrabold text-espresso">
            <Camera className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
            <span>PORTOFOLIO WISUDA</span>
          </span>
          <span className="font-sans text-xs font-bold text-cocoa">
            {PORTFOLIO_DATA.brand.photoLabel}
          </span>
        </motion.div>

        {/* Layout Full-Viewport 2 Kolom Seimbang (5 col kiri + 7 col foto kanan) */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Kolom Kiri: Intro Bersih & Skala Lebih Besar */}
          <div className="relative lg:col-span-5">
            <SparkleDoodle className="pointer-events-none absolute -top-5 right-6 h-7 w-7 text-terracotta/80" />

            <h1 className="font-display text-4xl font-bold leading-[1.12] text-espresso sm:text-5xl lg:text-[4.15rem]">
              <motion.span
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                Halo, saya Ijat
              </motion.span>
              <span className="mt-2 inline-block">
                <DragSelectReveal
                  delay={0.22}
                  badgeText="Ctrl+C · Analog.Ijat"
                  highlightClass="bg-butter/65"
                >
                  <span className="italic text-terracotta">
                    {PORTFOLIO_DATA.brand.studioName}
                  </span>
                </DragSelectReveal>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-espresso/15 bg-paper px-4 py-1.5 font-sans text-sm font-bold text-espresso shadow-sm"
            >
              <span>{PORTFOLIO_DATA.brand.photographerName}</span>
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.38 }}
              className="mt-5 max-w-lg font-sans text-base font-medium leading-relaxed text-cocoa sm:text-[17px]"
            >
              {PORTFOLIO_DATA.brand.bio}
            </motion.p>

            {/* Tombol Aksi Utama */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.46 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <motion.a
                whileHover={{ y: -3, scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 360, damping: 18 }}
                href={createWhatsAppLink(
                  'Halo Ijat (Analog.Ijat), saya mau tanya jadwal foto wisuda dong!'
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
                whileHover={{ y: -3, scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 360, damping: 18 }}
                onClick={() => onNavigate?.('paket')}
                className="inline-flex items-center gap-2 rounded-full border-2 border-espresso/20 bg-butter px-6 py-3.5 font-sans text-sm font-bold text-espresso shadow-sm transition-colors hover:bg-peach-soft"
              >
                <span>Lihat Paket Wisuda</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </motion.button>
            </motion.div>

            {/* Pintasan Ringkas */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.56 }}
              className="mt-7 flex flex-wrap gap-2 border-t border-line pt-5"
            >
              {[
                { label: 'Wisuda Keluarga', target: 'galeri-keluarga', bg: 'bg-butter-soft' },
                { label: 'Bareng Teman', target: 'galeri-teman', bg: 'bg-peach-soft' },
                { label: 'Momen Lainnya', target: 'galeri-lainnya', bg: 'bg-sage-soft' },
                { label: 'Booking Custom', target: 'booking-custom', bg: 'bg-[#FBE4DC]' },
              ].map((chip) => (
                <motion.button
                  key={chip.label}
                  type="button"
                  whileHover={{ y: -2, scale: 1.04 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onNavigate?.(chip.target)}
                  className={`rounded-full border border-espresso/15 px-3.5 py-1.5 font-sans text-xs font-bold text-espresso ${chip.bg}`}
                >
                  # {chip.label}
                </motion.button>
              ))}
            </motion.div>
          </div>

          {/* Kolom Kanan (7 col): Bingkai 3 Foto Lebih Besar & Memenuhi Layar */}
          <motion.div
            style={{ x: photoDriftX, y: photoDriftY }}
            className="relative lg:col-span-7"
          >
            {/* Aksen Topi Toga + Starburst Melayang */}
            <motion.div
              style={{ x: capBX, y: capBY }}
              aria-hidden="true"
              className="pointer-events-none absolute -right-3 -top-5 z-30"
            >
              <motion.div
                animate={{ y: [0, -12, 0], rotate: [8, -12, 8] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                className="flex items-center gap-1 rounded-full border-2 border-espresso/15 bg-butter px-3 py-1.5 shadow-soft"
              >
                <GraduationCapSvg className="h-7 w-7" />
                <Sparkles className="h-4 w-4 text-terracotta" />
              </motion.div>
            </motion.div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-5 -left-4 z-30"
            >
              <StarburstDoodle className="h-11 w-11 text-butter drop-shadow-sm" />
            </div>

            {/* 1 Kartu Galeri Terpadu Skala Penuh (1 caption bersih di bawah) */}
            <motion.figure
              custom={0.12}
              initial="hidden"
              animate="visible"
              variants={smoothReveal}
              className="rounded-3xl border border-espresso/15 bg-paper p-3.5 pb-4 shadow-polaroid sm:p-4 sm:pb-5"
            >
              <div className="grid grid-cols-12 gap-3.5">
                {/* Foto 01: Potret Utama Zahrizzat */}
                <motion.div
                  whileHover={{ scale: 1.015 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                  className="group relative col-span-12 overflow-hidden rounded-2xl bg-sand sm:col-span-7"
                >
                  <span className="absolute left-3.5 top-3.5 z-10 rounded-full bg-butter px-2.5 py-0.5 font-sans text-[11px] font-extrabold text-espresso shadow-sm">
                    01
                  </span>
                  <PortfolioImage
                    src={portrait.src}
                    alt={portrait.alt}
                    tone={portrait.tone}
                    priority
                    compact
                    className="h-[360px] w-full sm:h-[450px] lg:h-[514px]"
                    imgClassName="transition-transform duration-700 group-hover:scale-105"
                  />
                </motion.div>

                {/* Foto 02 & 03: Tumpuk Presisi Pas Tinggi Foto 01 */}
                <div className="col-span-12 grid grid-cols-2 gap-3.5 sm:col-span-5 sm:grid-cols-1">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                    className="group relative overflow-hidden rounded-2xl bg-sand"
                  >
                    <span className="absolute left-3.5 top-3.5 z-10 rounded-full bg-paper/90 px-2 py-0.5 font-sans text-[10px] font-extrabold text-espresso shadow-sm">
                      02
                    </span>
                    <PortfolioImage
                      src={action.src}
                      alt={action.alt}
                      tone={action.tone}
                      priority
                      compact
                      className="h-[175px] w-full sm:h-[218px] lg:h-[250px]"
                      imgClassName="transition-transform duration-700 group-hover:scale-105"
                    />
                  </motion.div>

                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                    className="group relative overflow-hidden rounded-2xl bg-sand"
                  >
                    <span className="absolute left-3.5 top-3.5 z-10 rounded-full bg-paper/90 px-2 py-0.5 font-sans text-[10px] font-extrabold text-espresso shadow-sm">
                      03
                    </span>
                    <PortfolioImage
                      src={creative.src}
                      alt={creative.alt}
                      tone={creative.tone}
                      compact
                      className="h-[175px] w-full sm:h-[218px] lg:h-[250px]"
                      imgClassName="transition-transform duration-700 group-hover:scale-105"
                    />
                  </motion.div>
                </div>
              </div>

              {/* Satu-satunya Caption Bersih di Bawah Kolase */}
              <figcaption className="mt-4 flex items-center justify-between gap-2 px-1">
                <span className="font-hand text-2xl font-bold leading-none text-espresso sm:text-[1.7rem]">
                  {PORTFOLIO_DATA.brand.photoLabel}
                </span>
                <SparkleDoodle className="h-5 w-5 text-terracotta" delay={0.5} />
              </figcaption>
            </motion.figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
