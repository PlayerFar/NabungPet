import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";

const rupiah = (n) => `Rp. ${n.toLocaleString("id-ID")}`;
const sorts = ["Newest", "Oldest", "Biggest"];

export default function History() {

    {/*Still a dummy  data, NEED TO CONNET TO SUPABASE
      WSIDACD: Add sort, so just recent save history that appear
      */}
    const [history] = useState([
      { id: 1, date: "27-12-2026", amount: 20000 },
      { id: 2, date: "26-12-2026", amount: 30000 },
      { id: 3, date: "25-12-2026", amount: 10000 },
      { id: 4, date: "4-8-2026", amount: 150000 },
      { id: 5, date: "4-7-2026", amount: 250000 },
      { id: 6, date: "4-1-2002", amount: 2000 },
      { id: 7, date: "TempoDoeloe", amount: 5000000 },
    ])

    const totalSavings = history.reduce((total, item) => total + item.amount, 0);

    const [listOpen, setListOpen] = useState(null);
    const [sort, setSort] = useState("Newest");
    const [hidden, setHidden] = useState(false);
    const navigate = useNavigate();

    // data arrives newest first
    const shown = [...history];
    if (sort === "Oldest") shown.reverse();
    if (sort === "Biggest") shown.sort((a, b) => b.amount - a.amount);

    return (
        <div className="pb-24">
        <div className="flex items-center gap-2 px-5 pt-5">
          <button type="button" onClick={() => navigate(-1)} aria-label="Back" className="p-2 -ml-2 text-[#537D8D] cursor-pointer">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="font-display font-bold text-xl text-[#537D8D]">Saving History</h1>
        </div>

        <div className="rounded-xl shadow-lg p-4 m-5 border-2 border-[#537D8D] bg-white flex items-center justify-between gap-2">
            <h2 className="font-sans font-semibold p-2 text-xl">Total Savings: {hidden ? "Rp. ••••••" : rupiah(totalSavings)}</h2>
            <button type="button" onClick={() => setHidden(!hidden)} aria-label={hidden ? "Show total" : "Hide total"} className="p-2 text-[#537D8D] cursor-pointer active:scale-90">
              {hidden ? <EyeOff className="w-6 h-6" /> : <Eye className="w-6 h-6" />}
            </button>
        </div>

        <div className="flex gap-2 px-5 pb-3">
          {sorts.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={sort === name}
              onClick={() => setSort(name)}
              className={`rounded-full border-2 border-[#537D8D] px-4 py-1 text-sm font-semibold font-display cursor-pointer transition active:scale-95 ${
                sort === name ? "bg-[#537D8D] text-white" : "bg-white text-[#537D8D]"
              }`}
            >
              {name}
            </button>
          ))}
        </div>

        <ul className="accordion bg-gray-100">
        {shown.map((item) => (
            <li key={item.id} className="shadow-lg p-4 border-b-2 border-[#537D8D] bg-white">
                <button
                  onClick={() => setListOpen(listOpen === item.id ? null : item.id)}
                  aria-expanded={listOpen === item.id}
                  className="flex cursor-pointer items-center gap-3 w-full text-left font-semibold font-display"
                >
                  <span className={`text-2xl text-[#537D8D] font-display w-4 text-center transition-transform duration-300 ${listOpen === item.id ? "rotate-180" : ""}`}>
                    {listOpen === item.id ? "-" : "+"}
                  </span>
                  {item.date}
                </button>
                <div className={`accordion-content ${listOpen === item.id ? "active" : ""}`}>
                  <p>{rupiah(item.amount)}</p>
                  <div className="h-2 mt-2 rounded-full bg-gray-200">
                    <div className="h-2 rounded-full bg-[#ff7a55]" style={{ width: `${(item.amount / totalSavings) * 100}%` }}></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{Math.round((item.amount / totalSavings) * 100)}% of your total</p>
                </div>  
            </li>
        ))}
        </ul>
        </div>
    )
}
