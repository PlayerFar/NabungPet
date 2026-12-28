/*Rewards pages
 User get an acknowledgement and rewards for having actively saving or completing mission on out apps
*/

import StreakCard from "./../components/StreakCard"
import Pet0 from "./../assets/pet0.png"

export function PetStat({ name, value, color }) {
  {/*NEED BACKEND CONNECT */}
    return (
        <div className="w-full">
            <div className="flex justify-between mb-1">
                <p className="text-sm font-medium">{name}</p>
                <p className="text-sm">{value}%</p>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                    className={`${color} h-3 rounded-full`}
                    style={{ width: `${value}%` }}
                ></div>
            </div>
        </div>
    );
}


export default function Rewards() {
  return (
    <>
    <div className="bg-gray-100">

    <StreakCard />

    <div className="w-full min-h-dvh pb-24">

      <main className="w-full max-w-5xl mx-auto p-4 md:p-8 grid auto-rows-fr gap-4 md:grid-cols-3 md:gap-6">
          <section className="border-2 border-[#537D8D] md:col-span-2 bg-white rounded-2xl shadow-sm p-4 md:p-6 flex items-center gap-4">
            <img src={Pet0} alt="Raju the pet" className="w-[30%] aspect-square rounded-xl bg-green-100 object-contain" />
            <div className="flex-1 min-w-0 flex flex-col gap-3">
              <p className="text-lg md:text-2xl font-semibold">Raju</p>
              <PetStat name="Happiness" value={75} color="bg-green-500" />
              <PetStat name="Energy" value={60} color="bg-blue-500" />
            </div>
          </section>

        <section className="grid grid-cols-2 gap-4 md:grid-cols-1 md:gap-6">
          <div className="bg-white border-2 border-[#537D8D] rounded-2xl shadow-sm p-4 md:p-6">
            <strong className="text-2xl md:text-4xl font-display font-bold">16 Hari</strong>
            <p className="text-sm md:text-lg text-gray-500">Total: 2.000.000</p>
          </div>
          <div className="bg-white border-2 border-[#537D8D] rounded-2xl shadow-sm p-4 md:p-6">
            <p className="text-sm md:text-lg">Nanti disini ada chart mereun</p>
          </div>
        </section>
      </main>
    </div>
    </div>
    </>
  );
}