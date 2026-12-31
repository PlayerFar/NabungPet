/* Statistics page */

import { useState } from "react";
import { ChartLine, ChartColumn, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import LineVer, { BarVer } from "./../../components/chart";

import Pet from "./../../assets/pet0.png";
import Header from "../../components/header";
import ClickSound from "../lib/soundEffect";

const card = "border-2 border-[#537D8D] bg-white rounded-2xl shadow-sm p-4";

export default function Graph() {
  const navigate = useNavigate();
  const [currentChart, setCurrentChart] = useState("line");
  const isLine = currentChart === "line";
  const Chart = isLine ? LineVer : BarVer;
  const NextIcon = isLine ? ChartColumn : ChartLine; // icon of the chart you switch to

  return (
    <div className="w-full min-h-dvh bg-gray-100 pb-24">
      <Header pageName="Statistics" />

      <main className="w-full max-w-md mx-auto px-4 mt-5 flex flex-col gap-4">
        <section className={card}>
          <div className="w-full h-64 flex justify-center">
            <Chart width="100%" height="100%" />
          </div>
        </section>

        {/* NEED BACKEND CONNECT */}
        <section className="grid grid-cols-2 gap-4">
          <div className={card}>
            <strong className="text-2xl font-display">🔥 16 Hari</strong>
            <p className="text-sm text-gray-500">Total: 2.000.000</p>
          </div>
          <div className={`${card} flex flex-col items-center gap-2`}>
            <img src={Pet} alt="Raju the pet" className="w-14 h-14 rounded-full bg-green-100 object-contain" />
            <p className="text-sm font-semibold">Raju (Snivy)</p>
          </div>
        </section>
      </main>

      {/*Changing graph button*/}
      <button
        type="button"
        onClick={() => {setCurrentChart(isLine ? "bar" : "line"), {ClickSound}}}
        aria-label={isLine ? "Show bar chart" : "Show line chart"}
        className="fixed top-12 right-6 z-50 w-14 h-14 rounded-full bg-[#ff7a55] text-white shadow-lg flex items-center justify-center hover:bg-orange-700 active:scale-95 transition"
      >
        <NextIcon aria-hidden="true" className="w-7 h-7" />
      </button>
    </div>
  );
}
