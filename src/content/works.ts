// Every work shown on the site. Numbers were read from the public profiles on 18 Dec 2026 (WIB).
// To update: change `views`, then `READ_ON` in site.ts. Instagram does not show views on photo posts,
// so those have `views: null` and the index shows a dash.
import type { ImageMetadata } from 'astro';

import joeTaslim from '../assets/posts/joe-taslim.jpg';
import avengersTrailer from '../assets/posts/avengers-trailer.jpg';
import windowBetweenUs from '../assets/posts/window-between-us.jpg';
import doomsdaySkor from '../assets/posts/doomsday-skor-jeblok.jpg';
import squadron42 from '../assets/posts/squadron-42.jpg';
import metroid from '../assets/posts/metroid-direct.jpg';
import rtScores from '../assets/posts/avengers-rt-scores.jpg';
import gta6Crimes from '../assets/posts/gta6-35-kejahatan.jpg';
import gtaCinematic from '../assets/posts/gta6-cinematic.jpg';
import jazpyPetit from '../assets/posts/jazpy-petit-planet.jpg';

const yt = import.meta.glob<{ default: ImageMetadata }>('../assets/youtube/*.jpg', { eager: true });
const thumb = (id: string) => yt[`../assets/youtube/${id}.jpg`].default;

export type Platform = 'tiktok' | 'instagram' | 'youtube';

export interface Work {
  id: string;
  platform: Platform;
  /** Series name as the brand writes it, e.g. "Pulse News". */
  series?: string;
  kind: 'post' | 'carousel' | 'video' | 'short' | 'stream';
  title: string;
  /** ISO date in WIB. */
  date: string;
  views: number | null;
  url: string;
  image?: ImageMetadata;
  /** Video length, YouTube only. */
  length?: string;
  with?: string;
}

const tt = (path: string) => `https://www.tiktok.com/@arspulse_id/${path}`;
const ig = (code: string) => `https://www.instagram.com/arspulse_id/p/${code}/`;
const ytUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;

export const works: Work[] = [
  // TikTok: the two pinned hits
  { id: 'tt-joe-taslim', platform: 'tiktok', series: 'Pulse Cinema', kind: 'carousel', title: 'Marvel incar Joe Taslim perankan Mister Negative di Spider-Man 5', date: '2026-08-24', views: 530_900, url: tt('photo/7677590764255333650'), image: joeTaslim },
  { id: 'tt-avengers-trailer', platform: 'tiktok', series: 'Pulse News', kind: 'carousel', title: 'Trailer Avengers rilis, netizen Indonesia ramai melontarkan kritik', date: '2026-07-22', views: 193_000, url: tt('photo/7665225482052324616'), image: avengersTrailer },
  // TikTok: this week
  { id: 'tt-window', platform: 'tiktok', series: 'Pulse News', kind: 'carousel', title: 'Makoto Shinkai comeback, Window Between Us tayang 2027', date: '2026-12-18', views: 34, url: tt('photo/7720551968833408262') },
  { id: 'tt-doomsday', platform: 'tiktok', series: 'Pulse News', kind: 'carousel', title: 'Doomsday jadi film MCU dengan skor terendah', date: '2026-12-18', views: 182, url: tt('photo/7720527834342509830') },
  { id: 'tt-squadron', platform: 'tiktok', series: 'Pulse News', kind: 'carousel', title: '15 tahun nunggu, Squadron 42 akhirnya ada tanggal', date: '2026-12-18', views: 153, url: tt('photo/7720505096555040008') },
  { id: 'tt-gta-cinematic', platform: 'tiktok', series: 'Pulse Clip', kind: 'video', title: 'Cinematic view GTA 6 bikin speechless', date: '2026-12-18', views: 98, url: tt('video/7720474144709561621'), image: gtaCinematic },
  { id: 'tt-jazpy-petit', platform: 'tiktok', series: 'Pulse Clip', kind: 'video', title: 'Jazpy maskot Arspulse nongol di Petit Planet', date: '2026-12-17', views: 14, url: tt('video/7720290079838620949'), image: jazpyPetit },
  { id: 'tt-gta-boss', platform: 'tiktok', series: 'Pulse Clip', kind: 'video', title: 'Dipanggil bos, kirain misi besar', date: '2026-12-17', views: 13, url: tt('video/7720257548154227989') },
  { id: 'tt-gta-police', platform: 'tiktok', series: 'Pulse News', kind: 'carousel', title: 'Ngerekam polisi di GTA 6 bisa kena bintang', date: '2026-12-17', views: 55, url: tt('photo/7720227351384116498') },
  { id: 'tt-samus', platform: 'tiktok', series: 'Pulse News', kind: 'carousel', title: 'Samus buka tahun 2027', date: '2026-12-17', views: 38, url: tt('photo/7720181179214728466') },
  { id: 'tt-demon-slayer', platform: 'tiktok', series: 'Pulse News', kind: 'carousel', title: 'Demon Slayer akhirnya masuk HP', date: '2026-12-17', views: 80, url: tt('photo/7720133917260385556') },
  { id: 'tt-gta-sleep', platform: 'tiktok', series: 'Pulse Clip', kind: 'video', title: 'Cuma mau tidur, badan Jason hilang', date: '2026-12-17', views: 11, url: tt('video/7720102964400016648') },
  { id: 'tt-gacha', platform: 'tiktok', series: 'Pulse Tips', kind: 'video', title: 'Gacha rambut putih, dua kali dye tetap zonk', date: '2026-12-16', views: 290, url: tt('video/7719887605889862933') },
  { id: 'tt-niko', platform: 'tiktok', series: 'Pulse News', kind: 'carousel', title: 'Kapal Niko Bellic di GTA 6', date: '2026-12-16', views: 245, url: tt('photo/7719856353225100551') },

  // Instagram (photo posts show no view count publicly)
  { id: 'ig-window', platform: 'instagram', series: 'Pulse News', kind: 'post', title: 'Kreator Your Name comeback, film baru Window Between Us tayang 2027', date: '2026-12-18', views: null, url: ig('DhFSDUiFIjy'), image: windowBetweenUs },
  { id: 'ig-doomsday', platform: 'instagram', series: 'Pulse News', kind: 'carousel', title: 'Hancur! Avengers Doomsday jadi film MCU dengan skor paling jeblok', date: '2026-12-17', views: null, url: ig('DhFHV88FIcc'), image: doomsdaySkor },
  { id: 'ig-squadron', platform: 'instagram', series: 'Pulse News', kind: 'post', title: 'Ditunggu sejak 2012, game Henry Cavill Squadron 42 rilis 30 Juni 2027', date: '2026-12-17', views: null, url: ig('DhE9HlvFF2t'), image: squadron42 },
  { id: 'ig-gta-crimes', platform: 'instagram', series: 'Pulse News', kind: 'carousel', title: 'Awas! GTA 6 punya 35 jenis kejahatan', date: '2026-12-17', views: null, url: ig('DhDCHF-G3wK'), image: gta6Crimes },
  { id: 'ig-metroid', platform: 'instagram', series: 'Pulse News', kind: 'post', title: 'Samus dapat panggung sendiri, Direct khusus Metroid 7 Januari', date: '2026-12-17', views: null, url: ig('DhCtE6cG756'), image: metroid },
  { id: 'ig-demon-slayer', platform: 'instagram', series: 'Pulse News', kind: 'post', title: 'Ngaret sejak 2020, game HP Demon Slayer akhirnya rilis musim semi 2027', date: '2026-12-16', views: null, url: ig('DhCYXgTiGBu') },
  { id: 'ig-rt-scores', platform: 'instagram', kind: 'carousel', title: 'Skor Rotten Tomatoes: Infinity War 85%, Endgame 94%, Doomsday 48%', date: '2026-12-16', views: null, url: ig('DhB9H1aFDi-'), image: rtScores },

  // YouTube long-form
  { id: 'yt-doomsday', platform: 'youtube', kind: 'video', title: 'Avengers: Doomsday vs Endgame – Kenapa Hype Marvel Nggak Kayak Dulu?', date: '2026-12-16', views: 4_333, url: ytUrl('mdA-qPfBW_I'), image: thumb('mdA-qPfBW_I'), length: '6:39' },
  { id: 'yt-zzz', platform: 'youtube', kind: 'video', title: 'Severian beneran mainin hati gue… | Zenless Zone Zero', date: '2026-12-12', views: 23, url: ytUrl('fExus-KsDWk'), image: thumb('fExus-KsDWk'), length: '13:34' },
  { id: 'yt-petit-planet', platform: 'youtube', kind: 'stream', title: 'Baru tutorial tapi aku udah jatuh cinta | Petit Planet first impression', date: '2026-12-06', views: 111, url: ytUrl('MmDsmgkIH_g'), image: thumb('MmDsmgkIH_g'), length: '1:41:14' },
  { id: 'yt-gta-5', platform: 'youtube', kind: 'stream', title: 'Akhirnya Lucia bebas dari penjara! Jason datang menjemput – GTA 6 Indonesia #5', date: '2026-12-05', views: 21, url: ytUrl('DgZqC1ZjqqE'), image: thumb('DgZqC1ZjqqE'), length: '56:19' },
  { id: 'yt-gta-4', platform: 'youtube', kind: 'stream', title: 'Jason mode bucin! Berusaha jadi pacar idaman sebelum Lucia bebas – GTA 6 Indonesia #4', date: '2026-11-29', views: 43, url: ytUrl('Fmu_FzygzUg'), image: thumb('Fmu_FzygzUg'), length: '49:37' },
  { id: 'yt-gta-3', platform: 'youtube', kind: 'stream', title: 'Digodain Tante Mandy, auto gak kuat! | GTA 6 Indonesia #3', date: '2026-11-28', views: 99, url: ytUrl('bA2ZL3xI7fU'), image: thumb('bA2ZL3xI7fU'), length: '40:53' },
  { id: 'yt-goty', platform: 'youtube', kind: 'video', title: 'GTA 6 belum rilis, tapi kok sudah masuk nominasi Game of the Year 2026!', date: '2026-11-23', views: 86, url: ytUrl('pz6FbvsAl4A'), image: thumb('pz6FbvsAl4A'), length: '5:49', with: 'Juggy' },
  { id: 'yt-gta-2', platform: 'youtube', kind: 'stream', title: 'Pertama kali jadi pencuri mobil, malah bikin kacau! | GTA 6 Indonesia #2', date: '2026-11-22', views: 36, url: ytUrl('rwWZIxpUk3c'), image: thumb('rwWZIxpUk3c'), length: '32:12' },
  { id: 'yt-gta-1', platform: 'youtube', kind: 'stream', title: 'Gue kira cuma hype… ternyata?! | GTA 6 Indonesia #1', date: '2026-11-19', views: 96, url: ytUrl('yUS_hH_F6O0'), image: thumb('yUS_hH_F6O0'), length: '50:56' },
  { id: 'yt-ps5-30fps', platform: 'youtube', kind: 'video', title: 'Gue rela beli PS5 cuma demi GTA 6, tapi ternyata cuma 30 FPS?!', date: '2026-11-18', views: 2_200, url: ytUrl('O0kRHOlYFb0'), image: thumb('O0kRHOlYFb0'), length: '3:45' },
  { id: 'yt-genshin', platform: 'youtube', kind: 'video', title: 'Mitya bikin akun returning-ku makin bangkrut | Genshin Impact', date: '2026-11-12', views: 69, url: ytUrl('6v__gwLe-Lg'), image: thumb('6v__gwLe-Lg'), length: '6:20' },
  { id: 'yt-tekken', platform: 'youtube', kind: 'video', title: 'Nyobain Tekken 6 online recomp di 2026, masih seru?!', date: '2026-11-05', views: 302, url: ytUrl('xk4p-ETLtzE'), image: thumb('xk4p-ETLtzE'), length: '7:27', with: 'Juggy' },
  { id: 'yt-wuwa', platform: 'youtube', kind: 'video', title: 'Gacha Jingran Wuthering Waves ini lebih bikin stress dari yang gua kira!', date: '2026-10-22', views: 24, url: ytUrl('HVa9MUmsrfk'), image: thumb('HVa9MUmsrfk'), length: '6:27' },
  { id: 'yt-one-piece', platform: 'youtube', kind: 'video', title: 'Brewek One Piece OP-17 dapet hit Shanks?!', date: '2026-10-05', views: 1_300, url: ytUrl('Uw0kuOn_SKc'), image: thumb('Uw0kuOn_SKc'), length: '17:20', with: 'Falkro' },
  { id: 'yt-weekly', platform: 'youtube', series: 'Pulse Weekly', kind: 'video', title: 'VALORANT bakal dibatasi? GTA 6 siap 60 FPS? | Pulse Weekly', date: '2026-09-27', views: 38, url: ytUrl('YUzf4KD-0_w'), image: thumb('YUzf4KD-0_w'), length: '8:29' },
  { id: 'yt-gta-trailer', platform: 'youtube', kind: 'video', title: 'GTA 6 extended look spill ending? Detail & foreshadowing yang kamu lewatkan!', date: '2026-08-30', views: 220, url: ytUrl('xgEXnyn3Lrk'), image: thumb('xgEXnyn3Lrk'), length: '9:30' },
  { id: 'yt-review', platform: 'youtube', series: 'Pulse Review', kind: 'video', title: 'Salah satu deskmat gaming paling worth it? Tenjin AO Kunai | Pulse Review', date: '2026-07-31', views: 62, url: ytUrl('0BOr11UV8-s'), image: thumb('0BOr11UV8-s'), length: '9:44' },
];

export const byId = (id: string): Work => {
  const w = works.find((x) => x.id === id);
  if (!w) throw new Error(`Unknown work: ${id}`);
  return w;
};

/** GTA 6 Indonesia, in episode order. */
export const gtaSeries = ['yt-gta-1', 'yt-gta-2', 'yt-gta-3', 'yt-gta-4', 'yt-gta-5'].map(byId);

/** Sum of "h:mm:ss" / "mm:ss" lengths, in minutes. */
export const totalMinutes = (list: Work[]) =>
  Math.round(
    list.reduce((sum, w) => {
      const parts = (w.length ?? '0').split(':').map(Number);
      const secs = parts.reduce((acc, p) => acc * 60 + p, 0);
      return sum + secs;
    }, 0) / 60,
  );
