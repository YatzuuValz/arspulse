// All words on the page, in both languages. Bahasa Indonesia is the default at "/", English at "/en/".
// Contact details are PLACEHOLDERS until the owner sends the real ones.
export type Lang = 'id' | 'en';

export const READ_ON = '2026-12-18';

export const contact = {
  placeholder: true,
  email: 'halo@arspulse.example',
  whatsapp: '6281200000000',
  whatsappLabel: '+62 812-0000-0000',
};

export const channels = [
  { name: 'Instagram', handle: '@arspulse_id', url: 'https://www.instagram.com/arspulse_id/', count: 994, unit: { id: 'followers', en: 'followers' } },
  { name: 'TikTok', handle: '@arspulse_id', url: 'https://www.tiktok.com/@arspulse_id', count: 221, unit: { id: 'followers', en: 'followers' } },
  { name: 'YouTube', handle: '@arspulse_id', url: 'https://www.youtube.com/@arspulse_id', count: 27, unit: { id: 'subscribers', en: 'subscribers' } },
] as const;

/** "530,9 rb" / "530.9K". Below 1,000 the number is written in full. */
export const formatViews = (n: number, lang: Lang): string =>
  new Intl.NumberFormat(lang === 'id' ? 'id-ID' : 'en-GB', { notation: 'compact', maximumFractionDigits: 1 }).format(n);

export function formatDate(iso: string, lang: Lang): string {
  const d = new Date(`${iso}T12:00:00+07:00`);
  return new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-GB', {
    day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Jakarta',
  }).format(d).replace('.', '');
}

export function formatLength(minutes: number, lang: Lang): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return lang === 'id' ? `${h} jam ${m} menit` : `${h} h ${m} min`;
}

type Heading = [plain: string, hook: string];

const id = {
  meta: {
    title: 'Arspulse · Portofolio',
    description: 'Media hiburan Indonesia untuk game, film, teknologi, dan pop culture. Portofolio untuk calon partner.',
  },
  nav: { skip: 'Langsung ke isi', style: 'Gaya', work: 'Karya', series: 'Seri', partner: 'Kerja sama', cta: 'Ajak kerja sama', switchTo: 'English', switchShort: 'EN', home: 'Arspulse, ke atas' },
  opening: {
    h1: ['Berita game & film, ', 'dipandu Jazpy'] as Heading,
    context: 'Arspulse adalah media hiburan Indonesia untuk game, film, teknologi, dan pop culture. Kami posting setiap hari di Instagram, TikTok, dan YouTube.',
    cta: 'Ajak kerja sama',
    secondary: 'Lihat karya',
    stripLabel: 'Post terbaru Arspulse',
    wallLabel: 'Layar karya Arspulse, setiap seri sekaligus',
    topViews: 'views, post terbesar',
  },
  template: {
    h2: ['Satu template, ', 'lima lapis'] as Heading,
    body: 'Setiap post Arspulse dibangun dari lima lapis yang sama. Scroll, dan lihat kelimanya menyatu jadi satu post: yang ini ditonton 530,9 rb kali di TikTok.',
    layers: ['Foto yang memudar ke navy', 'Panel navy Arspulse', 'Label seri dan judul dengan kata kunci kuning', 'Tab kuning dengan logo', 'Jazpy, selalu ada di pojok'],
    label: 'Lapis',
  },
  stage: {
    h2: ['Sebelas seri, ', 'satu host'] as Heading,
    body: 'Setiap seri punya label sendiri di template yang sama. Enam di antaranya punya pose Jazpy sendiri. Pilih seri untuk memutar panggungnya.',
    legend: 'Pilih seri',
    example: 'Contoh post',
    noExample: 'Pose Jazpy untuk seri ini',
    notes: {
      news: 'Rilis, trailer dan rumor, hampir setiap jam',
      cinema: 'Film dan serial, dari casting sampai skor',
      clip: 'Potongan video pendek di TikTok dan Shorts',
      review: 'Review game dan gadget di YouTube',
      weekly: 'Rangkuman berita seminggu',
      game: 'Gameplay dan momen game',
      tech: 'Gadget dan teknologi',
      stream: 'Live stream dan main bareng',
      meme: 'Meme hiburan',
      sale: 'Diskon dan game gratis',
      tips: 'Tips dan panduan singkat',
    },
  },
  series: {
    h2: ['Sebelas seri, ', 'satu template'] as Heading,
    body: 'Setiap post memakai template yang sama: foto yang memudar ke navy, kata kunci kuning, dan Jazpy. Label kecil di atas judul memberi tahu seri post itu. Enam seri punya pose Jazpy sendiri di highlight Instagram.',
    others: 'Lima seri lain jalan di feed dan YouTube: Pulse Cinema, Clip, Tips, Review, dan Weekly.',
    items: {
      news: 'Rilis, trailer, dan rumor',
      game: 'Gameplay dan momen game',
      tech: 'Gadget dan teknologi',
      stream: 'Live stream dan main bareng',
      meme: 'Meme hiburan',
      sale: 'Diskon dan game gratis',
    },
  },
  sequence: {
    h2: ['GTA 6 Indonesia, ', 'lima episode'] as Heading,
    body: (from: string, to: string, total: string) =>
      `GTA 6 Indonesia adalah seri gameplay di YouTube: lima episode dari ${from} sampai ${to}, total ${total}. Potongan pendeknya tayang lagi sebagai Shorts dan video TikTok.`,
    episode: 'Episode',
  },
  story: {
    h2: ['Satu cerita, ', 'tiga platform'] as Heading,
    body: 'Kami mengikuti Avengers: Doomsday sejak trailer-nya rilis pada Juli sampai skor Rotten Tomatoes-nya keluar pada Desember. Setiap platform dapat format sendiri.',
    legend: 'Pilih platform',
    formats: {
      tiktok: 'Carousel berita',
      instagram: 'Post data',
      youtube: 'Video esai',
    },
    open: 'Buka di',
  },
  crop: {
    h2: ['Cari ', 'Jazpy'] as Heading,
    body: 'Jazpy muncul di hampir setiap post, biasanya mengintip dari balik subjek foto. Pilih bagian template untuk melihatnya dari dekat.',
    legend: 'Bagian template',
    parts: {
      jazpy: 'Jazpy',
      tab: 'Penanda dengan logo',
      label: 'Label seri',
      hook: 'Kata kunci kuning',
      footer: 'Akun di footer',
    },
    full: 'Post utuh',
  },
  hits: {
    h2: ['Paling banyak ', 'ditonton'] as Heading,
    body: 'Angka dari profil publik per 18 Desember 2026. Jangkauan terbesar datang dari TikTok; YouTube dipakai untuk pembahasan yang lebih panjang.',
    views: 'views',
    with: 'bareng',
    output: 'Pada 17 Desember 2026 kami mengunggah enam post TikTok, dari pukul 10.02 sampai 22.08 WIB.',
    channels: 'Kanal',
  },
  index: {
    h2: ['Semua ', 'karya'] as Heading,
    body: (n: number) => `${n} karya dari Juli sampai Desember 2026, yang terbaru di atas. Judul membuka post aslinya.`,
    cols: { title: 'Judul', platform: 'Platform', series: 'Seri', date: 'Tanggal', views: 'Views' },
    noViews: 'Instagram tidak menampilkan jumlah views untuk post foto',
    caption: 'Daftar semua karya Arspulse',
  },
  partner: {
    h2: ['Yang bisa ', 'kita buat bareng'] as Heading,
    body: 'Format yang bisa kami buat untuk brand kamu, dengan template dan Jazpy yang sama. Gayanya bisa kamu lihat di post-post di halaman ini.',
    services: [
      { name: 'Post & carousel bersponsor', note: 'Template Pulse di Instagram dan TikTok, lengkap dengan Jazpy' },
      { name: 'Review & first impression', note: 'Video YouTube panjang, seperti Pulse Review dan first impression Petit Planet' },
      { name: 'Liputan rilis & event', note: 'Berita rilis dan pengumuman lewat Pulse News' },
      { name: 'Live stream & main bareng', note: 'Seri gameplay seperti GTA 6 Indonesia, atau main bareng kreator lain' },
      { name: 'Giveaway & promo', note: 'Kode promo dan giveaway, dibawakan dengan gaya seri Pulse Sale' },
      { name: 'Jazpy untuk brand kamu', note: 'Pose Jazpy baru yang memegang produk kamu' },
    ],
    creditsTitle: 'Di highlight “ft” Instagram kami',
    creators: 'Kolaborasi kreator',
  },
  enquiry: {
    h2: ['Pilih formatnya, ', 'kami balas'] as Heading,
    body: 'Centang format yang kamu minati, lalu kirim email. Pilihanmu otomatis masuk ke isi email.',
    legend: 'Format yang diminati',
    send: 'Kirim email',
    whatsapp: 'Chat WhatsApp',
    subject: 'Kerja sama dengan Arspulse',
    mail: (formats: string[]) =>
      `Halo Arspulse,\n\nKami tertarik bekerja sama untuk:\n${formats.length ? formats.map((f) => `- ${f}`).join('\n') : '- (belum dipilih)'}\n\nNama brand:\nJadwal:\nKontak:\n\nTerima kasih.`,
    waText: 'Halo Arspulse, saya ingin ngobrol soal kerja sama.',
    signoff: 'Follow the fox, feel the pulse',
    or: 'atau',
    placeholder: 'Email dan nomor ini masih contoh, diganti sebelum link dibagikan.',
  },
  footer: { note: 'Halaman privat untuk calon partner', discord: 'Discord: Arspulse Indonesia' },
  notFound: { h1: ['Halaman ini ', 'nggak ada'] as Heading, body: 'Mungkin link-nya sudah lama. Halaman utama ada di sini.', back: 'Ke halaman utama' },
  platform: { tiktok: 'TikTok', instagram: 'Instagram', youtube: 'YouTube' },
  newTab: '(buka di tab baru)',
};

const en: typeof id = {
  meta: {
    title: 'Arspulse · Portfolio',
    description: 'An Indonesian entertainment media brand for games, film, tech and pop culture. A portfolio for prospective partners.',
  },
  nav: { skip: 'Skip to content', style: 'Style', work: 'Work', series: 'Series', partner: 'Partner', cta: 'Start a collaboration', switchTo: 'Bahasa Indonesia', switchShort: 'ID', home: 'Arspulse, back to top' },
  opening: {
    h1: ['Game & film news, ', 'guided by Jazpy'],
    context: 'Arspulse is an Indonesian entertainment media brand covering games, film, tech and pop culture. We post every day on Instagram, TikTok and YouTube.',
    cta: 'Start a collaboration',
    secondary: 'See the work',
    stripLabel: 'Recent Arspulse posts',
    wallLabel: 'A wall of Arspulse work, every series at once',
    topViews: 'views, the biggest post',
  },
  template: {
    h2: ['One template, ', 'five layers'],
    body: 'Every Arspulse post is built from the same five layers. Scroll and watch them come together into one post: this one was watched 530.9K times on TikTok.',
    layers: ['A photo fading into navy', 'The Arspulse navy panel', 'Series label and headline with yellow key words', 'The yellow tab with the logo', 'Jazpy, always in a corner'],
    label: 'Layer',
  },
  stage: {
    h2: ['Eleven series, ', 'one host'],
    body: 'Each series has its own label on the same template. Six have their own Jazpy pose. Pick a series to turn the stage.',
    legend: 'Pick a series',
    example: 'Example post',
    noExample: 'Jazpy\'s pose for this series',
    notes: {
      news: 'Releases, trailers and rumours, almost every hour',
      cinema: 'Film and TV, from casting to scores',
      clip: 'Short video cuts on TikTok and Shorts',
      review: 'Game and gadget reviews on YouTube',
      weekly: 'The week in news, wrapped up',
      game: 'Gameplay and game moments',
      tech: 'Gadgets and technology',
      stream: 'Live streams and co-op',
      meme: 'Entertainment memes',
      sale: 'Discounts and free games',
      tips: 'Short tips and guides',
    },
  },
  series: {
    h2: ['Eleven series, ', 'one template'],
    body: 'Every post uses the same template: a photo fading into navy, yellow key words, and Jazpy. A small label above the headline names the series. Six series have their own Jazpy pose in the Instagram highlights.',
    others: 'Five more series run in the feed and on YouTube: Pulse Cinema, Clip, Tips, Review and Weekly.',
    items: {
      news: 'Releases, trailers and rumours',
      game: 'Gameplay and game moments',
      tech: 'Gadgets and tech',
      stream: 'Live streams and co-op',
      meme: 'Entertainment memes',
      sale: 'Deals and free games',
    },
  },
  sequence: {
    h2: ['GTA 6 Indonesia, ', 'five episodes'],
    body: (from: string, to: string, total: string) =>
      `GTA 6 Indonesia is a gameplay series on YouTube: five episodes from ${from} to ${to}, ${total} in total. Short cuts from it run again as Shorts and TikTok videos.`,
    episode: 'Episode',
  },
  story: {
    h2: ['One story, ', 'three platforms'],
    body: 'We followed Avengers: Doomsday from its trailer in July to its Rotten Tomatoes score in December. Each platform gets its own format.',
    legend: 'Choose a platform',
    formats: {
      tiktok: 'News carousel',
      instagram: 'Data post',
      youtube: 'Video essay',
    },
    open: 'Open on',
  },
  crop: {
    h2: ['Find ', 'Jazpy'],
    body: 'Jazpy is in almost every post, usually peeking out from behind the subject. Pick a part of the template to see it up close.',
    legend: 'Template part',
    parts: {
      jazpy: 'Jazpy',
      tab: 'Bookmark tab with logo',
      label: 'Series label',
      hook: 'Yellow key words',
      footer: 'Account footer',
    },
    full: 'Whole post',
  },
  hits: {
    h2: ['Most ', 'watched'],
    body: 'Numbers from the public profiles as of 18 December 2026. TikTok brings the widest reach; YouTube carries the longer discussions.',
    views: 'views',
    with: 'with',
    output: 'On 17 December 2026 we published six TikTok posts, between 10:02 and 22:08 WIB.',
    channels: 'Channels',
  },
  index: {
    h2: ['All ', 'work'],
    body: (n: number) => `${n} pieces from July to December 2026, newest first. Each title opens the original post.`,
    cols: { title: 'Title', platform: 'Platform', series: 'Series', date: 'Date', views: 'Views' },
    noViews: 'Instagram does not show view counts on photo posts',
    caption: 'Every Arspulse work listed',
  },
  partner: {
    h2: ['What we can ', 'make together'],
    body: 'Formats we can make for your brand, in the same template, Jazpy included. The posts on this page show the style.',
    services: [
      { name: 'Sponsored posts & carousels', note: 'The Pulse template on Instagram and TikTok, Jazpy included' },
      { name: 'Reviews & first impressions', note: 'Long YouTube videos, like Pulse Review and the Petit Planet first impression' },
      { name: 'Launch & event coverage', note: 'Release and announcement news through Pulse News' },
      { name: 'Live streams & co-op', note: 'Gameplay series like GTA 6 Indonesia, or playing with other creators' },
      { name: 'Giveaways & promos', note: 'Promo codes and giveaways, presented in the style of the Pulse Sale series' },
      { name: 'Jazpy for your brand', note: 'A new Jazpy pose holding your product' },
    ],
    creditsTitle: 'In our Instagram “ft” highlights',
    creators: 'Creator collaborations',
  },
  enquiry: {
    h2: ['Pick the formats, ', 'we’ll reply'],
    body: 'Tick the formats you are interested in, then send the email. Your picks are already written into it.',
    legend: 'Formats of interest',
    send: 'Send email',
    whatsapp: 'Chat on WhatsApp',
    subject: 'Collaboration with Arspulse',
    mail: (formats: string[]) =>
      `Hi Arspulse,\n\nWe would like to work together on:\n${formats.length ? formats.map((f) => `- ${f}`).join('\n') : '- (not chosen yet)'}\n\nBrand name:\nTiming:\nContact:\n\nThank you.`,
    waText: 'Hi Arspulse, I would like to talk about a collaboration.',
    signoff: 'Follow the fox, feel the pulse',
    or: 'or',
    placeholder: 'This email and number are samples, replaced before the link is shared.',
  },
  footer: { note: 'A private page for prospective partners', discord: 'Discord: Arspulse Indonesia' },
  notFound: { h1: ['This page ', 'does not exist'], body: 'The link may be old. The main page is here.', back: 'Go to the main page' },
  platform: { tiktok: 'TikTok', instagram: 'Instagram', youtube: 'YouTube' },
  newTab: '(opens in a new tab)',
};

export const strings = { id, en };
export type Strings = typeof id;
