import { useState } from "react"
import ClickSound from "./lib/soundEffect";

export default function Auth() {

    const [isLogin, setIsLogin] = useState(false);

    function ChangeForm() {
        setIsLogin(!isLogin);
    }

    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        repeatPwd: ""
    });

    function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });}

    function handleSubmit(e) {
    e.preventDefault(); // Stops the page from refreshing

        if (!isLogin) {
        if (formData.password !== formData.repeatPwd) {
          alert("Passwords do not match!");
          return;
        }
        console.log("Registering:", formData);
      } else {
        console.log("Logging in:", {
          email: formData.email,
          password: formData.password,
        });
      }
    }


    return (
        <>
        <div className="sm:p-20 sm:m-3 lg:p-15 lg:m-20">
            <form onSubmit={handleSubmit} className="flex flex-col align-center justify-center rounded-xl m-5">
                <h1 className="text-[#537d8d] m-2 p-2 text-3xl font-bold font-display transition-all duration-300">{(isLogin === true) ? "Welcome Back!" : "Hello Richy"}</h1>
                <div className={`grid transition-all duration-300 ease-in-out ${!isLogin ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                    <div className="overflow-hidden">
                        <input type="text" name="username" placeholder="Username" value={formData.username} onChange={handleChange}
                        className="w-[calc(100%-2.5rem)] m-5 p-2 mt-0 font-display rounded-xl bg-gray-50 border border-gray-300"></input>
                    </div> 
                </div>
                <input type="email" name="email" value={formData.email} onChange={handleChange}
                 placeholder="E-Mail" className="m-5 p-2 mt-0 font-display rounded-xl bg-gray-50 border border-gray-300"></input> 
                <input type="password" name="password" value={formData.password} onChange={handleChange}
                 placeholder="Password" className="m-5 p-2 mt-0 font-display rounded-xl bg-gray-50 border border-gray-300"></input>
                <div className={`grid transition-all duration-300 ease-in-out ${!isLogin ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                    <div className="overflow-hidden">
                        <input type="password" name="repeatPwd" placeholder="Repeat Password" value={formData.repeatPwd} onChange={handleChange}
                         className="w-[calc(100%-2.5rem)] m-5 p-2 mt-0 font-display rounded-xl bg-gray-50 border border-gray-300"></input>
                    </div>
                </div>

                <button onClick={ClickSound} className="bg-[#38bef8] hover:bg-blue-500 text-white font-display font-bold w-1/2 md:w-1/2 lg:w-1/3 mx-auto p-2 mb-10 rounded-xl shadow-xl transition-all duration-300 border-b-4 border-blue-400 active:border-b-0 active:translate-y-1 active:scale-[0.98]">{(isLogin === true) ? "Login" : "Register"}</button>

                {(isLogin === true) ? <p className="font-display">I dind't have account, <button type="button" onClick={ChangeForm} className="text-blue-400">Register</button></p> : <p className="font-display">I'd have an account, <button type="button" onClick={ChangeForm} className="text-blue-400">Login</button></p>}
            </form>

        </div>
        </>
    )
}