import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import PrintImage from './PrintImage';

const FOCUS_TONES = {
  butter: 'bg-butter-soft border-espresso/15',
  peach: 'bg-peach-soft border-espresso/15',
  sage: 'bg-sage-soft border-espresso/15',
  terracotta: 'bg-[#FBE4DC] border-espresso/15',
};

export default function CraftSection({ onOpenLightbox, onJumpSeries }) {
  return (
    <section
      id="proses"
      className="relative border-t border-line bg-sand/55 px-5 py-20 md:px-10 md:py-28"
    >
      <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-2 md:gap-20">
        {/* Left Column: 4 Casual Roman Steps + 4 Focus Cards */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <p className="label-mono text-terracotta">Alur Sesi Foto</p>

          <h2 className="mt-3 font-display text-3xl font-bold italic leading-[1.15] text-espresso sm:text-4xl md:text-5xl">
            Biar pas foto tetap santai &amp; seru
          </h2>

          <p className="mt-4 max-w-lg font-sans text-sm font-medium leading-relaxed text-cocoa sm:text-base">
            Nggak perlu canggung di depan kamera. Dari awal diskusi sampai hasil foto dikirim,
            semuanya kita bikin enak dan nggak ribet.
          </p>

          <ol className="mt-8">
            {PORTFOLIO_DATA.craftSteps.map((step, idx) => (
              <motion.li
                key={step.numeral}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                className="grid grid-cols-[2.5rem_1fr] gap-4 border-t border-line py-5 last:border-b"
              >
                <span className="pt-1 font-mono text-xs font-bold tracking-[0.2em] text-terracotta">
                  {step.numeral}
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold italic leading-snug text-espresso">
                    {step.title}
                  </h3>
                  <p className="mt-1 font-sans text-sm font-medium leading-relaxed text-cocoa">
                    {step.desc}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>

          {/* 4 Focus Categories */}
          <div className="mt-9">
            <p className="label-mono mb-3">Bidang Foto</p>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {PORTFOLIO_DATA.focusCards.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onJumpSeries?.(cat.targetSeries)}
                  className={`rounded-xl border px-3.5 py-3 text-left transition hover:-translate-y-0.5 hover:border-espresso/40 ${
                    FOCUS_TONES[cat.tone] || FOCUS_TONES.butter
                  }`}
                >
                  <span className="block font-display text-lg font-bold italic leading-snug text-espresso">
                    {cat.title}
                  </span>
                  <span className="mt-0.5 block font-sans text-xs font-semibold text-cocoa">
                    {cat.badge}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Column: Sticky Editorial Feature Print */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="md:sticky md:top-24 md:self-start"
        >
          <PrintImage
            src={PORTFOLIO_DATA.brand.craftFeatureImage}
            alt={PORTFOLIO_DATA.brand.craftFeatureAlt}
            note="Angkat topi bareng · cahaya sore"
            tag="Wisuda"
            tone="butter"
            onOpenLightbox={onOpenLightbox}
          />
          <p className="mt-3 font-sans text-xs font-semibold text-cocoa">
            Tip: Tahan foto 1 detik untuk efek cuci film, atau klik untuk perbesar.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
