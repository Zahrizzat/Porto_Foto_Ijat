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
  Link2,
  ArrowUp,
  ExternalLink,
} from 'lucide-react';
import { PORTFOLIO_DATA, createWhatsAppLink } from '../data/portfolioData';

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
  'Foto Lainnya (Jalanan / Hewan / Olahraga)',
];

const BUSY_DAYS_BY_MONTH = {
  0: new Set([4, 11, 18, 25]),
  1: new Set([7, 14, 21]),
  2: new Set([6, 15, 22, 28]),
  3: new Set([5, 12, 19]),
  4: new Set([3, 10, 17, 24]),
  5: new Set([6, 13, 20, 27]),
  6: new Set([4, 11, 18]),
  7: new Set([8, 15, 22, 29]),
  8: new Set([5, 12, 19, 26]),
  9: new Set([3, 10, 17, 24]),
  10: new Set([7, 14, 21, 28]),
  11: new Set([5, 12, 19, 26]),
};

export default function BookingContactSection({ preselectedPackage, onCopySuccess }) {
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

  const busyDays = BUSY_DAYS_BY_MONTH[calMonth] || new Set();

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
    if (!campusLocation.trim()) nextErrors.campusLocation = 'Isi kampus atau lokasi fotonya';
    if (!selectedDay) nextErrors.selectedDay = 'Pilih tanggal di kalender sebelah ya';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const dateText = `${selectedDay} ${MONTHS_ID[calMonth]} ${calYear}`;
    const waText = [
      `Halo Ijat (Analog.Ijat)! Saya mau booking sesi foto:`,
      `• Nama: ${clientName.trim()}`,
      `• Paket: ${packageChoice}`,
      `• Tanggal: ${dateText}`,
      `• Kampus / Lokasi: ${campusLocation.trim()}`,
      notes.trim() ? `• Catatan: ${notes.trim()}` : null,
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
        className="border-t border-line bg-sand px-5 py-20 md:px-10 md:py-28"
      >
        <div className="mx-auto max-w-7xl">
          {/* Odette-Ferro-Style 2-Column Booking Form + Live Calendar */}
          <div className="grid gap-14 md:grid-cols-2 md:gap-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
            >
              <p className="label-mono text-terracotta">Booking &amp; Jadwal</p>
              <h2 className="mt-2 font-display text-3xl font-bold italic leading-[1.15] text-espresso sm:text-4xl md:text-5xl">
                Yuk amankan tanggalmu
              </h2>
              <p className="mt-3 max-w-md font-sans text-sm font-medium leading-relaxed text-cocoa sm:text-base">
                Pilih paket dan tanggal di kalender sebelah, lalu klik kirim biar langsung masuk
                ke WhatsApp saya.
              </p>

              {submittedSummary ? (
                <div className="mt-9 rounded-2xl border border-espresso/15 bg-paper p-7 shadow-editorial">
                  <p className="label-mono text-sage">Siap dikirim ke WhatsApp</p>
                  <p className="mt-3 font-display text-2xl font-bold italic text-espresso">
                    Sip, makasih {clientName.trim()}!
                  </p>
                  <p className="mt-2 font-sans text-sm font-medium leading-relaxed text-cocoa">
                    Detail untuk <strong>{packageChoice}</strong> tanggal{' '}
                    <strong>{submittedSummary.dateText}</strong> di{' '}
                    <strong>{campusLocation.trim()}</strong> sudah siap dikirim.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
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
                <form onSubmit={handleBookingSubmit} noValidate className="mt-9 space-y-6">
                  <div>
                    <label htmlFor="bk-pkg" className="label-mono block">
                      Paket Sesi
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
                      Catatan Tambahan (Opsional)
                    </label>
                    <input
                      id="bk-notes"
                      type="text"
                      placeholder="Misal: Bareng keluarga & 3 teman"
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

            {/* Interactive Availability Calendar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl border border-line bg-paper p-6 shadow-editorial sm:p-8 md:self-start"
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
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-cream text-espresso transition hover:border-terracotta hover:bg-butter-soft"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => shiftMonth(1)}
                    aria-label="Bulan berikutnya"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-cream text-espresso transition hover:border-terracotta hover:bg-butter-soft"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-7 border-b border-line pb-2.5">
                {['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map((day) => (
                  <span
                    key={day}
                    className="text-center font-sans text-xs font-bold text-cocoa"
                  >
                    {day}
                  </span>
                ))}
              </div>

              <div className="mt-2.5 grid grid-cols-7 gap-1.5">
                {calendarCells.map((day, idx) =>
                  day === null ? (
                    <span key={`empty-${idx}`} />
                  ) : (
                    <button
                      key={day}
                      type="button"
                      disabled={busyDays.has(day)}
                      onClick={() => {
                        setSelectedDay(day);
                        setErrors((prev) => ({ ...prev, selectedDay: undefined }));
                      }}
                      className={`aspect-square rounded-lg border font-sans text-xs font-bold transition-all ${
                        busyDays.has(day)
                          ? 'cursor-not-allowed border-transparent bg-sand/55 text-muted/45 line-through'
                          : selectedDay === day
                            ? 'border-terracotta bg-terracotta text-paper shadow-sm'
                            : 'border-transparent text-espresso hover:border-terracotta/60 hover:bg-butter-soft'
                      }`}
                    >
                      {day}
                    </button>
                  )
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1.5 font-sans text-xs font-semibold text-cocoa">
                    <span className="inline-block h-2.5 w-2.5 rounded-sm border border-espresso/40 bg-paper" />
                    Tersedia
                  </span>
                  <span className="flex items-center gap-1.5 font-sans text-xs font-semibold text-muted">
                    <span className="inline-block h-2.5 w-2.5 rounded-sm bg-sand" />
                    Terisi
                  </span>
                </div>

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

          {/* Direct Contact & Social Cards */}
          <div className="mt-16 border-t border-line pt-12">
            <p className="label-mono mb-6 text-terracotta">Kontak Langsung</p>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {/* WhatsApp & Phone */}
              <div className="rounded-2xl border border-line bg-paper p-5 shadow-soft">
                <span className="label-mono">WhatsApp &amp; Telepon</span>
                <p className="mt-1.5 font-display text-2xl font-bold text-espresso">
                  {PORTFOLIO_DATA.contact.phoneDisplay}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a
                    href={createWhatsAppLink(
                      'Halo Ijat (Analog.Ijat), saya mau tanya jadwal foto dong!'
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-sage px-4 py-2 font-sans text-xs font-bold text-paper transition hover:bg-espresso"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href={PORTFOLIO_DATA.contact.phoneTel}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-cream px-4 py-2 font-sans text-xs font-bold text-espresso transition hover:bg-butter-soft"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Telepon</span>
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy('phone', PORTFOLIO_DATA.contact.phoneDisplay, 'Nomor')
                    }
                    className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 font-sans text-xs font-bold transition ${
                      copiedKey === 'phone'
                        ? 'border-sage bg-sage-soft text-espresso'
                        : 'border-line bg-butter-soft text-espresso hover:bg-butter'
                    }`}
                  >
                    {copiedKey === 'phone' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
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
              <div className="rounded-2xl border border-line bg-paper p-5 shadow-soft">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="label-mono">Email</span>
                  {PORTFOLIO_DATA.contact.isEmailPlaceholder && (
                    <span className="rounded-full bg-cream px-2.5 py-0.5 font-sans text-[11px] font-semibold text-cocoa">
                      Placeholder
                    </span>
                  )}
                </div>
                <a
                  href={`mailto:${PORTFOLIO_DATA.contact.email}?subject=Halo%20Analog.Ijat`}
                  className="mt-1.5 block break-all font-display text-lg font-bold text-espresso underline-offset-4 transition hover:text-terracotta hover:underline sm:text-xl"
                >
                  {PORTFOLIO_DATA.contact.email}
                </a>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a
                    href={`mailto:${PORTFOLIO_DATA.contact.email}?subject=Halo%20Analog.Ijat`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-cream px-4 py-2 font-sans text-xs font-bold text-espresso transition hover:bg-peach-soft"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Kirim Email</span>
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy('email', PORTFOLIO_DATA.contact.email, 'Email')
                    }
                    className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 font-sans text-xs font-bold transition ${
                      copiedKey === 'email'
                        ? 'border-sage bg-sage-soft text-espresso'
                        : 'border-line bg-butter-soft text-espresso hover:bg-butter'
                    }`}
                  >
                    {copiedKey === 'email' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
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

              {/* Instagram & Linktree */}
              <div className="rounded-2xl border border-line bg-paper p-5 shadow-soft">
                <span className="label-mono">Instagram &amp; Linktree</span>
                <p className="mt-1.5 font-display text-2xl font-bold italic text-espresso">
                  {PORTFOLIO_DATA.contact.instagramHandle}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a
                    href={PORTFOLIO_DATA.contact.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-terracotta px-4 py-2 font-sans text-xs font-bold text-paper transition hover:bg-espresso"
                  >
                    <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Instagram</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                  <a
                    href={PORTFOLIO_DATA.contact.linktreeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-cream px-4 py-2 font-sans text-xs font-bold text-espresso transition hover:bg-butter-soft"
                  >
                    <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Linktree</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Odette-Ferro-Inspired 3-Column Editorial Footer */}
      <footer className="border-t border-line bg-cream px-5 pb-10 pt-14 md:px-10 md:pt-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <p className="font-hand text-5xl font-bold leading-none text-espresso">
                {PORTFOLIO_DATA.brand.studioName}
              </p>
              <p className="mt-3 max-w-xs font-sans text-sm font-medium leading-relaxed text-cocoa">
                {PORTFOLIO_DATA.brand.photographerName}. Motret wisuda, jalanan, hewan, dan
                olahraga.
              </p>
            </div>

            <div className="space-y-2.5 font-sans text-sm font-semibold text-cocoa">
              <p className="label-mono mb-3">Kontak</p>
              <a
                href={PORTFOLIO_DATA.contact.phoneTel}
                className="flex items-center gap-2 transition hover:text-terracotta"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{PORTFOLIO_DATA.contact.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${PORTFOLIO_DATA.contact.email}`}
                className="flex items-center gap-2 transition hover:text-terracotta"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{PORTFOLIO_DATA.contact.email}</span>
              </a>
              <a
                href={PORTFOLIO_DATA.contact.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 transition hover:text-terracotta"
              >
                <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{PORTFOLIO_DATA.contact.instagramHandle}</span>
              </a>
            </div>

            <div className="space-y-3 font-sans text-sm font-medium text-cocoa md:text-right">
              <p className="label-mono">Catatan</p>
              <p>Buat saya, setiap jepretan punya ceritanya sendiri.</p>
              <div className="pt-1 md:flex md:justify-end">
                <a
                  href="#profil"
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-4 py-1.5 font-sans text-xs font-bold text-espresso transition hover:bg-butter-soft"
                >
                  <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ke Atas</span>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6 font-sans text-xs font-semibold text-muted">
            <span>
              © {new Date().getFullYear()} {PORTFOLIO_DATA.brand.studioName} —{' '}
              {PORTFOLIO_DATA.brand.photographerName}
            </span>
            <span>Wisuda · Jalanan · Hewan · Olahraga</span>
          </div>
        </div>
      </footer>
    </>
  );
}
