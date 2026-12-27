/*Main page*/

import Field from "../components/field"
import Footnav from "../components/footnav"

export default function HomePage() {
    return (
        <>
            <section id="center">
                    
                    <Field />
            
                    <div>
                      <h1 className="text-3xl font-bold font-display">NabungPet</h1>
                      <p>
                        Welcome back, let's make our future from now!
                      </p>
                      <h2 className="font-display">Your Streak: 1000 🔥</h2>
                    </div>
                    <div className="px-20 bg-blue-100">
                      <a href="#" className='text-1xl font-bold underline'>Daily Mission</a>
                      <ul>
                        <li>Makan Baso</li>
                        <li>Workout</li>
                        <li>Nabung</li>
                      </ul>
                    </div>
                  </section>
            
                  <div className="ticks"></div>
        </>
    )
}