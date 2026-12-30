import { useState } from 'react'
import bgMorning from './../assets/bg-morning.jpg'
import bgAfternoon from './../assets/bg-afternoon.jpg'
import bgNight from './../assets/bg-night.jpg'


/*Function for changing background based on time*/
function ChangeBg() {
    const userDate = new Date()
    const userHour = userDate.getHours();

    if (userHour >= 6 && userHour < 15) {
        return bgMorning;
    } else if (userHour >= 15  && userHour < 18) {
        return bgAfternoon;
    } else {
        return bgMorning;
    };
}

export default function Field() {

    return (
    <div className="w-full h-[60dvh] shrink-0 bg-cover bg-center mb-0 rounded-b-xl" style={{backgroundImage: `url(${ChangeBg()})`}}>
    </div>
    )
}