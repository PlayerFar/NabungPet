/*Account Pages*/

import { useState } from "react";
import LineVer, { BarVer } from "./../components/chart"
import Pet from "./../assets/pet0.png"


export default function Account() {
   
   const [currentChart, setCurrentChart] = useState("line");
   
   function ChangeChart() {
      if (currentChart === "line") {
         setCurrentChart("bar");
      } else if (currentChart === "bar") {
         setCurrentChart("line");
      }
   }

   return (
        <>
            <div key={currentChart} style={{ width: "100%", height: 300, padding: "50px 4px 20px 4px" }} className="flex flex-row align-center justify-center bg-green-400">
              {currentChart === "line" ? ( <LineVer width="80%" height="100%" /> ) : ( <BarVer width="80%" height="100%" /> )}
            </div>
            <div className="w-full h-50 bg-gradient-to-b from-green-400 to-gray-100">
               <section className="px-3 grid grid-cols-2 gap-4 md:grid-cols-1 md:gap-6">
                 <div className=" border-2 border-[#537D8D] bg-white rounded-2xl shadow-sm p-4 md:p-6">
                   <strong className="text-2xl md:text-4xl">16 Hari</strong>
                   <p className="text-sm md:text-lg text-gray-500">Total: 2.000.000</p>
                 </div>
                 <div className="border-2 border-[#537D8D] relative bg-white rounded-2xl shadow-sm p-4 md:p-6">

                  <img src={Pet} className="absolute top-10 right-3 w-10 h-10 rounded-full object-cover" />
                   <p className="text-sm md:text-lg">Pet - Raju Gay (Snivy)</p>

                 </div>
               </section>               
            </div>


            <button  type="button" onClick={() => ChangeChart()} aria-label="Add" className="fixed top-6 right-6 w-14 h-14 rounded-full bg-green-600 text-white text-2xl shadow-lg flex items-center justify-center hover:bg-green-700 active:scale-95 transition z-50">
              +
            </button>
        </> 
        )
}