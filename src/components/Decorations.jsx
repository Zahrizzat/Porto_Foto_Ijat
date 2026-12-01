import { motion, AnimatePresence } from 'framer-motion';
import { Camera } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export function CategoryMarquee() {
  const items = PORTFOLIO_DATA.marqueeItems;
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      aria-label="Kategori fotografi Analog.Ijat"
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
              className="inline-block h-1.5 w-1.5 rounded-full bg-terracotta"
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
          initial={{ opacity: 0.36 }}
          animate={{ opacity: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
          className="pointer-events-none fixed inset-0 z-[70] flex items-center justify-center bg-paper"
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0.85 }}
            animate={{ scale: 1.15, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="flex h-14 w-14 items-center justify-center rounded-full border border-espresso/20 bg-butter/85 text-espresso"
          >
            <Camera className="h-6 w-6" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
