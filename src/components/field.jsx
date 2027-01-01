import { useState } from "react";
import bgMorning from "./../assets/bg-morning.jpg";
import bgAfternoon from "./../assets/bg-afternoon.jpg";
import bgNight from "./../assets/bg-night.jpg";
import Pet from "./../assets/pet0.png";
import FieldChat from "./fieldChat"; // match your file name and folder

/*Function for changing background based on time*/
function ChangeBg() {
  const userHour = new Date().getHours();

  if (userHour >= 6 && userHour < 15) return bgMorning;
  if (userHour >= 15 && userHour < 18) return bgAfternoon;
  return bgNight;
}

export default function Field() {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <div
      className="relative w-full h-[60dvh] shrink-0 bg-cover bg-center rounded-b-xl"
      style={{ backgroundImage: `url(${ChangeBg()})` }}
    >
      <button
        type="button"
        onClick={() => setChatOpen(true)}
        aria-label="Chat with your pet"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 cursor-pointer active:scale-95"
      >
        <img src={Pet} alt="" className="w-28 h-28 object-contain" />
      </button>

      {chatOpen && <FieldChat onClose={() => setChatOpen(false)} />}
    </div>
  );
}