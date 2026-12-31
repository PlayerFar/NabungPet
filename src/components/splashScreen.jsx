import { useEffect, useState } from "react";
import Pet from "./../assets/pet0.png"

export default function SplashScreen() {
  const [show, setShow] = useState(() => !sessionStorage.getItem("splashSeen"));
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (!show) return;
    const fade = setTimeout(() => setFading(true), 1500);
    const hide = setTimeout(() => {
      sessionStorage.setItem("splashSeen", "yes");
      setShow(false);
    }, 2000);

    return () => {
      clearTimeout(fade);
      clearTimeout(hide);
    };
  }, [show]);

  if (!show) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center gap-4 bg-orange-50 transition-opacity duration-500 ${
        fading ? "opacity-0" : "opacity-100"
      }`}
    >
      <img src={Pet} alt="" className="w-32 h-32 object-contain animate-bounce" />
      <h1 className="font-display text-4xl font-bold text-[#537D8D]">NabungPet</h1>
      <p className="text-gray-400">Made by <a href="https://github.com/PlayerFar/NabungPet" target="_blank" className="font-display text-[#38bef8]">ORIGIN5</a></p>
    </div>
  );
}