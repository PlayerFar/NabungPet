import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../config/AuthContext";
import { PetStat } from "./rewards";
import { scanBill } from "./lib/scanBill";
import ClickSound from "./lib/soundEffect";
import { SavingSound, SavingSoundFail } from "./lib/soundEffect";

export default function Savings() {

  {/*Still a dummy  data, NEED TO CONNET TO SUPABASE
    WSIDACD: Add sort, so just recent save history that appear
    */}
  const [history, setHistory] = useState([
    { id: 1, date: "27-12-2026", amount: 20000 },
    { id: 2, date: "26-12-2026", amount: 30000 },
    { id: 3, date: "22-12-2026", amount: 10000 },
    { id: 4, date: "4-8-2026", amount: 150000 },
    { id: 5, date: "4-7-2026", amount: 250000 },
    { id: 6, date: "4-1-2002", amount: 2000 },
    { id: 7, date: "TempoDoeloe", amount: 25000000 },
  ])

  const [listOpen, setListOpen] = useState(null);
  const {streak} = useAuth();

  {/*For handling the upload and scan*/}
  const fileInput = useRef(null);
  const [scanning, setScanning] = useState(false);
  const [popup, setPopup] = useState(null);

  async function handleUpload(e) {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;

    setScanning(true);
    try {
      const { amount, date } = await scanBill(file);
      if (!amount || !date) throw new Error("Amount or date not found");

      const newSave = {
        id: Date.now(),
        date: date.split("-").reverse().join("-"), // 2026-12-25 → 25-12-2026
        amount,
      };
      setHistory((prev) => [newSave, ...prev]); // newest upload on top
      setPopup("success");
      SavingSound();
    } catch (err) {
      console.error(err);
      setPopup("failed");
      SavingSoundFail();
    } finally {
      setScanning(false);
    }
  }


  return (
    <>

    <header className="bg-white w-full max-w-4xl mx-auto px-4 pt-4">
      <h1 className="font-display text-2xl font-bold text-[#537D8D]">Savings</h1>
    </header>

    <section className="bg-white pt-5 flex flex-row gap-3 sm:gap-4 p-3 sm:p-4 w-full max-w-4xl mx-auto font-display items-stretch">
            <button
        type="button"
        onClick={() => {fileInput.current.click(), ClickSound()}}
        disabled={scanning}
        className="flex-1 flex items-center justify-center rounded-xl text-[20px] font-display p-4 sm:p-6 min-h-40 sm:min-h-48 bg-[#38bef8] hover:bg-blue-500 transition-all duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-wait shadow-md hover:shadow-lg select-none border-blue-400 border-b-4 active:border-b-0 active:translate-y-1"
      >
        <span className="text-white text-[20px] font-bold font-display text-base sm:text-lg md:text-2xl text-center">
          {scanning ? "Scanning..." : "Add Savings"}
        </span>
      </button>
      <input ref={fileInput} type="file" accept="image/*" onChange={handleUpload} className="hidden" />

      <div className="flex-1 flex flex-col gap-3 sm:gap-4 justify-center">
        <div className="flex-1 flex items-center justify-center rounded-xl p-4 sm:p-6 bg-[#537D8D] hover:bg-blue-500 transition-all duration-200 cursor-pointer shadow-md hover:shadow-lg select-none hover:border-blue-400 border-black-800 border-b-4 active:border-b-0 active:translate-y-1">
          <Link to="/account/history" onClick={ClickSound} className="text-white text-[20px] font-bold font-display text-sm sm:text-base md:text-lg text-center">
            History
          </Link>
        </div>

        <div className="flex-1 flex items-center justify-center rounded-xl p-4 sm:p-6 bg-[#ff7a55] hover:bg-blue-500 transition-all duration-200 cursor-pointer shadow-md hover:shadow-lg select-none hover:border-blue-400 border-amber-600 border-b-4 active:border-b-0 active:translate-y-1">
          <h2 className="text-white font-bold font-display text-sm sm:text-base md:text-lg text-center">
            Streaks: {streak} 🔥
          </h2>
        </div>
      </div>
    </section>
    <ul className="accordion bg-gray-100">
    {history.slice(0, 5).map((item, index) => (
        <li key={item.id} className="shadow-lg p-4 border-b-2 border-[#537D8D] bg-white">
            <button
              onClick={() => setListOpen(listOpen === item.id ? null : item.id)}
              className="flex cursor-pointer items-center gap-3 w-full text-left font-semibold font-display"
            >
              <span className="text-2xl text-[#537D8D] font-display">
                {listOpen === item.id ? "-" : "+"}
              </span>
              <span>
                {index === 0 ? `${item.date} *Recent` : item.date}
              </span>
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

    {/*POPUP FOR SCANBILL*/}
    {popup && (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm p-4">
        <div role="dialog" aria-modal="true" className="w-full max-w-xs rounded-xl border-2 border-[#537D8D] bg-white p-6 text-center shadow-lg font-display">
          <h2 className="mt-3 text-xl font-bold font-display text-[#537D8D]">
            {popup === "success" ? "Upload succeeded!" : "Upload failed"}
          </h2>
          <p className="mt-1 text-sm text-gray-600">
            {popup === "success" ? "Your savings have been added." : "Please try again with a clearer picture."}
          </p>
          <button
            type="button"
            autoFocus
            onClick={() => {setPopup(null);ClickSound()}}
            className={`mt-5 w-full rounded-xl p-3 font-bold text-white shadow-md cursor-pointer active:border-b-0 border-b-2 border-gray-200 active:scale-95 transition-all duration-200 ${
              popup === "success" ? "bg-[#38bef8]" : "bg-[#ff7a55]"
            }`}
          >
            {popup === "success" ? "OK" : "Try again"}
          </button>
        </div>
      </div>
    )}

    </>
  );
}