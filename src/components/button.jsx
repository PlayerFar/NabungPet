export default function MakeButton(runfunc=null, Text=null) {
    return (
        <button onClick={runfunc} className="w-full bg-blue-400 hover:bg-blue-500 active:scale-[0.98] text-white font-semibold text-lg py-4 rounded-xl shadow-lg shadow-blue-600/20 transition-all duration-200">
            {Text}
        </button>

    )
}