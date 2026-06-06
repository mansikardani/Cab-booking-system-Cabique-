import axios from "axios";
import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { gsap } from "gsap";
import { BiHide, BiShowAlt } from "react-icons/bi";
import { MdAdminPanelSettings } from "react-icons/md";

export const Admin_login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [info, setInfo] = useState();
  const navigate = useNavigate();
  const cardRef = useRef(null);
  const logoRef = useRef(null);

  const login = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);
    const data = { email, password };
    await axios
      .post("http://localhost:4040/admin/login", data)
      .then((res) => setInfo(res))
      .catch((err) => {
        console.log(err);
        setMessage("Connection error. Server may be down.");
        setLoading(false);
      });
  };

  useEffect(() => {
    localStorage.clear();
  }, []);

  useEffect(() => {
    if (info) {
      if (info.data.success === 1) {
        sessionStorage.setItem("session_id", info.data.Id);
        sessionStorage.setItem("last_login", info.data.time);
        window.location.href = "/admin/";
      } else {
        setMessage(info.data.message);
        setLoading(false);
        // Shake animation on error
        gsap.fromTo(cardRef.current, { x: -10 }, { x: 0, duration: 0.4, ease: "elastic.out(1,0.3)", clearProps: "x" });
        gsap.to(cardRef.current, { x: [-10, 10, -8, 8, -4, 4, 0], duration: 0.5, ease: "none" });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [info]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(logoRef.current, { y: -20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "back.out(1.5)" });
      gsap.fromTo(cardRef.current, { y: 50, opacity: 0, scale: 0.97 }, { y: 0, opacity: 1, scale: 1, duration: 0.7, ease: "power3.out", delay: 0.2 });
      gsap.fromTo(".login-field", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power2.out", delay: 0.5 });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center px-4" style={{ backgroundImage: "url('/ahmedabad_map.jpg')", backgroundSize: "cover", backgroundPosition: "center", backgroundColor: "rgba(242, 248, 238, 0.9)", backgroundBlendMode: "overlay" }}>
      {/* Animated background blobs */}
      <div className="blob absolute w-[500px] h-[500px] bg-[#5DBE3A] top-[-100px] left-[-100px]" style={{ opacity: 0.12 }} />
      <div className="blob blob-2 absolute w-[400px] h-[400px] bg-[#3a8f1f] bottom-[-80px] right-[-80px]" style={{ opacity: 0.1 }} />
      <div className="blob blob-3 absolute w-[300px] h-[300px] bg-[#5DBE3A] top-1/2 left-1/2" style={{ opacity: 0.07 }} />

      <div className="relative z-10 w-full max-w-md">
        {/* Brand Logo above card */}
        <div ref={logoRef} className="flex flex-col items-center mb-6">
          <div className="w-16 h-16 rounded-2xl bg-[#5DBE3A] flex items-center justify-center shadow-lg shadow-[#5DBE3A]/30 mb-3">
            <MdAdminPanelSettings className="text-white text-3xl" />
          </div>
          <div className="text-lg font-bold text-[#1A1A1A]">Cabique Admin</div>
          <div className="text-sm text-[#8A8A8A]">Management Portal</div>
        </div>

        {/* Login Card */}
        <div ref={cardRef} className="glass rounded-2xl shadow-2xl p-8 border border-white/60">
          <h1 className="text-xl font-semibold text-[#1A1A1A] mb-1">Welcome back</h1>
          <p className="text-sm text-[#8A8A8A] mb-6">Sign in to your admin dashboard</p>

          <form onSubmit={login} className="space-y-4">
            <div className="login-field space-y-1.5">
              <label className="font-medium text-sm text-[#4A4A4A]">Email Address</label>
              <input
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white border border-[#E8E8E8] rounded-lg px-4 py-2.5 text-[#1A1A1A] placeholder-[#8A8A8A] focus:outline-none focus:ring-2 focus:ring-[#5DBE3A]/30 focus:border-[#5DBE3A] transition-all duration-200 text-sm"
                type="email"
                placeholder="admin@Cabique.com"
                required
              />
            </div>

            <div className="login-field space-y-1.5">
              <label className="font-medium text-sm text-[#4A4A4A]">Password</label>
              <div className="flex w-full bg-white border border-[#E8E8E8] rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-[#5DBE3A]/30 focus-within:border-[#5DBE3A] transition-all duration-200">
                <input
                  name="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="p-2.5 px-4 w-full focus:outline-none text-[#1A1A1A] placeholder-[#8A8A8A] bg-transparent text-sm"
                  type={showPass ? "text" : "password"}
                  placeholder="••••••••"
                  required
                />
                {showPass
                  ? <BiShowAlt className="text-lg mx-3 self-center cursor-pointer text-[#8A8A8A] hover:text-[#5DBE3A] transition-colors" onClick={() => setShowPass(false)} />
                  : <BiHide className="text-lg mx-3 self-center cursor-pointer text-[#8A8A8A] hover:text-[#5DBE3A] transition-colors" onClick={() => setShowPass(true)} />
                }
              </div>
            </div>

            {message && (
              <div className="login-field flex items-center gap-2 bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-2.5 rounded-lg">
                <span>âš ï¸</span> {message}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="login-field w-full py-2.5 text-sm rounded-lg font-semibold bg-[#5DBE3A] text-white hover:bg-[#4CAF30] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 mt-2 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                  Signing in...
                </>
              ) : "Sign In to Dashboard"}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-[#E8E8E8]">
            <button
              onClick={() => navigate("/")}
              className="w-full text-sm text-[#8A8A8A] hover:text-[#5DBE3A] transition-colors font-medium flex items-center justify-center gap-2"
            >
              â† Back to Cabique App
            </button>
          </div>
        </div>

        <div className="text-center mt-4 text-xs text-[#8A8A8A]">
          © 2025 Cabique Cabs · Admin Access Only
        </div>
      </div>
    </div>
  );
};
