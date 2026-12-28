import { Link } from "react-router-dom";
import { History, ChartColumn, CircleHelp, Settings, User } from "lucide-react";

const menu = [
  { title: "History", to: "/savings/history", icon: History },
  { title: "Statistics", to: "/account/graph", icon: ChartColumn },
  { title: "FAQ", to: "/faq", icon: CircleHelp },
  { title: "Settings", to: "/settings", icon: Settings },
];

/* NEED BACKEND CONNECT */
const sampleUser = { name: "FAreed", petName: "Raju", exp: 1250 };

export default function Account({ user = sampleUser }) {
  return (
    <div className="w-full min-h-dvh bg-gray-100 pb-24">
      <main className="w-full max-w-md mx-auto p-4 flex flex-col gap-4">
        <section className="flex items-center gap-4 bg-white border-2 border-[#537D8D] rounded-2xl shadow-sm p-4">
          <div className="w-16 h-16 shrink-0 rounded-full bg-green-100 flex items-center justify-center">
            <User aria-hidden="true" className="w-8 h-8 text-[#537D8D]" />
          </div>
          
          <div className="flex-1 min-w-0">
            <h1 className="text-xl font-display font-bold truncate">{user.name}</h1>
            <p className="text-sm text-gray-500 truncate">Pet: {user.petName}</p>
          </div>
          <p className="shrink-0 rounded-full bg-orange-100 px-3 py-1 text-sm font-bold text-orange-700">
            {user.exp} EXP
          </p>
        </section>

        <nav className="grid grid-cols-2 gap-4">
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
  );
}