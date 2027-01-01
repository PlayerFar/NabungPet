import { Link } from "react-router-dom";
import { History, ChartColumn, CircleHelp, Info, Target, User, ChevronRight } from "lucide-react";
import { FootNavSound } from "./lib/soundEffect";
import { UsernameProfile } from "../components/profileElement";

const menu = [
  { title: "History", to: "/account/history", icon: History },
  { title: "Statistics", to: "/account/graph", icon: ChartColumn },
  { title: "FAQ", to: "/account/faq", icon: CircleHelp },
  { title: "About Us", to: "/account/aboutus", icon: Info },
];

/* NEED BACKEND CONNECT */
const sampleUser = { name: {UsernameProfile}, petName: "Raju", exp: 1250 };

export default function Account({ user = sampleUser }) {
  return (
    <>
    <header className="w-full max-w-4xl mx-auto px-4 pt-4">
      <h1 className="font-display text-2xl font-bold text-[#537D8D]">Account</h1>
    </header>

    <div className="w-full min-h-dvh bg-gray-100 pb-24">
      <main className="w-full max-w-md mx-auto p-4 flex flex-col gap-4">

        {/*Profile Setting Div*/}
        <Link onClick={FootNavSound} to="/account/profile" aria-label="Edit profile" className="flex items-center gap-4 bg-white border-2 border-[#537D8D] rounded-2xl shadow-sm p-4 active:scale-[0.98] transition">
          <div className="w-16 h-16 shrink-0 rounded-full bg-green-100 flex items-center justify-center">
            <User aria-hidden="true" className="w-8 h-8 text-[#537D8D]" />
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="text-xl font-bold truncate">{user.name}</h1>
            <div className="flex items-center justify-center gap-5">
              <p className="min-w-0 text-sm text-gray-500 truncate">Pet: {user.petName}</p>
              <p className="shrink-0 text-sm font-bold text-orange-700">{user.exp} EXP</p>
            </div>
          </div>
          <ChevronRight aria-hidden="true" className="w-6 h-6 shrink-0 text-[#537D8D]" />
        </Link>

        {/*The four div*/}
        <nav onClick={FootNavSound} className="grid grid-cols-2 gap-4">
          {menu.map(({ title, to, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className="aspect-square flex flex-col items-center justify-center gap-3 bg-white border-2 border-[#537D8D] rounded-2xl shadow-sm p-3 text-center active:scale-95 transition-transform"
            >
              <Icon aria-hidden="true" className="w-7 h-7 text-[#537D8D]" />
              <h1 className="text-[18px] font-display font-semibold">{title}</h1>
            </Link>
          ))}
        </nav>

        <p className="text-gray-400">Made by <a href="https://github.com/PlayerFar/NabungPet" target="_blank" className="font-display text-[#38bef8]">ORIGIN5</a></p>      </main>
    </div>
    </>
  );
}