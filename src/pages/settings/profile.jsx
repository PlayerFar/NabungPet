/* My Profile page */
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../components/header";
import ClickSound from "../lib/soundEffect";
import supabase from "../../config/supabase"; // adjust path if needed

export default function Profile() {
  const [userId, setUserId] = useState(null);
  const [email, setEmail] = useState("Loading...");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [message, setMessage] = useState({});
  const navigate = useNavigate();

  // 1. Load the logged-in user's email and current username as plain strings
  useEffect(() => {
    async function loadProfile() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      setUserId(user.id);
      setEmail(user.email);

      const { data } = await supabase
        .from("profiles")
        .select("username")
        .eq("id", user.id)
        .maybeSingle();

      if (data?.username) {
        setUsername(data.username);
      }
    }

    loadProfile();
  }, []);

  // 2. Save new username to the `profiles` table
  async function changeUsername(e) {
    e.preventDefault();
    const newName = username.trim();
    if (!newName) {
      return setMessage({ username: "Username can't be empty." });
    }
    if (!userId) {
      return setMessage({ username: "Not logged in." });
    }

    const { error } = await supabase
      .from("profiles")
      .update({ username: newName })
      .eq("id", userId);

    if (error) {
      return setMessage({ username: error.message });
    }

    // Optional: keep auth user metadata in sync as well
    await supabase.auth.updateUser({ data: { username: newName } });

    setMessage({ username: "Saved!" });
  }

  // 3. Save new password
  async function changePassword(e) {
    e.preventDefault();
    if (password.length < 8) {
      return setMessage({ password: "Use at least 8 characters." });
    }
    if (password !== confirm) {
      return setMessage({ password: "Passwords don't match." });
    }

    const { error } = await supabase.auth.updateUser({ password });
    if (error) {
      return setMessage({ password: error.message });
    }

    setMessage({ password: "Saved!" });
    setPassword("");
    setConfirm("");
  }

  // 4. Sign out cleanly from both Supabase and localStorage
  async function handleLogout() {
    await supabase.auth.signOut();
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    navigate("/welcome", { replace: true });
  }

  return (
    <div className="w-full min-h-dvh bg-gray-100 pb-24 font-display">
      <Header pageName="My Profile" />

      <main className="w-full max-w-md mx-auto p-4 flex flex-col gap-4">
        <section className="rounded-2xl border-2 border-[#537D8D] bg-white p-4 shadow-sm flex flex-col gap-3">
          <h2 className="font-bold text-[#537D8D]">Email</h2>
          <p className="break-all text-gray-600">{email}</p>
          <p className="text-xs text-gray-400">Used to log in.</p>
        </section>

        <form onSubmit={changeUsername} className="rounded-2xl border-2 border-[#537D8D] bg-white p-4 shadow-sm flex flex-col gap-3">
          <label htmlFor="username" className="font-bold text-[#537D8D]">Username</label>
          <input
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full rounded-xl border-2 border-gray-200 p-3 focus:border-[#537D8D] focus:outline-none"
          />
          <button
            type="submit"
            onClick={ClickSound}
            className="rounded-xl border-b-4 border-blue-400 bg-[#38bef8] py-3 font-bold text-white cursor-pointer active:translate-y-1 active:border-b-0"
          >
            Save username
          </button>
          <p role="status" className="text-sm text-gray-600">{message.username}</p>
        </form>

        <form onSubmit={changePassword} className="rounded-2xl border-2 border-[#537D8D] bg-white p-4 shadow-sm flex flex-col gap-3">
          <h2 className="font-bold text-[#537D8D]">Change password</h2>
          <input
            type="password"
            autoComplete="new-password"
            aria-label="New password"
            placeholder="New password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-xl border-2 border-gray-200 p-3 focus:border-[#537D8D] focus:outline-none"
          />
          <input
            type="password"
            autoComplete="new-password"
            aria-label="Confirm new password"
            placeholder="Confirm new password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            className="w-full rounded-xl border-2 border-gray-200 p-3 focus:border-[#537D8D] focus:outline-none"
          />
          <button
            type="submit"
            onClick={ClickSound}
            className="rounded-xl border-b-4 border-blue-400 bg-[#38bef8] py-3 font-bold text-white cursor-pointer active:translate-y-1 active:border-b-0"
          >
            Save password
          </button>
          <p role="status" className="text-sm text-gray-600">{message.password}</p>
        </form>

        <button
          type="button"
          onClick={handleLogout}
          className="rounded-xl border-b-4 active:border-b-0 border-amber-600 bg-[#ff7a55] mx-20 py-3 font-bold text-white cursor-pointer"
        >
          Log out
        </button>
      </main>
    </div>
  );
}