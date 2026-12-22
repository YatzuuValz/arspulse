// All words on the page, in both languages. Bahasa Indonesia is the default at "/", English at "/en/".
export type Lang = 'id' | 'en';

export const contact = { email: 'businessarspulse@gmail.com' };

export const channels = [
  { name: 'Instagram', handle: '@arspulse_id', url: 'https://www.instagram.com/arspulse_id/' },
  { name: 'TikTok', handle: '@arspulse_id', url: 'https://www.tiktok.com/@arspulse_id' },
  { name: 'YouTube', handle: '@arspulse_id', url: 'https://www.youtube.com/@arspulse_id' },
] as const;

type Heading = [plain: string, hook: string];

const id = {
  meta: {
    title: 'Arspulse · Portofolio',
    description: 'Media hiburan Indonesia untuk game, film, teknologi, dan pop culture. Portofolio untuk calon partner.',
  },
  nav: { skip: 'Langsung ke isi', label: 'Utama', insight: 'Insight', collabs: 'Kolaborasi', content: 'Konten', contact: 'Kontak', home: 'Arspulse, ke atas' },
  opening: {
    h1: ['Berita game & film, ', 'dipandu Jazpy'] as Heading,
    context: 'Arspulse adalah media hiburan Indonesia untuk game, film, teknologi, dan pop culture. Kami hadir setiap hari di Instagram, TikTok, dan YouTube.',
    bubble: 'Halo, aku Jazpy! Yuk, aku temenin lihat-lihat.',
  },
  insight: {
    h2: ['Our best ', 'insight'] as Heading,
    body: 'Tangkapan layar asli dari analitik TikTok kami, 11 Oktober sampai 9 Desember 2026.',
    shots: {
      metrics: 'Key metrics TikTok, 11 Oktober sampai 9 Desember: 663,1 ribu post views, 27,6 ribu profile views, 11,9 ribu likes, 677 komentar, 523 share.',
      top: 'Lima post TikTok teratas dalam 60 hari: Jeje jualan kartu Pokémon 114 ribu views, GTA 6 dihapus 6 juta pemain 82 ribu, Joe Taslim jadi Mister Negative 43 ribu, kartu Pokémon Mudkip 33 ribu, Avengers Doomsday 31 ribu.',
      viewers: 'Grafik penonton TikTok: 428,2 ribu total viewers dan 371,3 ribu new viewers.',
      followers: 'Grafik pengikut TikTok: 209 total followers, bertambah 89.',
    },
  },
  collabs: {
    h2: ['Kolaborasi ', 'sebelumnya'] as Heading,
    body: 'Brand, event, dan kreator yang pernah tampil bersama Arspulse.',
    highlight: 'Highlight “ft” di Instagram',
    reel: 'Reel bersama di Instagram',
    watch: 'Tonton di YouTube',
  },
  content: {
    h2: ['Konten & ', 'segmentasi'] as Heading,
    body: 'Topik yang kami bahas setiap hari, dan format yang bisa kami buat untuk brand Anda.',
    segmentsTitle: 'Segmentasi',
    segments: {
      gamepad: { name: 'Game', note: 'Rilis baru, gameplay, tips, dan diskon', series: 'Pulse Game, Pulse Tips, Pulse Sale' },
      clapper: { name: 'Film & serial', note: 'Casting, trailer, sampai skor penonton', series: 'Pulse Cinema' },
      keyboard: { name: 'Teknologi', note: 'Gadget dan perlengkapan gaming', series: 'Pulse Tech, Pulse Review' },
      meme: { name: 'Pop culture', note: 'Meme dan obrolan yang sedang ramai', series: 'Pulse Meme, Pulse Clip' },
    },
    formatsTitle: 'Format konten',
    formats: [
      { name: 'Konten sponsor', note: 'Post atau carousel di Instagram dan TikTok dengan gaya visual Arspulse.' },
      { name: 'Review produk', note: 'Ulasan game atau gadget dalam video YouTube.' },
      { name: 'First impression', note: 'Kesan pertama mencoba game atau produk baru, lewat video atau live.' },
      { name: 'Liputan rilis & event', note: 'Berita peluncuran dan pengumuman lewat Pulse News.' },
      { name: 'Live stream', note: 'Sesi main bareng, sendiri atau bersama kreator lain.' },
      { name: 'Giveaway & promo', note: 'Kode promo dan giveaway lewat Pulse Sale.' },
      { name: 'Jazpy untuk brand', note: 'Ilustrasi Jazpy bersama produk Anda.' },
      { name: 'Kombinasi format', note: 'Beberapa format dalam satu kampanye.' },
    ],
  },
  enquiry: {
    h2: ['Pilih formatnya, ', 'kami balas'] as Heading,
    body: 'Pilih satu format yang paling sesuai dengan kebutuhan brand Anda, lalu kirim email. Format pilihan Anda sudah tertulis di dalamnya.',
    legend: 'Format kerja sama',
    send: 'Kirim email',
    subject: 'Kerja sama dengan Arspulse',
    empty: '(belum dipilih)',
    mail: (format: string) =>
      `Halo tim Arspulse,\n\nKami tertarik bekerja sama dengan format berikut:\n${format}\n\nNama brand:\nProduk atau kampanye:\nPerkiraan jadwal:\nKontak:\n\nTerima kasih.`,
    signoff: ['Follow the fox,', 'feel the pulse'],
  },
  footer: { note: 'Halaman privat untuk calon partner', discord: 'Discord: Arspulse Indonesia' },
  notFound: { h1: ['Halaman ini ', 'tidak ada'] as Heading, body: 'Mungkin tautannya sudah lama. Halaman utama ada di sini.', back: 'Ke halaman utama' },
  newTab: '(buka di tab baru)',
};

const en: typeof id = {
  meta: {
    title: 'Arspulse · Portfolio',
    description: 'An Indonesian entertainment media brand for games, film, tech and pop culture. A portfolio for prospective partners.',
  },
  nav: { skip: 'Skip to content', label: 'Main', insight: 'Insight', collabs: 'Collabs', content: 'Content', contact: 'Contact', home: 'Arspulse, back to top' },
  opening: {
    h1: ['Game & film news, ', 'guided by Jazpy'],
    context: 'Arspulse is an Indonesian entertainment media brand covering games, film, tech and pop culture. We post every day on Instagram, TikTok and YouTube.',
    bubble: 'Hi, I’m Jazpy! Let me show you around.',
  },
  insight: {
    h2: ['Our best ', 'insight'],
    body: 'Original screenshots from our TikTok analytics, 11 October to 9 December 2026.',
    shots: {
      metrics: 'TikTok key metrics, 11 October to 9 December: 663.1K post views, 27.6K profile views, 11.9K likes, 677 comments, 523 shares.',
      top: 'Top five TikTok posts in 60 days: Jeje sells Pokémon cards 114K views, GTA 6 deleted by 6 million players 82K, Joe Taslim as Mister Negative 43K, the Mudkip Pokémon card 33K, Avengers Doomsday 31K.',
      viewers: 'TikTok viewers chart: 428.2K total viewers and 371.3K new viewers.',
      followers: 'TikTok followers chart: 209 total followers, up by 89.',
    },
  },
  collabs: {
    h2: ['Previous ', 'collaborations'],
    body: 'Brands, events and creators who have appeared with Arspulse.',
    highlight: 'Instagram “ft” highlight',
    reel: 'Shared Reel on Instagram',
    watch: 'Watch on YouTube',
  },
  content: {
    h2: ['Content & ', 'segments'],
    body: 'The topics we cover every day, and the formats we can make for your brand.',
    segmentsTitle: 'Segments',
    segments: {
      gamepad: { name: 'Games', note: 'New releases, gameplay, tips and deals', series: 'Pulse Game, Pulse Tips, Pulse Sale' },
      clapper: { name: 'Film & series', note: 'Casting, trailers and audience scores', series: 'Pulse Cinema' },
      keyboard: { name: 'Tech', note: 'Gadgets and gaming gear', series: 'Pulse Tech, Pulse Review' },
      meme: { name: 'Pop culture', note: 'Memes and what people are talking about', series: 'Pulse Meme, Pulse Clip' },
    },
    formatsTitle: 'Content formats',
    formats: [
      { name: 'Sponsored content', note: 'Instagram and TikTok posts or carousels in the Arspulse visual style.' },
      { name: 'Product review', note: 'A game or gadget review as a YouTube video.' },
      { name: 'First impression', note: 'Trying a new game or product for the first time, on video or live.' },
      { name: 'Launch & event coverage', note: 'Launch and announcement news through Pulse News.' },
      { name: 'Live stream', note: 'Play sessions, solo or with other creators.' },
      { name: 'Giveaway & promo', note: 'Promo codes and giveaways through Pulse Sale.' },
      { name: 'Jazpy for your brand', note: 'A Jazpy illustration with your product.' },
      { name: 'Combined formats', note: 'Several formats in one campaign.' },
    ],
  },
  enquiry: {
    h2: ['Pick the format, ', 'we’ll reply'],
    body: 'Choose the one format that fits your brand best, then send the email. Your choice is already written in it.',
    legend: 'Collaboration format',
    send: 'Send email',
    subject: 'Collaboration with Arspulse',
    empty: '(not chosen yet)',
    mail: (format: string) =>
      `Hello Arspulse team,\n\nWe would like to work together on this format:\n${format}\n\nBrand name:\nProduct or campaign:\nEstimated timing:\nContact:\n\nThank you.`,
    signoff: ['Follow the fox,', 'feel the pulse'],
  },
  footer: { note: 'A private page for prospective partners', discord: 'Discord: Arspulse Indonesia' },
  notFound: { h1: ['This page ', 'does not exist'], body: 'The link may be old. The main page is here.', back: 'Go to the main page' },
  newTab: '(opens in a new tab)',
};

export const strings = { id, en };
