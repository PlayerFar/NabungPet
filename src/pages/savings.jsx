import { useState } from "react";
import { Link } from "react-router-dom";
import { PetStat } from "./rewards";

export default function Savings() {

  {/*Still a dummy  data, NEED TO CONNET TO SUPABASE
    WSIDACD: Add sort, so just recent save history that appear
    */}
  const [history, setHistory] = useState([
    { id: 1, date: "27-12-2026", amount: 20000 },
    { id: 2, date: "26-12-2026", amount: 30000 },
    { id: 3, date: "25-12-2026", amount: 10000 },
    { id: 4, date: "4-8-2026", amount: 150000 },
    { id: 5, date: "4-7-2026", amount: 250000 },
    { id: 6, date: "4-1-2002", amount: 2000 },
    { id: 7, date: "TempoDoeloe", amount: 25000000 },
  ])

  const [listOpen, setListOpen] = useState(null);

  return (
    <>
    <section className="pt-5 flex flex-row gap-3 sm:gap-4 p-3 sm:p-4 w-full max-w-4xl mx-auto font-display items-stretch">
      <div className="flex-1 flex items-center justify-center rounded-xl p-4 sm:p-6 min-h-40 sm:min-h-48 bg-[#38bef8] hover:bg-blue-500 active:scale-95 transition-all duration-200 cursor-pointer shadow-md hover:shadow-lg select-none">
        <h2 className="text-white font-bold font-display text-base sm:text-lg md:text-2xl text-center">
          Add Savings
        </h2>
      </div>

      <div className="flex-1 flex flex-col gap-3 sm:gap-4 justify-center">
        <div className="flex-1 flex items-center justify-center rounded-xl p-4 sm:p-6 bg-[#537D8D] hover:bg-blue-500 active:scale-95 transition-all duration-200 cursor-pointer shadow-md hover:shadow-lg select-none">
          <Link to="/savings/history" className="text-white text-[20px] font-bold font-display text-sm sm:text-base md:text-lg text-center">
            See saving history
          </Link>
        </div>

        <div className="flex-1 flex items-center justify-center rounded-xl p-4 sm:p-6 bg-[#ff7a55] hover:bg-blue-500 active:scale-95 transition-all duration-200 cursor-pointer shadow-md hover:shadow-lg select-none">
          <h2 className="text-white font-bold font-display text-sm sm:text-base md:text-lg text-center">
            Streaks: 20d 🔥
          </h2>
        </div>
      </div>
    </section>
    <ul className="accordion bg-gray-100">
    {history.slice(0, 5).map((item) => (
        <li key={item.id} className="shadow-lg p-4 border-b-2 border-[#537D8D] bg-white">
            <button
              onClick={() => setListOpen(listOpen === item.id ? null : item.id)}
              className="flex cursor-pointer items-center gap-3 w-full text-left font-semibold font-display"
            >
              <span className="text-2xl text-[#537D8D] font-display">
                {listOpen === item.id ? "-" : "+"}
              </span>
              {item.date}
            </button>
            <div className={`accordion-content ${listOpen === item.id ? "active" : ""}`}>
              <p>Rp. {item.amount.toLocaleString("id-ID")}</p>
            </div>  
        </li>
    ))}
    </ul>
    <section>
      {/*NEED CONNECT SUPABASE*/}
      <div className="rounded-xl shadow-lg p-4 m-5 border-2 border-[#537D8D] bg-white">
        <PetStat name="EXP" value={60} color="bg-[#ff7a55]" />
      </div>
    </section>
    </>
  );
}