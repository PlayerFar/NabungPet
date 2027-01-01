import { useState } from "react";
import ClickSound from "./lib/soundEffect";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import supabase from "../config/supabase";


const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export default function Auth({ onAuthSuccess }) {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [infoMsg, setInfoMsg] = useState("");

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    repeatPwd: "",
  });

  {/*func for seeing password*/}
  const [seePWD, setSeePWD] = useState(false);

  function ChangeForm() {
    setIsLogin((prev) => !prev);
    setErrorMsg("");
    setInfoMsg("");
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMsg("");
    setInfoMsg("");

    const email = formData.email.trim();
    const password = formData.password;

    if (!isLogin) {
      if (!formData.username.trim()) {
        setErrorMsg("Username wajib diisi.");
        return;
      }
      if (password.length < 8) {
        setErrorMsg("Password minimal 8 karakter.");
        return;
      }
      if (password !== formData.repeatPwd) {
        setErrorMsg("Password tidak cocok.");
        return;
      }
    }

    setLoading(true);

    try {
      const endpoint = isLogin ? "/api/auth/login" : "/api/auth/register";
      const payload = isLogin
        ? { email, password }
        : { username: formData.username.trim(), email, password };

      const res = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.message || "Autentikasi gagal.");
        return;
      }

      if (data.session?.access_token) {
        localStorage.setItem("access_token", data.session.access_token);
        localStorage.setItem("refresh_token", data.session.refresh_token);

        await supabase.auth.setSession({
          access_token: data.session.access_token,
          refresh_token: data.session.refresh_token,
        });

        onAuthSuccess?.(data);
        navigate("/", {replace: true});
      } else {
        setInfoMsg(data.message || "Registrasi berhasil. Cek email untuk verifikasi.");
      }
    } catch {
      setErrorMsg("Gagal terhubung ke server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="sm:p-20 sm:m-3 lg:p-15 lg:m-20">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col align-center justify-center rounded-xl m-5"
      >
        <h1 className="text-[#537d8d] m-2 p-2 text-3xl font-bold font-display transition-all duration-300">
          {isLogin ? "Welcome Back!" : "Nice To Meet You!"}
        </h1>

        <div
          className={`grid transition-all duration-300 ease-in-out ${
            !isLogin ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <input
              type="text"
              name="username"
              placeholder="Username"
              required={!isLogin}
              disabled={isLogin || loading}
              value={formData.username}
              onChange={handleChange}
              className="w-[calc(100%-2.5rem)] m-5 p-2 mt-0 font-display rounded-xl bg-gray-50 border border-gray-300"
            />
          </div>
        </div>

        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          disabled={loading}
          placeholder="E-Mail"
          className="m-5 p-2 mt-0 font-display rounded-xl bg-gray-50 border border-gray-300"
        />

        <div id="inputPassword" className="relative m-5 mt-0">
          <input
            type={seePWD ? "text" : "password"}
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            minLength={8}
            disabled={loading}
            placeholder="Password"
            className="w-full p-2 pr-10 font-display rounded-xl bg-gray-50 border border-gray-300"
          />
          <button
            type="button"
            onClick={() => setSeePWD((prev) => !prev)}
            aria-label={seePWD ? "Hide password" : "Show password"}
            className="text-[#38bef8] absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 cursor-pointer"
          >
            {seePWD ? <Eye color="#537D8D" className="w-5 h-5" /> : <EyeOff color="#537D8D" className="w-5 h-5" />}
          </button>
        </div>

        <div
          className={`grid transition-all duration-300 ease-in-out ${
            !isLogin ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <div className="relative m-5 mt-0">
              <input
                type={seePWD ? "text" : "password"}
                name="repeatPwd"
                placeholder="Repeat Password"
                required={!isLogin}
                disabled={isLogin || loading}
                value={formData.repeatPwd}
                onChange={handleChange}
                className="w-full p-2 pr-10 font-display rounded-xl bg-gray-50 border border-gray-300"
              />
            </div>
          </div>
        </div>

        {errorMsg && (
          <p className="mx-5 mb-4 rounded-xl border border-red-300 bg-red-50 px-3 py-2 mb-3 text-sm font-display text-red-700">
            {errorMsg}
          </p>
        )}

        {infoMsg && (
          <p className="mx-5 mb-4 rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-2 mb-3 text-sm font-display text-emerald-700">
            {infoMsg}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          onClick={ClickSound}
          className="bg-[#38bef8] hover:bg-blue-500 disabled:opacity-60 text-white font-display font-bold w-1/2 md:w-1/2 lg:w-1/3 mx-auto p-2 mb-10 rounded-xl shadow-xl transition-all duration-300 border-b-4 border-blue-400 active:border-b-0 active:translate-y-1 active:scale-[0.98]"
        >
          {loading ? "Please wait..." : isLogin ? "Login" : "Register"}
        </button>

        {isLogin ? (
          <p className="font-display">
            I didn&apos;t have an account,{" "}
            <button type="button" onClick={ChangeForm} className="text-blue-400">
              Register
            </button>
          </p>
        ) : (
          <p className="font-display">
            I&apos;d have an account,{" "}
            <button type="button" onClick={ChangeForm} className="text-blue-400">
              Login
            </button>
          </p>
        )}
      </form>
    </div>
  );
}