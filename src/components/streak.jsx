import { useState } from "react";

export function TookDate() {
    const tookDate = new Date()

    return (
        tookDate.getFullYear() + "-" + String(tookDate.getMonth() + 1).padStart(2,"0") + "-" + String(tookDate.getDate()).padStart(2,"0")
    )
}

{/*Func for calculate the difference between two dates*/}
export function DateDifference(date1, date2) {
    const first = new Date(date1 + "T00:00:00Z")
    const second = new Date(date2 + "T00:00:00Z")

    return Math.round((second - first) / (1000*60*60*24));
}

export default function Streak() {
    const [streak, setStreak] = useState(0);
    const [userActive, setUserActive] = useState(null);
    const [activeHistory, setActiveHistory] = useState([]);
    
    function completeActivity() {
        const today = TookDate();
    
        if (userActive === null) {
            setStreak(1);
        } else {
            const difference = DateDifference(userActive, today);
            if (difference === 0) {
                return;
            } else if (difference === 1) {
                setStreak(prev => prev + 1); //if difference between two date login is 1, then the streak add 1
            } else {
                setStreak(1); //if difference between two date llogin more than  1, then streak back to 1
            }
        }   
        setUserActive(today);
        setActiveHistory(prev => prev.includes(today) ? prev : [...prev, today]);

    }

        return (
        <div>
            <h1>Current Streak: {streak}</h1>

            <p>Last Active: {userActive || "Never"}</p>

            <button onClick={completeActivity}>
                Complete Activity
            </button>

            <h2>Activity History</h2>

            {activeHistory.map((date, index) => (
                <p key={index}>{date}</p>
            ))}
        </div>
    );
}