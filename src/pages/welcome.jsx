import { Link } from "react-router-dom"
import Pet from "./../assets/pet0.png"
import ClickSound from "./lib/soundEffect"

export default function Welcome() {
    return (
        <>
            <div className="font-display flex flex-col items-center m-10 p-10">
                <img src={Pet} className="rounded-xl justify-center w-24 h-24 object-contain hover:scale-105 transition-transform duration-300"/>
                <h1 className="text-3xl font-bold text-[#537D8D]">NabungPet</h1>
                <p className="">A Digital Pet Software for improving user habits of savings</p>
                
            </div>
            <footer className="font-display flex flex-col m-10 p-10">
                <Link to="/auth" className="block w-full py-3.5 px-8 text-center font-semibold text-xl bg-[#38bef8] hover:bg-sky-500 text-white rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 border-b-4 border-blue-400 active:border-b-0 active:translate-y-1 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300 focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:transform-none transition-all duration-200 mb-6" >
                Start</Link>
                <p className="text-gray-400">Made by <a href="https://github.com/PlayerFar/NabungPet" target="_blank" className="font-display text-[#38bef8]">ORIGIN5</a></p>
            </footer>
        </>
    )
}