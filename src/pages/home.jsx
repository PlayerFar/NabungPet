/* Main page */
import { Link } from "react-router-dom";
import { Check, ChevronRight } from "lucide-react";
import Field from "../components/field";
import Footnav from "../components/footnav";
import { PetStat } from "./rewards";
import { getDailyMissions, loadAnswers } from "./lib/mission"
import ClickSound from "./lib/soundEffect";
import { useAuth } from "../config/AuthContext";

/* NEED BACKEND CONNECT */
const history = [
  { id: 1, date: "27-12-2026", amount: 20000 },
  { id: 2, date: "26-12-2026", amount: 30000 },
  { id: 3, date: "22-12-2026", amount: 10000 },
];
const balance = 5460000;
const streak = 16;

const rupiah = (n) => `Rp. ${n.toLocaleString("id-ID")}`;
const card = "w-full rounded-2xl border-2 border-[#537D8D] bg-white p-4 shadow-sm";

export default function HomePage() {
  
  const {username, petName, streak, exp} = useAuth(); 

  const missions = getDailyMissions();
  const answers = loadAnswers();

  return (
    <div className="min-h-dvh bg-gray-100 pb-24 font-display">
      <Field />

      <main className="w-full max-w-md mx-auto p-4 flex flex-col gap-4">
        <section className={card}>
          <p className="text-sm text-gray-500">Balance</p>
          <p className="text-3xl font-bold text-[#537D8D]">{rupiah(balance)}</p>
          <ul className="mt-3 border-t border-gray-200">
            {history.slice(0, 3).map((item) => (
              <li key={item.id} className="flex justify-between pt-2 text-sm">
                <span className="text-gray-500">{item.date}</span>
                <span className="font-semibold text-green-600">+ {rupiah(item.amount)}</span>
              </li>
            ))}
          </ul>
        </section>

        <Link to="/savings" onClick={ClickSound} className="w-full rounded-xl border-b-4 border-blue-400 bg-[#38bef8] py-3 text-center text-lg font-bold text-white active:translate-y-1 active:border-b-0">
          Add Savings
        </Link>

        <section className={`${card} flex flex-col gap-3`}>
          <p className="self-start rounded-full bg-[#ff7a55] px-4 py-1 font-semibold text-white">
            Streak: {streak} 🔥
          </p>
          <p className="font-display font-bold text-2xl">{petName}</p>
          <PetStat name="Happiness" value={75} color="bg-green-500" />
          <PetStat name="Energy" value={60} color="bg-blue-500" />
        </section>

        <section className={`${card} flex flex-col gap-2`}>
          <Link to="/mission" className="flex items-center justify-between text-lg font-bold text-[#537D8D]">
            Daily Mission <ChevronRight className="w-5 h-5" />
          </Link>
          {missions.map(({ id, question }) => (
            <Link key={id} to="/mission" className="flex items-center justify-between gap-3 rounded-xl bg-gray-100 px-3 py-2">
              <span className={answers[id] ? "text-gray-400" : ""}>{question}</span>
              {answers[id] && <Check aria-label="Done" className="w-5 h-5 shrink-0 text-green-600" />}
            </Link>
          ))}
        </section>
      </main>

      <Footnav />
    </div>
  );
}