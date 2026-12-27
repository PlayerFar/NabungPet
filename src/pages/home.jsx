/* Main page */

import Field from "../components/field";
import Footnav from "../components/footnav";
import Header from "../components/header";
import { Link } from "react-router-dom";
import { PetStat } from "./rewards";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header exp={1250} />

      <main className="flex-1 flex flex-col items-center justify-center px-4 py-8 gap-6 max-w-md mx-auto w-full">
        {/* Pet Field */}
        <div className="w-full flex justify-center">
          <Field />
        </div>

        {/* Title & Streak */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold font-display text-[#537D8D]">
            NabungPet
          </h1>
          <p className="text-gray-600 text-sm">
            Welcome back, let's make our future from now!
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#ff7a55] text-white rounded-full font-display font-semibold shadow-sm mt-2">
            <span>Your Streak: 1000</span>
            <span>🔥</span>
          </div>
        </div>

        {/* Daily Mission Card */}
        <div className="w-full shadow-xl rounded-2xl p-5 bg-blue-100 border border-blue-200">
          <div className="flex items-center justify-between mb-3">
            <Link to="/mission" href="#" className="text-lg font-bold font-display text-[#537D8D]">
              Daily Mission
            </Link>
          </div>

          <ul className="space-y-2">
            <li className="flex items-center gap-3 bg-white/70 px-3 py-2 rounded-xl text-gray-800 font-medium shadow-sm">
              <input type="checkbox" className="w-4 h-4 accent-[#537D8D] rounded" />
              <span>Makan Baso</span>
            </li>
            <li className="flex items-center gap-3 bg-white/70 px-3 py-2 rounded-xl text-gray-800 font-medium shadow-sm">
              <input type="checkbox" className="w-4 h-4 accent-[#537D8D] rounded" />
              <span>Workout</span>
            </li>
            <li className="flex items-center gap-3 bg-white/70 px-3 py-2 rounded-xl text-gray-800 font-medium shadow-sm">
              <input type="checkbox" className="w-4 h-4 accent-[#537D8D] rounded" />
              <span>Nabung</span>
            </li>
          </ul>
        </div>

        <div className="ticks"></div>
      </main>

      {/* Bottom Navigation */}
      <Footnav />
    </div>
  );
}