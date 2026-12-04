// Cerita Pendek Terbaik untuk Animasi AI
// Entry: u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6
// Program deterministik: menulis satu cerita pendek orisinal ke /output/entry.txt.
// Tanpa network, tanpa input acak, tanpa waktu — dua run menghasilkan byte yang sama.

import { mkdirSync, writeFileSync } from "node:fs";

const STORY =
  "Setiap senja, Raka menaruh satu lampion kertas di sungai. Satu lampion " +
  "untuk setiap hari ibunya merantau. Lampion-lampion itu berlayar pelan, " +
  "cahayanya bergetar di air yang hitam, dan Raka membayangkan ibunya " +
  "melihat cahaya itu dari kota yang lampunya tak pernah padam.\n\n" +
  "Malam ini angin kencang. Satu lampion terbalik; apinya padam sebelum " +
  "sempat jauh. Raka menahan napas. Lalu ia melihatnya: di ujung jembatan, " +
  "sesosok perempuan berdiri, memegang lampion yang sama — basah, tapi " +
  "masih menyala.\n\n" +
  "'Buk,' bisik Raka.\n\n" +
  "Ibunya mengangkat lampion itu tinggi-tinggi. Cahayanya memantul di " +
  "sungai, di jembatan, di mata mereka berdua — lebih terang dari semua " +
  "lampion yang pernah berlayar.";

const OUT_DIR = "/output";
const OUT_PATH = `${OUT_DIR}/entry.txt`;

function main(): void {
  // Gate dari kit RULES.txt: /output/entry.txt harus UTF-8, 1-1000 karakter,
  // dan bukan hanya spasi. Gagalkan run lebih awal daripada menulis entry invalid.
  const length = [...STORY].length;
  if (length < 1 || length > 1000) {
    throw new Error(`story length ${length} is outside the 1-1000 gate`);
  }
  if (STORY.trim().length === 0) {
    throw new Error("story must not be only whitespace");
  }
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_PATH, STORY, "utf8");
}

main();
