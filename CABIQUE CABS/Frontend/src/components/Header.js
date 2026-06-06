import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AiOutlineUser } from "react-icons/ai";
import { CiLock } from "react-icons/ci";
import { MdOutlineDirectionsBike } from "react-icons/md";
import { TbLogout } from "react-icons/tb";
import api from '../utils/api';
import { user_data, selectUser } from "../store/services/authSlice";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import Loader from "../loader/Loader";

export const Header = () => {
  const [open, setOpen] = useState(false);
  const [authdata, setAuthdata] = useState();
  const [loader, setLoader] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const id = JSON.parse(localStorage.getItem("session_uid"));
  const vendor = JSON.parse(localStorage.getItem("session_vid"));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (id) {
      (async () => {
        setLoader(true);
        try {
          const res = await api.get(`/user/validate-session/${id}`);
          if (res.data.success === 1) {
            setLoader(false);
            setAuthdata(res.data.user);
          }
        } catch (err) {
          toast.error("Session expired or invalid");
          localStorage.clear();
          window.location.href = "/login";
        }
      })();
    }
  }, [id]);

  useEffect(() => {
    if (vendor) {
      (async () => {
        setLoader(true);
        try {
          const res = await api.get(`/vender/validate-session/${vendor}`);
          if (res.data.success === 1) {
            setLoader(false);
            setAuthdata(res.data.user);
          }
        } catch (err) {
          toast.error("Session expired or invalid");
          localStorage.clear();
          window.location.href = "/v_login";
        }
      })();
    }
  }, [vendor]);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { if (authdata) dispatch(user_data(authdata)); }, [authdata]);

  const data = useSelector(selectUser);

  // ── Dropdown open/close with delay so mouse can travel to list ──
  const handleEnter = () => { clearTimeout(closeTimer.current); setOpen(true); };
  const handleLeave = () => { closeTimer.current = setTimeout(() => setOpen(false), 180); };

  const navBarCls = `fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 h-[72px] transition-all duration-300 bg-white ${scrolled ? "scrolled-header shadow-md" : "shadow-sm"}`;
  const linkCls = "nav-link text-sm font-semibold cursor-pointer hover:text-[#5DBE3A] transition-colors duration-200";

  const ProfileDropdown = ({ isVendor }) => (
    <div className="relative" onMouseEnter={handleEnter} onMouseLeave={handleLeave}>
      <button className="bg-[#5DBE3A] min-w-[128px] h-9 px-3 flex items-center gap-2 text-sm font-semibold rounded-xl hover:bg-[#4CAF30] transition-all duration-200 text-white">
        <img
          className="w-7 h-7 rounded-full object-cover shrink-0 border-2 border-white/40"
          src={data?.profile == null ? require("../asset/user.jpg") : data?.profile}
          alt="avatar"
        />
        <span className="truncate max-w-[78px]">{data?.firstName}</span>
        <svg className="ml-auto w-3 h-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" /></svg>
      </button>

      {open && (
        <div className="absolute right-0 top-[42px] glass rounded-xl shadow-2xl border border-white/40 py-1.5 z-50 min-w-[190px]">
          <MenuItem icon={<AiOutlineUser />} label="Edit Profile" onClick={() => { navigate("/editprofile"); setOpen(false); }} />
          <MenuItem icon={<CiLock />} label="Change Password" onClick={() => { navigate("/changepassword"); setOpen(false); }} />
          {isVendor ? <>
            <MenuItem icon={<MdOutlineDirectionsBike />} label="Ride Inquiry" onClick={() => { navigate("/v_ride_inquiry"); setOpen(false); }} />
            <MenuItem icon={<MdOutlineDirectionsBike />} label="Add Ride" onClick={() => { navigate("/add_ride"); setOpen(false); }} />
            <MenuItem icon={<MdOutlineDirectionsBike />} label="My Vehicle" onClick={() => { navigate("/my_vehicel", { state: JSON.parse(localStorage.getItem("session_vid")) }); setOpen(false); }} />
          </> : (
            <MenuItem icon={<MdOutlineDirectionsBike />} label="Booking History" onClick={() => { navigate("/ride_inquiry"); setOpen(false); }} />
          )}
          <div className="border-t border-black/5 my-1" />
          <MenuItem icon={<TbLogout />} label="Logout" danger onClick={() => { localStorage.clear(); navigate("/"); window.location.reload(); }} />
        </div>
      )}
    </div>
  );

  if (vendor) {
    return (
      <>
        {loader && <Loader />}
        <nav className={navBarCls}>
          <img onClick={() => navigate("/")} className="h-11 md:h-12 w-auto mix-blend-multiply hover:scale-[1.05] ml-2 transition-transform cursor-pointer" src="http://localhost:4040/mainlogo/mainlogo.png" onError={(e) => { e.target.onerror = null; e.target.src = require('../asset/logo.png'); }} alt="Cabique" />
          <ul className="hidden sm:flex items-center space-x-8">
            <li onClick={() => navigate("/")} className={linkCls}>Home</li>
            <li onClick={() => navigate("/about")} className={linkCls}>About</li>
            <li onClick={() => navigate("/contact")} className={linkCls}>Contact</li>
          </ul>
          <ProfileDropdown isVendor={true} />
        </nav>
      </>
    );
  }

  return (
    <>
      {id && loader ? <Loader /> : (
        <nav className={navBarCls}>
          <img onClick={() => navigate("/")} className="h-11 md:h-12 w-auto mix-blend-multiply hover:scale-[1.05] ml-2 transition-transform cursor-pointer" src="http://localhost:4040/mainlogo/mainlogo.png" onError={(e) => { e.target.onerror = null; e.target.src = require('../asset/logo.png'); }} alt="Cabique" />
          <ul className="hidden sm:flex items-center space-x-8">
            <li onClick={() => navigate("/")} className={linkCls}>Home</li>
            <li onClick={() => navigate("/about")} className={linkCls}>About</li>
            <li onClick={() => navigate("/contact")} className={linkCls}>Contact</li>
          </ul>
          <div>
            {id ? (
              <ProfileDropdown isVendor={false} />
            ) : (
              <div className="flex items-center gap-2">
                <button onClick={() => navigate("/login")} className="border border-[#D0D0D0] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-all duration-200 rounded-xl px-4 h-9 text-sm font-medium">Login</button>
                <button onClick={() => navigate("/register")} className="bg-[#5DBE3A] text-white hover:bg-[#4CAF30] transition-all duration-200 rounded-xl px-4 h-9 text-sm font-medium">Register</button>
              </div>
            )}
          </div>
        </nav>
      )}
    </>
  );
};

const MenuItem = ({ icon, label, onClick, danger }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-2.5 px-3.5 py-2 text-sm font-medium transition-colors rounded-lg mx-1 text-left ${danger ? "text-red-500 hover:bg-red-50" : "text-[#1A1A1A] hover:bg-[#F0F9EB]"}`}
    style={{ width: "calc(100% - 8px)" }}
  >
    <span className="text-base">{icon}</span>
    {label}
  </button>
);
