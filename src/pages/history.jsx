import { useState } from "react";

export default function History() {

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
      { id: 7, date: "TempoDoeloe", amount: 5000000 },
    ])

    const totalSavings = history.reduce((total, item) => total + item.amount, 0);

    const [listOpen, setListOpen] = useState(null);

    return (
        <>
        <h1 className="font-display font-bold p-5 m-5 text-2xl text-[#537D8D]">Saving History</h1>
        <div className="rounded-xl shadow-lg p-4 m-5 border-2 border-[#537D8D] bg-white">
            <h2 className="font-sans font-semibold p-2 m-2 text-xl text-black-750">Total Savings: Rp. {totalSavings}</h2>
        </div>
        <ul className="accordion bg-gray-100">
        {history.map((item) => (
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
        </>
    )
}