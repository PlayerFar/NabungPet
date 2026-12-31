/* My Profile page */
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../components/header";
import ClickSound from "../lib/soundEffect";

/* NEED BACKEND CONNECT: pass the real email and Supabase functions as props */
export default function Profile({
  email = "user@example.com",
  currentUsername = "Nama User",
  onSaveUsername, // (name) => supabase.auth.updateUser({ data: { username: name } })
  onSavePassword, // (password) => supabase.auth.updateUser({ password })
}) {
  const [username, setUsername] = useState(currentUsername);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [message, setMessage] = useState({});
  const navigate = useNavigate();

  // returns true only when the backend saved it
  async function save(section, action, value) {
    if (!action) {
      setMessage({ [section]: "Not connected to the backend yet." });
      return false;
    }
    try {
      const { error } = (await action(value)) || {};
      if (error) throw error;
      setMessage({ [section]: "Saved!" });
      return true;
    } catch (err) {
      setMessage({ [section]: err.message });
      return false;
    }
  }

  function changeUsername(e) {
    e.preventDefault();
    if (!username.trim()) return setMessage({ username: "Username can't be empty." });
    save("username", onSaveUsername, username.trim());
  }

  async function changePassword(e) {
    e.preventDefault();
    if (password.length < 8) return setMessage({ password: "Use at least 8 characters." });
    if (password !== confirm) return setMessage({ password: "Passwords don't match." });
    if (await save("password", onSavePassword, password)) {
      setPassword("");
      setConfirm("");
    }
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
          <input id="username" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full rounded-xl border-2 border-gray-200 p-3 focus:border-[#537D8D] focus:outline-none" />
          <button type="submit" onClick={ClickSound} className="rounded-xl border-b-4 border-blue-400 bg-[#38bef8] py-3 font-bold text-white cursor-pointer active:translate-y-1 active:border-b-0">Save username</button>
          <p role="status" className="text-sm text-gray-600">{message.username}</p>
        </form>

        <form onSubmit={changePassword} className="rounded-2xl border-2 border-[#537D8D] bg-white p-4 shadow-sm flex flex-col gap-3">
          <h2 className="font-bold text-[#537D8D]">Change password</h2>
          <input type="password" autoComplete="new-password" aria-label="New password" placeholder="New password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full rounded-xl border-2 border-gray-200 p-3 focus:border-[#537D8D] focus:outline-none" />
          <input type="password" autoComplete="new-password" aria-label="Confirm new password" placeholder="Confirm new password" value={confirm} onChange={(e) => setConfirm(e.target.value)} className="w-full rounded-xl border-2 border-gray-200 p-3 focus:border-[#537D8D] focus:outline-none" />
          <button type="submit" onClick={ClickSound} className="rounded-xl border-b-4 border-blue-400 bg-[#38bef8] py-3 font-bold text-white cursor-pointer active:translate-y-1 active:border-b-0">Save password</button>
          <p role="status" className="text-sm text-gray-600">{message.password}</p>
        </form>

        <button type="button"
          onClick={() => {
            localStorage.removeItem("access_token");
            localStorage.removeItem("refresh_token");
            navigate("/welcome", { replace: true });
          }}
          className="rounded-xl border-b-4 active:border-b-0 border-amber-600 bg-[#ff7a55] mx-20 py-3 font-bold text-white cursor-pointer"
        >
          Log out
        </button>

      </main>
    </div>
  );
}