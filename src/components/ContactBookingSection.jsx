import { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Phone,
  Copy,
  Mail,
  Instagram,
  ArrowUp,
  ExternalLink,
} from 'lucide-react';
import { PORTFOLIO_DATA, createWhatsAppLink } from '../data/portfolioData';
import {
  GraduationCapSvg,
  DiplomaScrollSvg,
  RetroCameraSvg,
  SparkleDoodle,
  StarburstDoodle,
} from './Decorations';

const MONTHS_ID = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

const PACKAGE_OPTIONS = [
  'Sesi Pagi Sebelum Wisuda (200K)',
  'Pagi - Siang Setelah Wisuda (350K)',
  'FullDay (500K)',
  'Booking Custom Wisuda',
];

export default function ContactBookingSection({
  preselectedPackage,
  onCopySuccess,
  onNavigate,
}) {
  const now = new Date();
  const [calYear, setCalYear] = useState(now.getFullYear());
  const [calMonth, setCalMonth] = useState(now.getMonth());
  const [selectedDay, setSelectedDay] = useState(null);

  const [packageChoice, setPackageChoice] = useState(PACKAGE_OPTIONS[1]);
  const [clientName, setClientName] = useState('');
  const [campusLocation, setCampusLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState({});
  const [submittedSummary, setSubmittedSummary] = useState(null);
  const [copiedKey, setCopiedKey] = useState(null);

  useEffect(() => {
    if (preselectedPackage) {
      setPackageChoice(preselectedPackage);
      setSubmittedSummary(null);
    }
  }, [preselectedPackage]);

  const calendarCells = useMemo(() => {
    const firstDayIndex = (new Date(calYear, calMonth, 1).getDay() + 6) % 7;
    const totalDays = new Date(calYear, calMonth + 1, 0).getDate();
    const cells = Array(firstDayIndex).fill(null);
    for (let d = 1; d <= totalDays; d++) cells.push(d);
    return cells;
  }, [calYear, calMonth]);

  const shiftMonth = (delta) => {
    const next = new Date(calYear, calMonth + delta, 1);
    setCalYear(next.getFullYear());
    setCalMonth(next.getMonth());
    setSelectedDay(null);
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!packageChoice) nextErrors.packageChoice = 'Pilih paket dulu ya';
    if (!clientName.trim()) nextErrors.clientName = 'Isi nama kamu dulu';
    if (!campusLocation.trim()) nextErrors.campusLocation = 'Isi kampus atau lokasi wisudanya';
    if (!selectedDay) nextErrors.selectedDay = 'Pilih tanggal di kalender sebelah ya';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const dateText = `${selectedDay} ${MONTHS_ID[calMonth]} ${calYear}`;
    const waText = [
      `Halo Ijat (Analog.Ijat)! Saya mau booking sesi foto wisuda:`,
      `• Nama: ${clientName.trim()}`,
      `• Paket: ${packageChoice}`,
      `• Tanggal: ${dateText}`,
      `• Kampus / Lokasi: ${campusLocation.trim()}`,
      notes.trim() ? `• Catatan / Request Custom: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    const waUrl = createWhatsAppLink(waText);
    setSubmittedSummary({ dateText, waUrl });
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopy = async (key, text, label) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const temp = document.createElement('textarea');
        temp.value = text;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      setCopiedKey(key);
      onCopySuccess?.(`${label} tersalin: ${text}`);
      setTimeout(() => {
        setCopiedKey((curr) => (curr === key ? null : curr));
      }, 2400);
    } catch {
      onCopySuccess?.(`Salin manual: ${text}`);
    }
  };

  return (
    <>
      <section
        id="kontak"
        className="relative overflow-hidden border-t border-line bg-cream px-4 py-16 sm:px-6 sm:py-24"
      >
        {/* Elemen Dekoratif Ramai & Beranimasi di Bagian Kontak */}
        <motion.div
          aria-hidden="true"
          animate={{ y: [0, -16, 0], rotate: [-12, 14, -12] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute right-6 top-12 hidden select-none xl:block"
        >
          <GraduationCapSvg className="h-14 w-14 drop-shadow-sm" />
        </motion.div>

        <motion.div
          aria-hidden="true"
          animate={{ y: [0, 14, 0], rotate: [10, -10, 10] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          className="pointer-events-none absolute left-5 top-24 hidden select-none xl:block"
        >
          <RetroCameraSvg className="h-12 w-14 drop-shadow-sm" />
        </motion.div>

        <motion.div
          aria-hidden="true"
          animate={{ y: [0, -14, 0], rotate: [8, -12, 8] }}
          transition={{ duration: 5.0, repeat: Infinity, ease: 'easeInOut', delay: 0.9 }}
          className="pointer-events-none absolute bottom-16 right-8 hidden select-none xl:block"
        >
          <DiplomaScrollSvg className="h-14 w-14 opacity-90 drop-shadow-sm" />
        </motion.div>

        <div className="relative z-10 mx-auto max-w-6xl">
          {/* Booking Form (Wisuda & Custom) + Kalender Interaktif */}
          <div className="grid gap-12 md:grid-cols-2 md:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
            >
              <p className="label-mono text-terracotta">Booking Wisuda &amp; Custom</p>
              <h2 className="mt-2 font-display text-3xl font-bold italic leading-[1.15] text-espresso sm:text-4xl">
                Amankan tanggal wisudamu
              </h2>
              <p className="mt-2.5 max-w-md font-sans text-sm font-medium leading-relaxed text-cocoa sm:text-base">
                Pilih paket standar atau <strong>Booking Custom Wisuda</strong>, tentukan
                tanggalnya di kalender, lalu kirim langsung ke WhatsApp saya.
              </p>

              {submittedSummary ? (
                <div className="mt-8 rounded-2xl border border-espresso/15 bg-paper p-6 shadow-editorial">
                  <p className="label-mono text-sage">Siap dikirim ke WhatsApp</p>
                  <p className="mt-2 font-display text-2xl font-bold italic text-espresso">
                    Sip, makasih {clientName.trim()}!
                  </p>
                  <p className="mt-2 font-sans text-sm font-medium leading-relaxed text-cocoa">
                    Detail <strong>{packageChoice}</strong> tanggal{' '}
                    <strong>{submittedSummary.dateText}</strong> di{' '}
                    <strong>{campusLocation.trim()}</strong> sudah siap dikirim.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href={submittedSummary.waUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3 font-sans text-sm font-bold text-paper transition hover:bg-espresso"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Buka WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedSummary(null)}
                      className="rounded-full border border-espresso/20 px-5 py-3 font-sans text-sm font-bold text-espresso transition hover:bg-butter-soft"
                    >
                      Ubah Data
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} noValidate className="mt-8 space-y-6">
                  <div>
                    <label htmlFor="bk-pkg" className="label-mono block">
                      Pilihan Paket
                    </label>
                    <select
                      id="bk-pkg"
                      value={packageChoice}
                      onChange={(e) => setPackageChoice(e.target.value)}
                      className="editorial-field mt-1.5 cursor-pointer"
                    >
                      {PACKAGE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-paper text-espresso">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="bk-name" className="label-mono block">
                        Nama Kamu
                      </label>
                      <input
                        id="bk-name"
                        type="text"
                        placeholder="Misal: Aulia"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        className="editorial-field mt-1.5"
                      />
                      {errors.clientName && (
                        <p className="mt-1 font-sans text-xs font-bold text-terracotta">
                          {errors.clientName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="bk-campus" className="label-mono block">
                        Kampus / Lokasi
                      </label>
                      <input
                        id="bk-campus"
                        type="text"
                        placeholder="Misal: UPN / UNESA / UNAIR"
                        value={campusLocation}
                        onChange={(e) => setCampusLocation(e.target.value)}
                        className="editorial-field mt-1.5"
                      />
                      {errors.campusLocation && (
                        <p className="mt-1 font-sans text-xs font-bold text-terracotta">
                          {errors.campusLocation}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="bk-notes" className="label-mono block">
                      Catatan / Request Custom (Opsional)
                    </label>
                    <input
                      id="bk-notes"
                      type="text"
                      placeholder="Misal: Bareng keluarga & 4 sahabat, atau jam custom sore"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="editorial-field mt-1.5"
                    />
                  </div>

                  {errors.selectedDay && (
                    <p className="font-sans text-xs font-bold text-terracotta">
                      → {errors.selectedDay}
                    </p>
                  )}

                  <motion.button
                    type="submit"
                    whileHover={{ y: -2, scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    className="inline-flex items-center gap-2.5 rounded-full bg-terracotta px-8 py-3.5 font-sans text-sm font-bold text-paper shadow-editorial transition-colors hover:bg-espresso"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Kirim Booking via WhatsApp</span>
                  </motion.button>
                </form>
              )}
            </motion.div>

            {/* Kalender Ketersediaan Interaktif */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="rounded-3xl border border-line bg-paper p-6 shadow-editorial sm:p-7 md:self-start"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-2xl font-bold italic text-espresso">
                    Pilih Tanggal
                  </h3>
                  <p className="mt-0.5 font-sans text-xs font-bold uppercase tracking-wider text-cocoa">
                    {MONTHS_ID[calMonth]} {calYear}
                  </p>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => shiftMonth(-1)}
                    aria-label="Bulan sebelumnya"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-cream text-espresso transition hover:bg-butter-soft"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => shiftMonth(1)}
                    aria-label="Bulan berikutnya"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-cream text-espresso transition hover:bg-butter-soft"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-7 border-b border-line pb-2.5">
                {['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map((day) => (
                  <span key={day} className="text-center font-sans text-xs font-bold text-cocoa">
                    {day}
                  </span>
                ))}
              </div>

              <div className="mt-2.5 grid grid-cols-7 gap-1.5">
                {calendarCells.map((day, idx) =>
                  day === null ? (
                    <span key={`empty-${idx}`} />
                  ) : (
                    <motion.button
                      key={day}
                      type="button"
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.92 }}
                      onClick={() => {
                        setSelectedDay(day);
                        setErrors((prev) => ({ ...prev, selectedDay: undefined }));
                      }}
                      className={`aspect-square rounded-lg border font-sans text-xs font-bold transition-colors ${
                        selectedDay === day
                          ? 'border-terracotta bg-terracotta text-paper shadow-sm'
                          : 'border-transparent text-espresso hover:border-terracotta/60 hover:bg-butter-soft'
                      }`}
                    >
                      {day}
                    </motion.button>
                  )
                )}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                <span className="flex items-center gap-2 font-sans text-xs font-semibold text-cocoa">
                  <span className="inline-block h-2.5 w-2.5 rounded-full bg-sage" />
                  <span>Semua hari tersedia untuk booking</span>
                </span>

                {selectedDay && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-butter px-3 py-1 font-sans text-xs font-bold text-espresso">
                    <Check className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                    <span>
                      {selectedDay} {MONTHS_ID[calMonth]}
                    </span>
                  </span>
                )}
              </div>
            </motion.div>
          </div>

          {/* Kontak Langsung */}
          <div className="mt-14 border-t border-line pt-12">
            <div className="mb-6 flex items-center gap-2.5">
              <p className="label-mono text-terracotta">Kontak Langsung</p>
              <SparkleDoodle className="h-5 w-5 text-terracotta" delay={0.4} />
              <StarburstDoodle className="h-6 w-6 text-butter" />
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {/* WhatsApp & Telepon */}
              <div className="rounded-3xl border border-espresso/15 bg-sage-soft/75 p-6 shadow-soft">
                <span className="label-mono">WhatsApp &amp; Telepon</span>
                <p className="mt-1.5 font-display text-2xl font-bold text-espresso">
                  {PORTFOLIO_DATA.contact.phoneDisplay}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <a
                    href={createWhatsAppLink(
                      'Halo Ijat (Analog.Ijat), saya mau tanya jadwal foto wisuda dong!'
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-terracotta px-4 py-2.5 font-sans text-xs font-bold text-paper shadow-sm transition hover:bg-espresso"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href={PORTFOLIO_DATA.contact.phoneTel}
                    className="inline-flex items-center gap-1.5 rounded-full border border-espresso/20 bg-paper px-4 py-2.5 font-sans text-xs font-bold text-espresso transition hover:bg-butter"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Telepon</span>
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy('phone', PORTFOLIO_DATA.contact.phoneDisplay, 'Nomor')
                    }
                    className={`inline-flex items-center gap-1.5 rounded-full border border-espresso/20 px-4 py-2.5 font-sans text-xs font-bold transition ${
                      copiedKey === 'phone'
                        ? 'bg-sage text-paper'
                        : 'bg-butter text-espresso hover:bg-peach-soft'
                    }`}
                  >
                    {copiedKey === 'phone' ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Salin</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Email */}
              <div className="rounded-3xl border border-espresso/15 bg-butter-soft/85 p-6 shadow-soft">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="label-mono">Email</span>
                  {PORTFOLIO_DATA.contact.isEmailPlaceholder && (
                    <span className="rounded-full bg-paper px-2.5 py-0.5 font-sans text-[11px] font-semibold text-cocoa">
                      Placeholder
                    </span>
                  )}
                </div>
                <a
                  href={`mailto:${PORTFOLIO_DATA.contact.email}?subject=Tanya%20Foto%20Wisuda%20Analog.Ijat`}
                  className="mt-1.5 block break-all font-display text-lg font-bold text-espresso underline-offset-4 transition hover:text-terracotta hover:underline sm:text-xl"
                >
                  {PORTFOLIO_DATA.contact.email}
                </a>
                <div className="mt-5 flex flex-wrap gap-2">
                  <a
                    href={`mailto:${PORTFOLIO_DATA.contact.email}?subject=Tanya%20Foto%20Wisuda%20Analog.Ijat`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-espresso/20 bg-paper px-4 py-2.5 font-sans text-xs font-bold text-espresso transition hover:bg-peach-soft"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Kirim Email</span>
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy('email', PORTFOLIO_DATA.contact.email, 'Email')
                    }
                    className={`inline-flex items-center gap-1.5 rounded-full border border-espresso/20 px-4 py-2.5 font-sans text-xs font-bold transition ${
                      copiedKey === 'email'
                        ? 'bg-sage text-paper'
                        : 'bg-butter text-espresso hover:bg-peach-soft'
                    }`}
                  >
                    {copiedKey === 'email' ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Salin Email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Instagram */}
              <div className="rounded-3xl border border-espresso/15 bg-peach-soft/80 p-6 shadow-soft">
                <span className="label-mono">Instagram</span>
                <p className="mt-1.5 font-display text-2xl font-bold italic text-espresso">
                  {PORTFOLIO_DATA.contact.instagramHandle}
                </p>
                <p className="mt-1 font-sans text-xs font-medium text-cocoa">
                  Lihat update foto wisuda terbaru di Instagram.
                </p>
                <div className="mt-4">
                  <a
                    href={PORTFOLIO_DATA.contact.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-espresso px-5 py-2.5 font-sans text-xs font-bold text-paper transition hover:bg-terracotta"
                  >
                    <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Buka Instagram</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Ringkas & Santai (Tanpa Linktree) */}
      <footer className="border-t border-line bg-sand/50 px-4 pb-10 pt-10 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="text-center sm:text-left">
            <span className="font-hand text-3xl font-bold text-espresso">
              {PORTFOLIO_DATA.brand.studioName}
            </span>
            <p className="font-sans text-xs font-semibold text-cocoa">
              © {new Date().getFullYear()} {PORTFOLIO_DATA.brand.photographerName} · Foto Wisuda
              &amp; Booking Custom
            </p>
          </div>

          <a
            href="#profil"
            onClick={(e) => {
              e.preventDefault();
              onNavigate?.('profil');
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-espresso/20 bg-paper px-4 py-2 font-sans text-xs font-bold text-espresso transition hover:bg-butter"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Ke Atas</span>
          </a>
        </div>
      </footer>
    </>
  );
}
