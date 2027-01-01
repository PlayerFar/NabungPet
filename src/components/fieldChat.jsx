import { useEffect, useRef, useState } from "react";
import { X, Send } from "lucide-react";
import { useAuth } from "../config/AuthContext";

// Simple replies for now. Later, replace this with a request to your backend.
async function getReply(text) {
  const t = text.toLowerCase();
  if (t.includes("halo") || t.includes("hai")) return "Halo! Mau cerita soal tabungan?";
  if (t.includes("nabung")) return "Mulai dari jumlah kecil dulu, yang penting rutin!";
  if (t.includes("streak")) return "Nabung setiap hari supaya streak kamu nggak putus.";
  if (t.includes("aku sama intan cocok ga")) return "Cocok banget ihh, chemistrynya lucu banget ❤ emang kamu jodoh kayanya.";
  return "Aku masih belajar. Coba tanya soal nabung atau streak ya!";
}

export default function FieldChat({ onClose }) {
  const [messages, setMessages] = useState([
    { id: 0, from: "bot", text: "Halo! Aku Milo. Ada yang bisa aku bantu?" },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef(null);
  const { petName } = useAuth();

  {/*For bgColor changing based on pets*/}
  const bgColorPet = {
    milo: "bg-[#537D8D]",
    mochi: "bg-[#9D9643]",
    raju: "bg-[#439D4A]"
  }
  const bgColorPetBright = {
    milo: "bg-[#38BEF8]",
    mochi: "bg-[#F8D038]",
    raju: "bg-[#38F86C]"
  }

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);


  async function send(e) {
    e.preventDefault();
    const text = input.trim();
    if (!text || typing) return;

    setMessages((m) => [...m, { id: Date.now(), from: "user", text }]);
    setInput("");
    setTyping(true);
    const reply = await getReply(text);
    setMessages((m) => [...m, { id: Date.now() + 1, from: "bot", text: reply }]);
    setTyping(false);
  }

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/30 backdrop-blur-sm p-4 font-display"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Chat with Mochi"
        onClick={(e) => e.stopPropagation()}
        className="flex h-[70dvh] w-full max-w-sm flex-col overflow-hidden rounded-2xl border-2 border-[#537D8D] bg-white shadow-lg"
        
      >
        <div className={`flex items-center justify-between px-4 py-3 text-white ${bgColorPet[petName?.toLowerCase()] ?? "bg-[#537D8D]"}`}
        >
          <h2 className="text-xl font-bold">{petName}</h2>
          <button type="button" onClick={onClose} aria-label="Close chat" className="cursor-pointer">
            <X className="w-6 h-6" />
          </button>
        </div>


        {/*The message Display System*/}
        <div className="flex-1 overflow-y-auto bg-gray-100 p-3 flex flex-col gap-2">
          {messages.map((m) => (
            <p
              key={m.id}
              className={`max-w-[80%] break-words rounded-2xl px-3 py-2 text-sm ${
                m.from === "user" ? `self-end ${bgColorPetBright[petName?.toLowerCase()] ?? "bg-[#38BEF8]"} text-white` : "self-start bg-white text-gray-700"
              }`}
            >
              {m.text}
            </p>
          ))}
          {typing && <p className="self-start text-sm text-gray-400">Mochi is typing...</p>}
          <div ref={endRef} />
        </div>

        <form onSubmit={send} className="flex gap-2 border-t border-gray-200 p-3">
          <input
            autoFocus
            value={input}
            onChange={(e) => setInput(e.target.value)}
            aria-label="Message"
            placeholder="Tulis pesan..."
            className="min-w-0 flex-1 rounded-xl border-2 border-gray-200 px-3 py-2 focus:border-[#537D8D] focus:outline-none"
          />
          <button type="submit" aria-label="Send" className={`rounded-xl  ${bgColorPetBright[petName?.toLowerCase()] ?? "bg-[#38BEF8]"} px-4 text-white cursor-pointer active:scale-95`}>
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
}