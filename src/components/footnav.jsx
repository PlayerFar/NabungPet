/* Fixed footer navigation */
import { NavLink } from "react-router-dom";
import { House, Target, BadgeDollarSign, Gift, User } from "lucide-react";
import { FootNavSound } from "../pages/lib/soundEffect";

const items = [
  { to: "/", label: "Home", icon: House },
  { to: "/mission", label: "Quest", icon: Target },
  { to: "/savings", label: "Saving", icon: BadgeDollarSign, main: true },
  { to: "/rewards", label: "Rewards", icon: Gift },
  { to: "/account", label: "Account", icon: User },
];

export default function Footnav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white pb-[env(safe-area-inset-bottom)]">
      <ul className="flex w-full max-w-2xl mx-auto items-center justify-around px-2">
        {items.map(({ to, label, icon: Icon, main }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={to === "/"}
              aria-label={label}
              title={label}
              onClick={main ? FootNavSound : null}
              className={({ isActive }) =>
                main
                  ? `-mt-5 flex w-14 h-14 items-center justify-center rounded-full border-4 border-white text-white shadow-md ${
                      isActive ? "bg-[#537D8D]" : "bg-blue-300"
                    }`
                  : `flex w-12 h-12 items-center justify-center rounded-xl ${
                      isActive ? "text-[#537D8D] bg-gray-100" : "text-gray-400"
                    }`
              }
            >
              <Icon aria-hidden="true" className={main ? "w-7 h-7" : "w-6 h-6"} />
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
