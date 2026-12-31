/* Mission page */
import { useState, useEffect } from "react";
import { Check, ChevronRight, Trophy } from "lucide-react";
import ClickSound from "./lib/soundEffect";

const dailyPool = [
  "Gimana kondisi keuangan kamu hari ini?",
  "Hari ini paling banyak keluar uang buat apa?",
  "Ada jajan yang bisa kamu tahan hari ini?",
  "Berapa uang yang berhasil kamu sisihkan hari ini?",
  "Besok mau hemat di bagian apa?",
];

// Same day number = same "random" pick, so it only changes at local midnight
function dayNumber() {
  const d = new Date();
  return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000;
}

function pick(pool, seed, count) {
  const rank = (i) => Math.abs(Math.sin(seed * 31 + i) * 10000) % 1;
  return pool
    .map((text, i) => ({ text, order: rank(i) }))
    .sort((a, b) => a.order - b.order)
    .slice(0, count)
    .map((item) => item.text);
}

// One-time achievements: they never reset
const achievements = [
  { id: "login100", title: "Login 100 hari", stat: "loginDays", target: 100 },
  { id: "save1jt", title: "Nabung Rp 1.000.000", stat: "totalSaved", target: 1000000 },
];

function loadUnlocked() {
  try {
    return JSON.parse(localStorage.getItem("achievements")) || [];
  } catch {
    return [];
  }
}

function loadAnswers() {
  try {
    return JSON.parse(localStorage.getItem("missions")) || {};
  } catch {
    return {};
  }
}

export default function Mission({ count = 16, todayDone = false, loginDays = 12, totalSaved = 460000 }) {
  const today = dayNumber();

  // No freeze, so streak days are consecutive: count tells how many fall in this week
  const todayIndex = (new Date().getDay() + 6) % 7; // Monday = 0
  const weekDays = Math.min(count, todayIndex + (todayDone ? 1 : 0));

  /* NEED BACKEND CONNECT: move answers to Supabase */
  const [answers, setAnswers] = useState(loadAnswers);
  const [active, setActive] = useState(null);
  const [text, setText] = useState("");

  /* NEED BACKEND CONNECT: unlocked achievements belong to the account */
  const stats = { loginDays, totalSaved };
  const [unlocked, setUnlocked] = useState(loadUnlocked);

  useEffect(() => {
    const earned = achievements
      .filter((a) => stats[a.stat] >= a.target && !unlocked.includes(a.id))
      .map((a) => a.id);
    if (earned.length === 0) return;

    const updated = [...unlocked, ...earned];
    setUnlocked(updated);
    try {
      localStorage.setItem("achievements", JSON.stringify(updated));
    } catch {
      // storage unavailable
    }
  }, [loginDays, totalSaved, unlocked]);

  const groups = [
    { title: "Daily Mission", key: `d${today}`, list: pick(dailyPool, today, 2) },
  ];

  function openMission(id, question) {
    setActive({ id, question });
    setText(answers[id] || "");
  }

  function submit() {
    const updated = { ...answers, [active.id]: text.trim() };
    setAnswers(updated);
    try {
      localStorage.setItem("missions", JSON.stringify(updated));
    } catch {
      // storage unavailable: answers stay until the page closes
    }
    setActive(null);
  }

  return (
    <div className="w-full min-h-dvh bg-gray-100 pb-24">
      <main className="w-full max-w-md mx-auto p-4 flex flex-col gap-6">

        {groups.map((group) => (
          <section key={group.title} className="flex flex-col gap-3">
            <h2 className="font-display font-bold text-lg text-[#537D8D]">{group.title}</h2>
            {group.list.map((question) => {
              const id = `${group.key}:${question}`;
              const done = Boolean(answers[id]);
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => openMission(id, question)}
                  className="flex items-center justify-between gap-3 text-left bg-white border-2 border-[#537D8D] rounded-2xl shadow-sm p-4 cursor-pointer active:scale-[0.98] transition"
                >
                  <span className={`font-display font-semibold ${done ? "text-gray-400" : ""}`}>{question}
                  </span>
                  {done ? (
                    <Check aria-label="Done" className="w-6 h-6 shrink-0 text-green-600" />
                  ) : (
                    <ChevronRight aria-hidden="true" className="w-6 h-6 shrink-0 text-[#537D8D]" />
                  )}
                </button>
              );
            })}
          </section>
        ))}

        <section className="flex flex-col gap-3">
          <h2 className="font-display font-bold text-lg text-[#537D8D]">Weekly Mission</h2>
          <div className="bg-white border-2 border-[#537D8D] rounded-2xl shadow-sm p-4 font-display">
            <div className="flex items-center justify-between gap-3">
              <p className="font-semibold">Jaga streak 7 hari minggu ini</p>
              {weekDays === 7 ? (
                <Check aria-label="Done" className="w-6 h-6 shrink-0 text-green-600" />
              ) : (
                <span className="shrink-0 text-sm text-gray-500">{weekDays}/7</span>
              )}
            </div>
            <div className="mt-3 h-3 rounded-full bg-gray-200">
              <div className="h-3 rounded-full bg-[#ff7a55]" style={{ width: `${(weekDays / 7) * 100}%` }}></div>
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="font-display font-bold text-lg text-[#537D8D]">Achievement</h2>
          {achievements.map((a) => {
            const done = unlocked.includes(a.id);
            const value = done ? a.target : Math.min(stats[a.stat], a.target);
            return (
              <div key={a.id} className="flex items-center gap-4 bg-white border-2 border-[#537D8D] rounded-2xl shadow-sm p-4 font-display">
                <Trophy aria-hidden="true" className={`w-10 h-10 shrink-0 ${done ? "text-yellow-500 fill-yellow-300" : "text-gray-300"}`} />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold">{a.title}</p>
                  <div className="mt-2 h-3 rounded-full bg-gray-200">
                    <div className="h-3 rounded-full bg-yellow-400" style={{ width: `${(value / a.target) * 100}%` }}></div>
                  </div>
                  <p className="mt-1 text-xs text-gray-500">
                    {done ? "Unlocked" : `${value.toLocaleString("id-ID")} / ${a.target.toLocaleString("id-ID")}`}
                  </p>
                </div>
              </div>
            );
          })}
        </section>
      </main>

      {active && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/30 backdrop-blur-sm p-4">
          <div role="dialog" aria-modal="true" aria-labelledby="mission-question" className="w-full max-w-sm rounded-2xl border-2 border-[#537D8D] bg-white p-5 shadow-lg font-display">
            <h2 id="mission-question" className="text-lg font-bold text-[#537D8D]">{active.question}</h2>
            <textarea
              autoFocus
              rows={4}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Tulis di sini..."
              className="mt-3 w-full rounded-xl border-2 border-gray-200 p-3 focus:border-[#537D8D] focus:outline-none"
            />
            <div className="mt-3 flex gap-3">
              <button type="button" onClick={() => {setActive(null); ClickSound()}} className="flex-1 rounded-xl bg-gray-100 border-b-4 border-gray-300 py-3 font-bold text-gray-600 cursor-pointer active:border-b-0 active:translate-y-1">
                Cancel
              </button>
              <button type="button" onClick={() => {submit(); ClickSound()}} disabled={!text.trim()} className="flex-1 rounded-xl bg-[#38bef8] border-b-4 border-blue-400 py-3 font-bold text-white cursor-pointer active:border-b-0 active:translate-y-1 disabled:opacity-50">
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}