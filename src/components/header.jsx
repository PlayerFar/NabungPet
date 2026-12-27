import Pet from "./../assets/pet0.png"

export default function Header({exp}) {
    return (
        <>
        <header className="flex items-center justify-between px-6 pb-4 bg-white border-b border-gray-200 shadow-sm">
          {/* Left side */}
          <div className="flex items-center gap-3">
            <img
              src={Pet}
              alt="Logo"
              className="w-8 h-8 object-contain"
            />
            <h1 className="text-xl font-bold font-display text-[#537D8D]">
              NabungPet
            </h1>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-1.5 px-3 py-1 bg-amber-100 text-amber-800 rounded-full font-semibold text-sm">
            <span>EXP:</span>
            <span>{exp}</span>
          </div>
        </header>
    </> )
}