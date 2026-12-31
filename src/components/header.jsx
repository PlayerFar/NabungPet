import { ArrowLeft } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { FootNavSound } from "../pages/lib/soundEffect";

{/*Header func (the one that have back arrow on it)*/}
export default function Header({pageName}) {
  const navigate = useNavigate();
    return (
        <>
          <div className="flex items-center gap-2 px-5 pt-5">
            <button type="button" onClick={() => {navigate(-1);FootNavSound()}} aria-label="Back" className="p-2 -ml-2 text-[#537D8D] cursor-pointer">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="font-display font-bold text-xl text-[#537D8D]">{pageName}</h1>
          </div>
        </> )
}