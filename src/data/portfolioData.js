/**
 * Pusat data portofolio Analog.Ijat — Zahrizzat Rahimi.
 * Path gambar & PDF menggunakan `asset(...)` agar selalu tampil sempurna
 * di lokal (`/`), GitHub Pages (`/Porto_Foto_Ijat/`), maupun Vercel/Netlify.
 */

const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export const PORTFOLIO_DATA = {
  brand: {
    studioName: 'Analog.Ijat',
    nickName: 'Ijat',
    photographerName: 'Zahrizzat Rahimi',
    headlineWords: ['Halo,', 'saya', 'Ijat', '—', 'Analog.Ijat'],
    bio: 'Suka motret momen-momen seru—mulai dari wisuda, jalanan, hewan, sampai olahraga. Buat saya, setiap jepretan punya ceritanya sendiri.',
    craftFeatureImage: asset('images/wisuda/wisuda-s3-3.jpg'),
    craftFeatureAlt: 'Empat sahabat wisuda mengangkat topi toga bersama dengan ceria',
  },

  navLinks: [
    { id: 'profil', label: 'Profil' },
    { id: 'karya', label: 'Karya' },
    { id: 'harga', label: 'Harga' },
    { id: 'kontak', label: 'Kontak' },
  ],

  marqueeItems: ['WISUDA', 'JALANAN', 'HEWAN', 'OLAHRAGA', 'ANALOG.IJAT'],

  documents: {
    pdfPath: asset('portfolio-analog-ijat.pdf'),
    pdfDownloadName: 'PORTO_Zahrizzat_Rahimi_Analog_Ijat.pdf',
    pdfTitle: 'Portofolio PDF Analog.Ijat',
  },

  contact: {
    phoneDisplay: '0812-3124-1450',
    phoneTel: 'tel:081231241450',
    whatsappBaseUrl: 'https://wa.me/6281231241450',
    // Ganti email placeholder di bawah ini dengan email aktif Anda
    email: 'analog.ijat@email.com',
    isEmailPlaceholder: true,
    instagramHandle: '@analog.ijat',
    instagramUrl: 'https://instagram.com/analog.ijat',
    linktreeDisplay: 'linktr.ee/Analog.Ijat',
    linktreeUrl: 'https://linktr.ee/Analog.Ijat',
  },

  // Kartu polaroid interaktif di halaman Profil (klik untuk ganti foto & efek!)
  heroPolaroids: [
    {
      id: 'ijat-profil',
      src: asset('images/about-portrait.jpg'),
      alt: 'Zahrizzat Rahimi (Ijat) memegang kamera',
      caption: 'Ijat di balik kamera',
      styleLabel: 'Gaya Hangat',
      tone: 'butter',
      filterClass: 'saturate-[1.06] contrast-[1.03]',
      frameClass: 'bg-paper',
      rotate: -2.5,
    },
    {
      id: 'wisuda-seru',
      src: asset('images/wisuda/wisuda-s3-3.jpg'),
      alt: 'Empat sahabat wisuda mengangkat topi toga dengan ceria',
      caption: 'Wisuda seru bareng sahabat!',
      styleLabel: 'Gaya Cerah',
      tone: 'peach',
      filterClass: 'brightness-[1.04] saturate-[1.14]',
      frameClass: 'bg-[#FFFDF4]',
      rotate: 2.2,
    },
    {
      id: 'wisuda-jalan',
      src: asset('images/wisuda/wisuda-s2-2.jpg'),
      alt: 'Wisudawati berjalan santai di koridor kampus',
      caption: 'Jalan santai habis wisuda',
      styleLabel: 'Gaya Film',
      tone: 'sage',
      filterClass: 'sepia-[0.18] contrast-[1.06] saturate-[0.95]',
      frameClass: 'bg-[#FCF8EE]',
      rotate: -1.8,
    },
    {
      id: 'wisuda-keluarga',
      src: asset('images/wisuda/wisuda-s1-3.jpg'),
      alt: 'Foto keluarga wisuda duduk ceria di tangga',
      caption: 'Momen akrab bareng keluarga',
      styleLabel: 'Gaya Klasik B&W',
      tone: 'terracotta',
      filterClass: 'grayscale contrast-[1.12]',
      frameClass: 'bg-[#F8F6F2]',
      rotate: 2.8,
    },
  ],

  // 4 Seri Horizontal khas Odette Ferro (fokus utama Wisuda + Jalanan, Hewan, Olahraga)
  series: [
    {
      index: '01',
      title: 'Wisuda & Keluarga',
      subtitle: 'Potret solo dan tawa hangat bareng keluarga',
      badge: 'Seri Wisuda 01',
      tone: 'butter',
      summary:
        'Dari potret rapi sebelum acara sampai foto santai bareng orang tua di tangga dan spot klasik.',
      prints: [
        {
          src: asset('images/wisuda/wisuda-s1-1.jpg'),
          alt: 'Potret wisuda solo di depan gedung putih klasik',
          note: 'Potret solo pagi · cahaya natural',
          tag: 'Wisuda Solo',
        },
        {
          src: asset('images/wisuda/wisuda-s1-2.jpg'),
          alt: 'Foto keluarga wisuda bergaya seru di kawasan heritage',
          note: 'Gaya seru bareng keluarga',
          tag: 'Wisuda Keluarga',
        },
        {
          src: asset('images/wisuda/wisuda-s1-3.jpg'),
          alt: 'Keluarga wisuda duduk ceria di tangga',
          note: 'Duduk santai di tangga',
          tag: 'Candid Keluarga',
        },
        {
          src: asset('images/wisuda/wisuda-s1-4.jpg'),
          alt: 'Keluarga bergandengan tangan berjalan di bawah sinar matahari',
          note: 'Jalan bareng kena sinar pagi',
          tag: 'Outdoor',
        },
        {
          src: asset('images/wisuda/wisuda-s1-5.jpg'),
          alt: 'Momen akrab keluarga saat sesi foto wisuda',
          note: 'Tawa lepas di luar ruangan',
          tag: 'Wisuda',
        },
      ],
    },
    {
      index: '02',
      title: 'Selebrasi di Kampus',
      subtitle: 'Momen bebas, rame-rame, dan candid setelah prosesi',
      badge: 'Seri Wisuda 02',
      tone: 'peach',
      summary:
        'Begitu prosesi selesai, waktunya lepas toga, ketawa rame-rame di lapangan, dan jalan santai keliling kampus.',
      prints: [
        {
          src: asset('images/wisuda/wisuda-s2-2.jpg'),
          alt: 'Wisudawati berjalan santai menyibakkan toga di koridor kampus',
          note: 'Langkah santai habis prosesi',
          tag: 'Wisuda Kampus',
        },
        {
          src: asset('images/wisuda/wisuda-s2-4.jpg'),
          alt: 'Foto grup keluarga besar dan teman merayakan wisuda',
          note: 'Rame-rame di lapangan kampus!',
          tag: 'Grup & Keluarga',
        },
        {
          src: asset('images/wisuda/wisuda-s2-5.jpg'),
          alt: 'Keluarga wisuda berpose lucu mengintip dari balik pohon',
          note: 'Pose lucu ngintip di balik pohon',
          tag: 'Pose Seru',
        },
        {
          src: asset('images/wisuda/wisuda-s2-1.jpg'),
          alt: 'Potret formal hangat wisudawati bersama keluarga di depan gedung',
          note: 'Foto rapi di depan gedung',
          tag: 'Formal',
        },
        {
          src: asset('images/wisuda/wisuda-s2-3.jpg'),
          alt: 'Potret wisuda dengan buket bunga dan senyum cerah',
          note: 'Buket bunga & senyum lega',
          tag: 'Wisuda',
        },
      ],
    },
    {
      index: '03',
      title: 'Seru Bareng Sahabat',
      subtitle: 'Golden hour sore, tangga kampus, dan angkat toga',
      badge: 'Seri Wisuda 03',
      tone: 'sage',
      summary:
        'Foto bareng teman seperjuangan paling asyik pas cahaya sore mulai hangat—dari pose kompak sampai angkat topi toga.',
      prints: [
        {
          src: asset('images/wisuda/wisuda-s3-3.jpg'),
          alt: 'Empat sahabat wisuda mengangkat topi toga tinggi-tinggi',
          note: 'Angkat topi bareng! · golden hour',
          tag: 'Wisuda Sahabat',
        },
        {
          src: asset('images/wisuda/wisuda-s3-1.jpg'),
          alt: 'Empat sahabat wisuda berpose kompak di tangga kampus',
          note: 'Kompak di tangga kampus',
          tag: 'Foto Grup',
        },
        {
          src: asset('images/wisuda/wisuda-s3-2.jpg'),
          alt: 'Momen tawa sahabat saat sesi foto wisuda',
          note: 'Ketawa bareng habis lulus',
          tag: 'Candid',
        },
        {
          src: asset('images/wisuda/wisuda-s3-4.jpg'),
          alt: 'Potret sore hari sesi wisuda yang hangat',
          note: 'Cahaya sore yang hangat',
          tag: 'Golden Hour',
        },
        {
          src: asset('images/gallery-wisuda-2.jpg'),
          alt: 'Wisudawati berjalan di lorong kampus',
          note: 'Jalan santai di lorong kampus',
          tag: 'Wisuda',
        },
      ],
    },
    {
      index: '04',
      title: 'Jalanan, Hewan & Olahraga',
      subtitle: 'Jepretan seru di luar sesi wisuda',
      badge: 'Eksplorasi Foto',
      tone: 'terracotta',
      summary:
        'Selain wisuda, saya juga suka keliling motret sudut jalanan kota, ekspresi lucu hewan, dan aksi cepat di lapangan olahraga.',
      prints: [
        {
          src: asset('images/focus-jalanan.jpg'),
          alt: 'Fotografi jalanan dari atas melihat skuter merah',
          note: 'Jalanan · sudut kota siang hari',
          tag: 'Jalanan',
        },
        {
          src: asset('images/focus-hewan.jpg'),
          alt: 'Potret dekat burung hantu',
          note: 'Hewan · tatapan burung hantu',
          tag: 'Hewan',
        },
        {
          src: asset('images/focus-olahraga.jpg'),
          alt: 'Pelari di lintasan stadion malam',
          note: 'Olahraga · lari di lintasan',
          tag: 'Olahraga',
        },
        {
          src: asset('images/gallery-jalanan-1.jpg'),
          alt: 'Jejak lampu jalanan malam hari',
          note: 'Jalanan · main slow shutter malam',
          tag: 'Jalanan',
        },
        {
          src: asset('images/gallery-hewan-2.jpg'),
          alt: 'Bulu merak mekar penuh',
          note: 'Hewan · bulu merak mekar',
          tag: 'Hewan',
        },
        {
          src: asset('images/gallery-olahraga-2.jpg'),
          alt: 'Peserta lari tersenyum ceria',
          note: 'Olahraga · seru di garis finis',
          tag: 'Olahraga',
        },
      ],
    },
  ],

  focusCards: [
    { id: 'wisuda', title: 'Wisuda', badge: 'Fokus Utama', tone: 'butter', targetSeries: '01' },
    { id: 'jalanan', title: 'Jalanan', badge: 'Candid Kota', tone: 'peach', targetSeries: '04' },
    { id: 'hewan', title: 'Hewan', badge: 'Satwa Unik', tone: 'sage', targetSeries: '04' },
    { id: 'olahraga', title: 'Olahraga', badge: 'Aksi Cepat', tone: 'terracotta', targetSeries: '04' },
  ],

  craftSteps: [
    {
      numeral: 'I',
      title: 'Tentukan Jam & Spot',
      desc: 'Sebelum hari H, kita obrolin dulu jam wisuda dan spot kampus biar pas motret nggak buru-buru.',
    },
    {
      numeral: 'II',
      title: 'Dibantu Arahin Pose',
      desc: 'Nggak perlu bingung gaya—saya bantu arahin dari foto rapi bareng orang tua sampai pose seru bareng teman.',
    },
    {
      numeral: 'III',
      title: 'Edit Warna Hangat',
      desc: 'Foto terpilih langsung diedit warna biar cerah, hangat, dan enak dilihat kapan pun dibuka lagi.',
    },
    {
      numeral: 'IV',
      title: 'File Siap Unduh',
      desc: 'Semua foto beresolusi tinggi dikirim rapi, tinggal simpan, cetak, atau upload.',
    },
  ],

  pricelist: [
    {
      id: 'pagi',
      code: '01 · PAGI',
      name: 'Sesi Pagi Sebelum Wisuda',
      price: '200K',
      badge: 'Ringkas',
      featured: false,
      tone: 'butter',
      image: asset('images/wisuda/wisuda-s1-1.jpg'),
      points: [
        'Foto solo, keluarga, atau teman sebelum prosesi',
        'Dibantu arahin pose biar tetap santai',
        'File edit warna & resolusi tinggi',
      ],
      waMessage:
        'Halo Ijat (Analog.Ijat), saya mau tanya jadwal paket Wisuda: Sesi Pagi Sebelum Wisuda (200K).',
    },
    {
      id: 'pagi-siang',
      code: '02 · FAVORIT',
      name: 'Pagi - Siang Setelah Wisuda',
      price: '350K',
      badge: 'Favorit',
      featured: true,
      tone: 'peach',
      image: asset('images/wisuda/wisuda-s3-3.jpg'),
      points: [
        'Dari pagi sampai siang setelah prosesi selesai',
        'Bebas eksplor beberapa spot di kampus',
        'Cocok buat foto solo, keluarga & grup teman',
      ],
      waMessage:
        'Halo Ijat (Analog.Ijat), saya mau tanya jadwal paket Wisuda: Pagi - Siang Setelah Wisuda (350K).',
    },
    {
      id: 'fullday',
      code: '03 · FULLDAY',
      name: 'FullDay',
      price: '500K',
      badge: 'Seharian',
      featured: false,
      tone: 'sage',
      image: asset('images/wisuda/wisuda-s2-4.jpg'),
      points: [
        'Ikut dokumentasi seharian tanpa buru-buru',
        'Bisa pindah-pindah spot di luar kampus juga',
        'Semua momen formal & candid terekam lengkap',
      ],
      waMessage:
        'Halo Ijat (Analog.Ijat), saya mau tanya jadwal paket Wisuda: FullDay (500K).',
    },
  ],
};

export function createWhatsAppLink(message) {
  return `${PORTFOLIO_DATA.contact.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}
