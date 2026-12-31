/* FAQ page */
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Header from "../../components/header";
import ClickSound from "../lib/soundEffect";

const faqs = [
  { id: 1, q: "Gimana cara nambah tabungan?", a: "Buka halaman Saving, tekan Add Savings, lalu upload foto buktinya." },
  { id: 2, q: "Kenapa upload aku gagal?", a: "Pastikan fotonya jelas, lalu jumlah dan tanggalnya kelihatan." },
  { id: 3, q: "Apa itu streak?", a: "Jumlah hari berturut-turut kamu menabung. Kalau terlewat sehari, streak mulai lagi dari awal." },
  { id: 4, q: "Apa bedanya misi harian dan mingguan?", a: "Misi harian ganti setiap hari. Misi mingguan selesai kalau streak kamu penuh 7 hari, Senin sampai Minggu." },
  { id: 5, q: "Apakah bisa menggunakan struk belanja asli, bukan digital?", a: "Bisa namun foto perlu dicahaya yang terang dan tulisan terlihat sangat jelas, akan gagal jika teks sedikit buram atau kualitas foto tidak baik." },
  { id: 6, q: "Apakah pet dapat diganti atau berevolusi?", a: "Untuk saat ini belum bisa, mohon tunggu update selanjutnya." },
  { id: 7, q: "Apakah setiap pet memiliki keuntungan yang berbeda-beda?", a: "Pet untuk saat ini hanya bersifat kosmetik menyesuaikan gaya pengguna, tidak memberikan keuntungan apapun." },
];

export default function Faq() {
  const [listOpen, setListOpen] = useState(null);
  const navigate = useNavigate();

  return (
    <div className="w-full min-h-dvh bg-gray-100 pb-24">
      <div className="bg-white">  
         <Header pageName="FAQ" />
      </div> 

      <ul className="accordion">
        {faqs.map((item) => (
          <li key={item.id} className="shadow-lg p-4 border-b-2 border-[#537D8D] bg-white">
            <button
              type="button"
              onClick={() => setListOpen(listOpen === item.id ? null : item.id)}
              aria-expanded={listOpen === item.id}
              className="flex cursor-pointer items-center gap-3 w-full text-left font-semibold font-display"
            >
              <span className="text-2xl text-[#537D8D] w-4 shrink-0 text-center">
                {listOpen === item.id ? "-" : "+"}
              </span>
              {item.q}
            </button>
            <div className={`accordion-content ${listOpen === item.id ? "active" : ""}`}>
              <p className="pl-7 text-gray-600">{item.a}</p>
            </div>
          </li>
        ))}
      </ul>

        <div onClick={ClickSound} className="mx-4 mt-6 rounded-2xl border-2 border-[#537D8D] bg-white p-4 text-center shadow-sm font-display">
          <p className="text-sm text-gray-600">
            Masih ada pertanyaan yang belum terjawab? Hubungi kami di sini:</p>
          <a href="https://github.com/PlayerFar/NabungPet" target="_blank" className="mt-3 inline-flex items-center gap-2 rounded-xl border-b-4 border-blue-400 bg-[#38bef8] px-6 py-2 font-bold text-white border-b-2 border-blue-500 active:border-b-0 active:translate-y-1 active:border-b-0">
            ORIGIN5
          </a>
        </div>

    </div>
  );
}