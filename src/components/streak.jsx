import { useEffect, useState } from "react";
import supabase from "../config/supabase"; // adjust path if needed

export function TookDate() {
  const tookDate = new Date();
  return (
    tookDate.getFullYear() +
    "-" +
    String(tookDate.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(tookDate.getDate()).padStart(2, "0")
  );
}

{/* Func for calculate the difference between two dates */}
export function DateDifference(date1, date2) {
  const first = new Date(date1 + "T00:00:00Z");
  const second = new Date(date2 + "T00:00:00Z");
  return Math.round((second - first) / (1000 * 60 * 60 * 24));
}

export default function Streak() {
  const [userId, setUserId] = useState(null);
  const [streak, setStreak] = useState(0);
  const [longestStreak, setLongestStreak] = useState(0); // <-- added
  const [userActive, setUserActive] = useState(null);
  const [activeHistory, setActiveHistory] = useState([]);
  const [errorMsg, setErrorMsg] = useState(null);

  // 1. Load saved streak from Supabase
  useEffect(() => {
    async function loadStreak() {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;

      setUserId(user.id);

      const { data, error } = await supabase
        .from("streak")
        .select("current_streak, longest_streak, last_saved_date, active_history")
        .eq("user_id", user.id)
        .maybeSingle();

      if (error) {
        console.log("Load streak error:", error);
        setErrorMsg("Can't load streak");
        return;
      }

      if (data) {
        setStreak(data.current_streak || 0);
        setLongestStreak(data.longest_streak || 0);
        setUserActive(data.last_saved_date || null);
        setActiveHistory(data.active_history || []);
      }
    }

    loadStreak();
  }, []);

  // 2. Calculate new streak and save to Supabase
  async function completeActivity() {
    if (!userId) {
      setErrorMsg("Not logged in");
      return;
    }

    const today = TookDate();
    let newStreak = streak;

    if (userActive === null) {
      newStreak = 1;
    } else {
      const difference = DateDifference(userActive, today);
      if (difference === 0) {
        return; // already completed today
      } else if (difference === 1) {
        newStreak = streak + 1;
      } else {
        newStreak = 1;
      }
    }

    // Keep the highest streak ever reached
    const newLongestStreak = Math.max(longestStreak, newStreak);

    const newHistory = activeHistory.includes(today)
      ? activeHistory
      : [...activeHistory, today];

    // Update UI immediately
    setStreak(newStreak);
    setLongestStreak(newLongestStreak);
    setUserActive(today);
    setActiveHistory(newHistory);
    setErrorMsg(null);

    // Save to Supabase
    const { error } = await supabase.from("streak").upsert(
      {
        user_id: userId,
        current_streak: newStreak,
        longest_streak: newLongestStreak,
        last_saved_date: today,
        active_history: newHistory,
      },
      { onConflict: "user_id" }
    );

    if (error) {
      console.log("Save streak error:", error);
      setErrorMsg("Failed to save streak");
    }
  }

  return (
    <div>
      <h1>Current Streak: {streak}</h1>
      <h2>Longest Streak: {longestStreak}</h2>
      <p>Last Active: {userActive || "Never"}</p>
      {errorMsg && <p>{errorMsg}</p>}

      <button onClick={completeActivity}>Complete Activity</button>

      <h2>Activity History</h2>
      {activeHistory.map((date, index) => (
        <p key={index}>{date}</p>
      ))}
    </div>
  );
}