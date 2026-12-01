import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Download, ExternalLink, Eye, EyeOff, X, Maximize2 } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import PortfolioImage from './PortfolioImage';

const CARD_TONES = {
  butter: 'bg-butter-soft',
  peach: 'bg-peach-soft',
  sage: 'bg-sage-soft',
  terracotta: 'bg-[#FBE4DC]',
};

export default function KaryaSection({
  activeCategory,
  onChangeCategory,
  onShutterSnap,
}) {
  const [showPdfPreview, setShowPdfPreview] = useState(false);
  const [lightboxItem, setLightboxItem] = useState(null);

  const items =
    activeCategory === 'semua'
      ? PORTFOLIO_DATA.galleryItems
      : PORTFOLIO_DATA.galleryItems.filter((item) => item.category === activeCategory);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const openPhoto = (item) => {
    if (onShutterSnap) onShutterSnap();
    setLightboxItem(item);
  };

  return (
    <section
      id="karya"
      className="relative border-t border-line bg-cream py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end"
        >
          <div>
            <h2 className="font-display text-3xl font-bold leading-tight text-espresso sm:text-4xl">
              Karya &amp; Fokus Foto
            </h2>
            <p className="mt-2 font-sans text-sm font-medium text-cocoa sm:text-base">
              Pilih kategori di bawah buat lihat hasil jepretannya.
            </p>
          </div>

          {/* Filter Tabs */}
          <div role="tablist" aria-label="Filter kategori karya" className="flex flex-wrap gap-2">
            {PORTFOLIO_DATA.categories.map((cat) => {
              const selected = activeCategory === cat.id;
              return (
                <motion.button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => onChangeCategory(cat.id)}
                  className={`relative rounded-full px-4 py-2 font-sans text-sm transition-colors ${
                    selected
                      ? 'font-bold text-espresso'
                      : 'border border-espresso/15 bg-paper font-semibold text-cocoa hover:bg-sand hover:text-espresso'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="karya-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 26 }}
                      className="absolute inset-0 -z-10 rounded-full border border-espresso/20 bg-butter shadow-sm"
                    />
                  )}
                  {cat.label}
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* 4 Category Focus Cards */}
        <div className="mb-10 grid grid-cols-2 gap-3.5 lg:grid-cols-4">
          {PORTFOLIO_DATA.focusCards.map((card, idx) => {
            const isCurrent = activeCategory === card.id;
            return (
              <motion.button
                key={card.id}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20, delay: idx * 0.05 }}
                onClick={() => onChangeCategory(card.id)}
                className={`rounded-2xl border p-4 text-left transition ${
                  CARD_TONES[card.tone] || CARD_TONES.butter
                } ${
                  isCurrent
                    ? 'border-espresso ring-2 ring-terracotta/50'
                    : 'border-espresso/15 hover:border-espresso/40'
                }`}
              >
                <p className="font-display text-xl font-bold text-espresso">{card.title}</p>
                <p className="mt-1 font-sans text-xs font-medium leading-relaxed text-cocoa sm:text-sm">
                  {card.desc}
                </p>
              </motion.button>
            );
          })}
        </div>

        {/* Clean Polaroid Gallery Grid */}
        <motion.div layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                whileHover={{ y: -6, rotate: -0.8 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="group rounded-2xl border border-espresso/15 bg-paper p-2.5 pb-4 shadow-editorial transition-shadow hover:shadow-polaroid"
              >
                <button
                  type="button"
                  onClick={() => openPhoto(item)}
                  className="block w-full text-left focus:outline-none"
                  aria-label={`Perbesar foto ${item.title}`}
                >
                  <div className="relative overflow-hidden rounded-xl bg-sand">
                    <PortfolioImage
                      src={item.image}
                      alt={item.title}
                      label={item.title}
                      tone={item.tone}
                      compact
                      className="aspect-[4/4.5]"
                      imgClassName="group-hover:scale-105"
                    />
                    <span className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-paper/90 text-espresso shadow-sm transition group-hover:bg-butter">
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2 px-1">
                    <h3 className="font-sans text-sm font-bold text-espresso group-hover:text-terracotta">
                      {item.title}
                    </h3>
                    <span className="shrink-0 rounded-full bg-sand px-2.5 py-0.5 font-sans text-[11px] font-bold text-cocoa">
                      {item.categoryLabel}
                    </span>
                  </div>
                </button>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Clean Local PDF Preview Area (No Canva / No External Links) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ type: 'spring', stiffness: 250, damping: 22 }}
          className="mt-12 rounded-3xl border border-espresso/15 bg-paper p-6 shadow-editorial sm:p-8"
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
                  Lihat langsung versi PDF lengkapnya atau unduh ke HP/laptop.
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
                    <span>Tutup Preview</span>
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

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/70 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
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
                onClick={() => setLightboxItem(null)}
                aria-label="Tutup tampilan foto"
                className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-butter text-espresso shadow-sm transition hover:bg-terracotta hover:text-paper"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="overflow-hidden rounded-xl bg-sand">
                <PortfolioImage
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  label={lightboxItem.title}
                  tone={lightboxItem.tone}
                  className="max-h-[70vh] w-full"
                  imgClassName="object-contain bg-sand"
                />
              </div>

              <div className="mt-3.5 flex items-center justify-between gap-2 px-1">
                <h3 className="font-display text-xl font-bold text-espresso">
                  {lightboxItem.title}
                </h3>
                <span className="rounded-full bg-butter-soft px-3 py-1 font-sans text-xs font-bold text-espresso">
                  {lightboxItem.categoryLabel}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
