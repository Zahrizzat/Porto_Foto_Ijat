import { motion, AnimatePresence } from 'framer-motion';
import { Camera } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

/**
 * Ilustrasi SVG Topi Toga Wisuda dengan rumbai emas
 */
export function GraduationCapSvg({ className = 'w-12 h-12' }) {
  return (
    <svg viewBox="0 0 80 64" fill="none" aria-hidden="true" className={className}>
      <path
        d="M21 28V42C21 47 30 52 40 52C50 52 59 47 59 42V28"
        fill="#2B2526"
        stroke="#231F20"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M40 8L74 23L40 38L6 23L40 8Z"
        fill="#231F20"
        stroke="#231F20"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M40 12L66 23L40 34" stroke="#FFE8A3" strokeOpacity="0.45" strokeWidth="1.5" />
      <circle cx="40" cy="23" r="3.2" fill="#FFE8A3" />
      <path
        d="M40 23C52 24 62 29 64 41"
        stroke="#F4A261"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M64 40L60.5 51H67.5L64 40Z"
        fill="#FFE8A3"
        stroke="#E76F51"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Gulungan Ijazah Wisuda berpita terracotta
 */
export function DiplomaScrollSvg({ className = 'w-12 h-12' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      <rect
        x="10"
        y="22"
        width="44"
        height="20"
        rx="10"
        transform="rotate(-22 32 32)"
        fill="#FFFDF9"
        stroke="#231F20"
        strokeWidth="2.4"
      />
      <circle cx="15" cy="39" r="5" fill="#FFE8A3" stroke="#231F20" strokeWidth="2.2" />
      <rect
        x="27"
        y="19"
        width="10"
        height="26"
        rx="3"
        transform="rotate(-22 32 32)"
        fill="#E76F51"
        stroke="#231F20"
        strokeWidth="2.2"
      />
      <path
        d="M35 40L32 54L38 49L44 53L41 38"
        fill="#F4A261"
        stroke="#231F20"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Kamera Retro Analog ceria
 */
export function RetroCameraSvg({ className = 'w-12 h-12' }) {
  return (
    <svg viewBox="0 0 64 52" fill="none" aria-hidden="true" className={className}>
      <path
        d="M20 12L24 6H40L44 12H54C56.8 12 59 14.2 59 17V41C59 43.8 56.8 46 54 46H10C7.2 46 5 43.8 5 41V17C5 14.2 7.2 12 10 12H20Z"
        fill="#FFE8A3"
        stroke="#231F20"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <rect x="6" y="18" width="52" height="7" fill="#E76F51" fillOpacity="0.85" />
      <circle cx="32" cy="30" r="11" fill="#FFFDF9" stroke="#231F20" strokeWidth="2.5" />
      <circle cx="32" cy="30" r="6" fill="#231F20" />
      <circle cx="34.5" cy="27.5" r="2" fill="#FFE8A3" />
      <circle cx="49" cy="17.5" r="2.6" fill="#FFFDF9" stroke="#231F20" strokeWidth="1.6" />
    </svg>
  );
}

/**
 * Potongan Klise Film 35mm ceria
 */
export function FilmStripSvg({ className = 'w-14 h-10' }) {
  return (
    <svg viewBox="0 0 72 48" fill="none" aria-hidden="true" className={className}>
      <rect
        x="3"
        y="4"
        width="66"
        height="40"
        rx="6"
        fill="#231F20"
        stroke="#231F20"
        strokeWidth="2"
      />
      <rect x="13" y="12" width="19" height="24" rx="2.5" fill="#FFE8A3" />
      <rect x="40" y="12" width="19" height="24" rx="2.5" fill="#F4A261" />
      {[8, 22, 36, 50, 62].map((x) => (
        <g key={x}>
          <rect x={x} y="6.5" width="4" height="3" rx="0.8" fill="#FAF6F0" />
          <rect x={x} y="38.5" width="4" height="3" rx="0.8" fill="#FAF6F0" />
        </g>
      ))}
    </svg>
  );
}

/**
 * Bintang 4 sudut animasi berdenyut lembut
 */
export function SparkleDoodle({ className = 'w-7 h-7 text-terracotta', delay = 0 }) {
  return (
    <motion.svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
      animate={{ scale: [0.85, 1.15, 0.85], rotate: [0, 18, 0] }}
      transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut', delay }}
    >
      <path
        d="M16 1C17.4 10.6 21.4 14.6 31 16C21.4 17.4 17.4 21.4 16 31C14.6 21.4 10.6 17.4 1 16C10.6 14.6 14.6 10.6 16 1Z"
        fill="currentColor"
      />
    </motion.svg>
  );
}

/**
 * Starburst berputar pelan
 */
export function StarburstDoodle({ className = 'w-10 h-10 text-butter' }) {
  return (
    <motion.svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={className}
      animate={{ rotate: 360 }}
      transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
    >
      <path
        d="M20 2L23.2 12.2L32.7 7.3L27.8 16.8L38 20L27.8 23.2L32.7 32.7L23.2 27.8L20 38L16.8 27.8L7.3 32.7L12.2 23.2L2 20L12.2 16.8L7.3 7.3L16.8 12.2L20 2Z"
        fill="currentColor"
        stroke="#231F20"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </motion.svg>
  );
}

/**
 * Efek Drag-Select / Copy Area — dijalankan SEKALI SAJA saat pertama muncul (tidak loop).
 */
export function DragSelectReveal({
  children,
  delay = 0.2,
  badgeText = 'Ctrl+C · Salin',
  highlightClass = 'bg-butter/60',
  className = '',
}) {
  return (
    <span className={`relative inline-block ${className}`}>
      <motion.span
        aria-hidden="true"
        initial={{ width: '0%', opacity: 0 }}
        animate={{
          width: ['0%', '104%', '104%', '104%'],
          opacity: [0, 1, 1, 0],
        }}
        transition={{
          duration: 1.4,
          delay,
          times: [0, 0.52, 0.82, 1],
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`pointer-events-none absolute -inset-y-1 -left-2 z-0 rounded-lg border-2 border-dashed border-terracotta ${highlightClass}`}
      >
        <span className="absolute -left-1.5 -top-1.5 h-2.5 w-2.5 rounded-sm border border-terracotta bg-paper" />
        <span className="absolute -right-1.5 -top-1.5 h-2.5 w-2.5 rounded-sm border border-terracotta bg-paper" />
        <span className="absolute -bottom-1.5 -left-1.5 h-2.5 w-2.5 rounded-sm border border-terracotta bg-paper" />
        <span className="absolute -bottom-1.5 -right-1.5 h-2.5 w-2.5 rounded-sm border border-terracotta bg-paper" />
      </motion.span>

      <motion.span
        aria-hidden="true"
        initial={{ left: '0%', top: '12%', opacity: 0, scale: 0.9 }}
        animate={{
          left: ['0%', '100%', '100%'],
          top: ['12%', '86%', '86%'],
          opacity: [0, 1, 1, 0],
          scale: [0.9, 1, 0.95, 0.85],
        }}
        transition={{
          duration: 1.4,
          delay,
          times: [0, 0.52, 0.82, 1],
          ease: [0.22, 1, 0.36, 1],
        }}
        className="pointer-events-none absolute z-30 -ml-1 -mt-1 drop-shadow-md"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path
            d="M4 3L10.5 20L13.4 13.4L20 10.5L4 3Z"
            fill="#231F20"
            stroke="#FFFDF9"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      </motion.span>

      <motion.span
        aria-hidden="true"
        initial={{ opacity: 0, y: 8, scale: 0.75 }}
        animate={{
          opacity: [0, 0, 1, 1, 0],
          y: [8, 8, -6, -6, -14],
          scale: [0.75, 0.75, 1.04, 1, 0.9],
        }}
        transition={{
          duration: 1.6,
          delay,
          times: [0, 0.45, 0.58, 0.84, 1],
          ease: 'easeOut',
        }}
        className="pointer-events-none absolute -right-2 -top-7 z-30 whitespace-nowrap rounded-full border border-espresso/20 bg-espresso px-2.5 py-0.5 font-sans text-[11px] font-bold text-butter shadow-sm"
      >
        {badgeText}
      </motion.span>

      <motion.span
        initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 0.25 }}
        animate={{ clipPath: 'inset(0 0% 0 0)', opacity: 1 }}
        transition={{
          duration: 0.75,
          delay: delay + 0.05,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative z-10 inline-block"
      >
        {children}
      </motion.span>
    </span>
  );
}

export function CategoryMarquee() {
  const items = PORTFOLIO_DATA.marqueeItems;
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      aria-label="Sorotan foto wisuda Analog.Ijat"
      className="relative overflow-hidden border-y border-line bg-butter-soft py-3.5"
    >
      <div className="marquee-track flex w-max animate-marquee items-center">
        {repeated.map((label, index) => (
          <div
            key={`${label}-${index}`}
            className="flex shrink-0 items-center gap-6 px-4 font-sans text-xs font-extrabold uppercase tracking-[0.16em] text-espresso sm:text-sm"
          >
            <span>{label}</span>
            <span
              aria-hidden="true"
              className="inline-block h-2 w-2 rounded-full bg-terracotta"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ShutterFlashOverlay({ flashKey }) {
  return (
    <AnimatePresence>
      {flashKey > 0 && (
        <motion.div
          key={flashKey}
          aria-hidden="true"
          initial={{ opacity: 0.32 }}
          animate={{ opacity: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.26, ease: 'easeOut' }}
          className="pointer-events-none fixed inset-0 z-[80] flex items-center justify-center bg-paper"
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0.85 }}
            animate={{ scale: 1.15, opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="flex h-14 w-14 items-center justify-center rounded-full border border-espresso/20 bg-butter/90 text-espresso"
          >
            <Camera className="h-6 w-6" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
