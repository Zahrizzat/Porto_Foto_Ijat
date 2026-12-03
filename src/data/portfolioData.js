/**
 * Pusat data portofolio Wisuda Analog.Ijat — Zahrizzat Rahimi.
 *
 * Cara edit cepat:
 * - Ubah `contact.email` lalu set `isEmailPlaceholder: false`.
 * - Tambah/ubah foto wisuda di `public/images/wisuda/` lalu sesuaikan path di bawah.
 */

const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export const PORTFOLIO_DATA = {
  brand: {
    studioName: 'Analog.Ijat',
    nickName: 'Ijat',
    photographerName: 'Zahrizzat Rahimi',
    photoLabel: 'Analog.Ijat — Zahrizzat Rahimi',
    bio: 'Suka banget motret momen wisuda—mulai dari foto hangat bareng orang tua, seru-seruan bareng sahabat, sampai potret santai keliling kampus.',
  },

  navLinks: [
    { id: 'profil', label: 'Profil' },
    { id: 'galeri', label: 'Galeri' },
    { id: 'paket', label: 'Paket' },
    { id: 'kontak', label: 'Kontak' },
  ],

  marqueeItems: [
    'FOTO WISUDA',
    'WISUDA KELUARGA',
    'BARENG TEMAN',
    'BOOKING CUSTOM',
    'ANALOG.IJAT',
  ],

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
  },

  // Hanya foto Zahrizzat Rahimi sendiri (diambil dari halaman About Me PDF lokal)
  heroPhotos: {
    portrait: {
      src: asset('images/about-portrait.jpg'),
      alt: 'Zahrizzat Rahimi (Ijat) memegang kamera',
      caption: 'Ijat di balik kamera',
      tone: 'butter',
    },
    action: {
      src: asset('images/about-action.jpg'),
      alt: 'Zahrizzat Rahimi memotret di lapangan',
      caption: 'Lagi ambil sudut terbaik',
      tone: 'peach',
    },
    creative: {
      src: asset('images/about-landscape.jpg'),
      alt: 'Potret kreatif Zahrizzat Rahimi',
      caption: 'Analog.Ijat — Zahrizzat Rahimi',
      tone: 'sage',
    },
  },

  // 3 Jalur Galeri Wisuda (bergerak terus otomatis + tetap bisa digeser manual)
  galleryTracks: [
    {
      id: 'keluarga',
      index: '01',
      title: 'Wisuda Keluarga',
      subtitle: 'Momen hangat dan bangga bareng orang tua & keluarga tercinta.',
      tone: 'butter',
      direction: 'left',
      speed: 36,
      photos: [
        {
          id: 'kel-1',
          src: asset('images/wisuda/wisuda-s1-3.jpg'),
          alt: 'Keluarga wisuda duduk santai di tangga marmer dengan senyum ceria',
          caption: 'Duduk santai di tangga',
          tag: 'Keluarga',
        },
        {
          id: 'kel-2',
          src: asset('images/wisuda/wisuda-s1-2.jpg'),
          alt: 'Foto keluarga wisuda bergaya ceria di kawasan heritage',
          caption: 'Pose seru bareng keluarga',
          tag: 'Heritage',
        },
        {
          id: 'kel-3',
          src: asset('images/wisuda/wisuda-s1-4.jpg'),
          alt: 'Keluarga bergandengan tangan berjalan di bawah cahaya pagi',
          caption: 'Jalan pagi bareng keluarga',
          tag: 'Outdoor',
        },
        {
          id: 'kel-4',
          src: asset('images/wisuda/wisuda-s2-1.jpg'),
          alt: 'Potret formal hangat wisudawati bersama keluarga di depan gedung',
          caption: 'Potret rapi depan gedung',
          tag: 'Formal',
        },
        {
          id: 'kel-5',
          src: asset('images/wisuda/wisuda-s2-5.jpg'),
          alt: 'Keluarga wisuda berpose lucu mengintip dari balik pohon',
          caption: 'Ngintip lucu di balik pohon',
          tag: 'Candid',
        },
        {
          id: 'kel-6',
          src: asset('images/wisuda/wisuda-s1-5.jpg'),
          alt: 'Momen keakraban keluarga saat sesi foto wisuda',
          caption: 'Tawa lepas habis acara',
          tag: 'Keluarga',
        },
      ],
    },
    {
      id: 'teman',
      index: '02',
      title: 'Foto Bersama Teman Wisuda',
      subtitle: 'Seru-seruan, angkat toga, dan rayakan lulus bareng sahabat.',
      tone: 'peach',
      direction: 'right',
      speed: 32,
      photos: [
        {
          id: 'tem-1',
          src: asset('images/wisuda/wisuda-s3-3.jpg'),
          alt: 'Empat sahabat wisuda mengangkat topi toga tinggi-tinggi',
          caption: 'Angkat topi bareng!',
          tag: 'Sahabat',
        },
        {
          id: 'tem-2',
          src: asset('images/wisuda/wisuda-s3-1.jpg'),
          alt: 'Empat wisudawati berpose kompak di tangga kampus',
          caption: 'Kompak di tangga sore',
          tag: 'Grup Wisuda',
        },
        {
          id: 'tem-3',
          src: asset('images/wisuda/wisuda-s2-4.jpg'),
          alt: 'Foto rame-rame bareng keluarga dan teman di lapangan kampus',
          caption: 'Rame-rame di lapangan!',
          tag: 'Selebrasi',
        },
        {
          id: 'tem-4',
          src: asset('images/wisuda/wisuda-s3-2.jpg'),
          alt: 'Momen ketawa bareng teman wisuda di area kampus',
          caption: 'Ketawa bareng habis lulus',
          tag: 'Candid',
        },
        {
          id: 'tem-5',
          src: asset('images/wisuda/wisuda-s3-4.jpg'),
          alt: 'Foto grup wisuda dengan cahaya sore hangat',
          caption: 'Cahaya sore bareng bestie',
          tag: 'Golden Hour',
        },
      ],
    },
    {
      id: 'lainnya',
      index: '03',
      title: 'Momen Wisuda Lainnya',
      subtitle: 'Potret solo, jalan santai di koridor, dan tambahan momen wisuda lainnya.',
      tone: 'sage',
      direction: 'left',
      speed: 34,
      photos: [
        {
          id: 'lain-1',
          src: asset('images/wisuda/wisuda-s2-2.jpg'),
          alt: 'Wisudawati berjalan bebas menyibakkan toga di jalur kampus',
          caption: 'Langkah bebas habis prosesi',
          tag: 'Solo Wisuda',
        },
        {
          id: 'lain-2',
          src: asset('images/wisuda/wisuda-s1-1.jpg'),
          alt: 'Potret wisuda solo di depan bangunan klasik putih',
          caption: 'Potret solo pagi hari',
          tag: 'Klasik',
        },
        {
          id: 'lain-3',
          src: asset('images/gallery-wisuda-2.jpg'),
          alt: 'Wisudawati berjalan di koridor arsitektur kampus',
          caption: 'Jalan santai di lorong',
          tag: 'Koridor',
        },
        {
          id: 'lain-4',
          src: asset('images/gallery-wisuda-1.jpg'),
          alt: 'Potret close-up wisudawati dengan latar hijau segar',
          caption: 'Senyum segar di taman',
          tag: 'Close-Up',
        },
        {
          id: 'lain-5',
          src: asset('images/focus-wisuda.jpg'),
          alt: 'Potret wisudawati di tangga gedung kampus',
          caption: 'Momen manis di tangga',
          tag: 'Wisuda',
        },
        {
          id: 'lain-6',
          src: asset('images/wisuda/wisuda-s2-3.jpg'),
          alt: 'Potret wisuda membawa buket bunga',
          caption: 'Buket bunga & senyum lega',
          tag: 'Buket',
        },
      ],
    },
  ],

  // 3 Paket Wisuda (showcase layered-depth + teks edit disederhanakan sesuai arahan)
  pricelist: [
    {
      id: 'pagi',
      code: '01 · PAGI',
      shortTab: 'Sesi Pagi',
      bigTitle: 'SESI PAGI',
      name: 'Sesi Pagi Sebelum Wisuda',
      price: '200K',
      badge: 'Ringkas & Hemat',
      featured: false,
      tone: 'butter',
      coverImage: asset('images/wisuda/wisuda-s1-1.jpg'),
      previewPhotos: [
        asset('images/wisuda/wisuda-s1-1.jpg'),
        asset('images/wisuda/wisuda-s1-3.jpg'),
        asset('images/gallery-wisuda-1.jpg'),
      ],
      tagline: 'Pas buat foto segar sebelum masuk ruang prosesi.',
      description:
        'Cocok buat kamu yang ingin foto rapi dulu pas makeup dan toga masih fresh di pagi hari—bisa solo, bareng orang tua, atau teman dekat sebelum acara mulai.',
      duration: 'Sesi Pagi (sebelum masuk gedung prosesi)',
      bestFor: 'Foto solo, orang tua, atau sahabat dekat',
      includes: [
        'Sesi foto santai di area kampus sebelum prosesi dimulai',
        'Dibantu arahin pose biar nggak bingung gaya',
        'Semua foto akan dipilih untuk yang akan diedit',
        'File digital resolusi tinggi dikirim rapi lewat Google Drive',
      ],
      waMessage:
        'Halo Ijat (Analog.Ijat), saya mau booking paket Wisuda: Sesi Pagi Sebelum Wisuda (200K). Boleh cek jadwalnya?',
    },
    {
      id: 'pagi-siang',
      code: '02 · FAVORIT',
      shortTab: 'Pagi - Siang',
      bigTitle: 'PAGI SIANG',
      name: 'Pagi - Siang Setelah Wisuda',
      price: '350K',
      badge: 'Paling Favorit',
      featured: true,
      tone: 'peach',
      coverImage: asset('images/wisuda/wisuda-s3-3.jpg'),
      previewPhotos: [
        asset('images/wisuda/wisuda-s3-3.jpg'),
        asset('images/wisuda/wisuda-s2-2.jpg'),
        asset('images/wisuda/wisuda-s2-4.jpg'),
      ],
      tagline: 'Waktunya lega—dari pagi sampai seru-seruan habis prosesi.',
      description:
        'Paket paling sering dipilih! Bisa foto rapi dulu di pagi hari, lanjut candid bareng keluarga besar dan foto seru bareng sahabat setelah keluar gedung wisuda.',
      duration: 'Pagi hingga Siang setelah prosesi selesai',
      bestFor: 'Solo, keluarga besar, dan grup teman seperjuangan',
      includes: [
        'Waktu lebih lega dari pagi sampai siang setelah acara',
        'Bebas eksplor beberapa spot favorit di area kampus',
        'Bisa gabung sesi solo, keluarga besar, sampai grup sahabat',
        'Semua foto akan dipilih untuk yang akan diedit',
      ],
      waMessage:
        'Halo Ijat (Analog.Ijat), saya mau booking paket Wisuda: Pagi - Siang Setelah Wisuda (350K). Boleh cek ketersediaan tanggalnya?',
    },
    {
      id: 'fullday',
      code: '03 · FULLDAY',
      shortTab: 'FullDay',
      bigTitle: 'FULLDAY',
      name: 'FullDay',
      price: '500K',
      badge: 'Seharian Penuh',
      featured: false,
      tone: 'sage',
      coverImage: asset('images/wisuda/wisuda-s2-4.jpg'),
      previewPhotos: [
        asset('images/wisuda/wisuda-s2-4.jpg'),
        asset('images/wisuda/wisuda-s1-2.jpg'),
        asset('images/wisuda/wisuda-s3-1.jpg'),
      ],
      tagline: 'Bebas motret seharian tanpa diburu waktu, bisa pindah spot juga.',
      description:
        'Buat kamu yang mau momen wisudanya terekam dari awal sampai sore—termasuk pindah ke spot heritage, taman kota, atau tempat makan bareng keluarga.',
      duration: 'Seharian penuh (fleksibel mengikuti acara)',
      bestFor: 'Dokumentasi lengkap seharian + pindah lokasi luar kampus',
      includes: [
        'Pendampingan foto penuh sepanjang hari wisuda tanpa buru-buru',
        'Fleksibel pindah spot (kampus, heritage, taman, atau indoor)',
        'Momen formal, candid keluarga, hingga selebrasi sore terekam utuh',
        'Semua foto akan dipilih untuk yang akan diedit',
      ],
      waMessage:
        'Halo Ijat (Analog.Ijat), saya mau booking paket Wisuda: FullDay (500K). Mohon info jadwal yang masih kosong ya!',
    },
  ],
};

export function createWhatsAppLink(message) {
  return `${PORTFOLIO_DATA.contact.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}
