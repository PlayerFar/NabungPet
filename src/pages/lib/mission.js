// src/lib/missions.js: shared by Home and Mission so both show the same questions
const dailyPool = [
  "Gimana kondisi keuangan kamu hari ini?",
  "Hari ini paling banyak keluar uang buat apa?",
  "Ada jajan yang bisa kamu tahan hari ini?",
  "Berapa uang yang berhasil kamu sisihkan hari ini?",
  "Besok mau hemat di bagian apa?",
];

export function getDailyMissions() {
  const d = new Date();
  const day = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000;
  const rank = (i) => Math.abs(Math.sin(day * 31 + i) * 10000) % 1;

  return dailyPool
    .map((question, i) => ({ question, order: rank(i) }))
    .sort((a, b) => a.order - b.order)
    .slice(0, 2)
    .map(({ question }) => ({ id: `d${day}:${question}`, question }));
}

export function loadAnswers() {
  try {
    return JSON.parse(localStorage.getItem("missions")) || {};
  } catch {
    return {};
  }
}