/* About Us page */
import Header from "../../components/header";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, PiggyBank, Flame, Target } from "lucide-react";



const card = "rounded-2xl border-2 border-[#537D8D] bg-white p-4 shadow-sm";

export default function AboutUs() {
  const navigate = useNavigate();

  return (
    <div className="w-full min-h-dvh bg-gray-100 pb-24 font-display">
      <Header pageName="About Us" />

      <main className="w-full max-w-md mx-auto p-4 flex flex-col gap-4">
        <section className={`${card} text-center`}>
          <h2 className="text-xl font-bold text-[#537D8D]">NabungPet</h2>
          <p className="mt-2 text-gray-600">
            A Digital Pet Software for improving user habits of savings.
          </p>
        </section>

        <section className={`${card} flex flex-col gap-3 text-gray-600`}>
          <p>
            With NabungPet, you can record your savings by uploading a photo of your proof.
          </p>
          <p>
            Keep your streak going by saving every day, and complete daily and weekly missions along the way.
          </p>
        </section>

        <section className={`${card} flex flex-col gap-3 text-gray-600`}>
          <p>
            We made NabungPet because we've seen that many teenagers, seem lack of saving money as their habit
          </p>
          <p>
            after we see several apps that building user's habit instead of point out what the problem, we'd think that NabungPet principle "User's habit first" will be the solution of this problem. 
          </p>
        </section>

        <section className={`${card} flex flex-col gap-3`}>
          <h2 className="font-bold text-[#537D8D]">Developer</h2>

          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-gray-600">Nabil Muhammad</p>
              <p className="text-xs text-gray-400">Backend</p>
            </div>
            <a href="https://instagram.com/kingkubil_21" target="_blank" rel="noopener noreferrer" className="text-[#38bef8]">@kingkubil_21</a>
          </div>

          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-gray-600">Davin Raisya</p>
              <p className="text-xs text-gray-400">Pet System</p>
            </div>
            <a href="https://instagram.com/davins532" target="_blank" rel="noopener noreferrer" className="text-[#38bef8]">@davins532</a>
          </div>

          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-gray-600">Farid Naufal</p>
              <p className="text-xs text-gray-400">Frontend</p>
            </div>
            <a href="https://instagram.com/farmyu" target="_blank" rel="noopener noreferrer" className="text-[#38bef8]">@farmyu</a>
          </div>

          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-gray-600">Rajwa Daniswara</p>
              <p className="text-xs text-gray-400">Business Related Issue</p>
            </div>
            <a href="https://instagram.com/diaryraju" target="_blank" rel="noopener noreferrer" className="text-[#38bef8]">@diaryraju</a>
          </div>
        </section>

        <p className="text-gray-400">Made by <a href="https://github.com/PlayerFar/NabungPet" target="_blank" className="font-display text-[#38bef8]">ORIGIN5</a></p>
      </main>
    </div>
  );
}