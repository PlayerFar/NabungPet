import bgMorning from './assets/bg-morning.jpg'

export default function Field() {
    return (
    <div className="w-full bg-cover bg-[center_90%] h-[62.5dvh] mb-0 rounded xl" style={{backgroundImage: `url(${bgMorning})`}}>
        <h1 className="text-3xl font-semibold text-white font-mono pt-4">Networth: 2 Milyar</h1>
    </div>
    )
}