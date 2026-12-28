import { Flame, Check } from "lucide-react";

const styles = {
  done: "bg-orange-500 border-orange-500 text-white",
  today: "bg-white border-dashed border-orange-500",
  empty: "bg-gray-100 border-gray-200",
};

const labels = {
  done: "selesai",
  today: "hari ini, belum selesai",
  empty: "belum diisi",
};

function getWeek(count, todayDone) {
  const todayIndex = (new Date().getDay() + 6) % 7; // Monday = 0
  const lastDone = todayDone ? 0 : 1; // days ago of the latest streak day

  return ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((day, i) => {
    const daysAgo = todayIndex - i;
    let status = "empty";
    if (daysAgo >= lastDone && daysAgo < lastDone + count) status = "done";
    else if (daysAgo === 0) status = "today";
    return { day, status };
  });
}

/* NEED BACKEND CONNECT: replace the default values with API data */
export default function StreakCard({ count = 16, todayDone = false, onSave }) {
  const week = getWeek(count, todayDone);

  return (
    <header className="w-full bg-orange-50 border-b-2 border-orange-200 rounded-b-3xl px-4 py-6">
      <div className="max-w-md mx-auto flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display font-bold text-6xl text-orange-600 leading-none">
              {count}
            </h1>
            <p className="mt-1 text-lg font-semibold text-gray-800">hari beruntun</p>
          </div>
          <Flame
            aria-hidden="true"
            className={`w-24 h-24 ${
              todayDone ? "fill-orange-400 text-orange-600" : "fill-gray-200 text-gray-400"
            }`}
          />
        </div>

        <ul className="grid grid-cols-7 gap-1 bg-white rounded-2xl p-3">
          {week.map(({ day, status }) => (
            <li key={day} className="flex flex-col items-center gap-1">
              <span className="text-xs font-medium text-gray-500">{day}</span>
              <span
                role="img"
                aria-label={labels[status]}
                className={`w-9 h-9 rounded-full border-2 flex items-center justify-center ${styles[status]}`}
              >
                {status === "done" && <Check className="w-5 h-5" strokeWidth={3} />}
              </span>
            </li>
          ))}
        </ul>

        {todayDone ? (
          <p className="text-center font-semibold text-gray-700">
            Mantap, hari ini sudah aman!
          </p>
        ) : (
          <button
            type="button"
            onClick={onSave}
            className="w-full rounded-2xl bg-orange-600 border-b-4 border-orange-800 py-3 text-lg font-bold text-white active:border-b-0 active:translate-y-1"
          >
            Nabung sekarang
          </button>
        )}
      </div>
    </header>
  );
}
