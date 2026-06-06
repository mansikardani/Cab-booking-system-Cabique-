import React, { useEffect, useRef, useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import { gsap } from "gsap";
import { AiOutlineDashboard } from "react-icons/ai";
import { BiUser, BiSolidMessageSquareDetail } from "react-icons/bi";
import { BsCarFront, BsChevronLeft, BsChevronRight, BsBell } from "react-icons/bs";
import { MdOutlineVerifiedUser, MdLogout } from "react-icons/md";
import { HiUserCircle } from "react-icons/hi";
import { RiHome4Line } from "react-icons/ri";

// All paths MUST be absolute so navigate() works from any nested page
const NAV_ITEMS = [
  { label: "Dashboard",    icon: <AiOutlineDashboard />,         path: "/admin/" },
  { label: "Users",        icon: <BiUser />,                     path: "/admin/userlist" },
  { label: "Vendors",      icon: <HiUserCircle />,               path: "/admin/vendorlist" },
  { label: "Verification", icon: <MdOutlineVerifiedUser />,      path: "/admin/verification" },
  { label: "Vehicles",     icon: <BsCarFront />,                 path: "/admin/vehicle" },
  { label: "Messages",     icon: <BiSolidMessageSquareDetail />, path: "/admin/contact" },
];

export const Dashbord = () => {
  const [data, setData]         = useState({});
  const [open, setOpen]         = useState(true);
  const [dropdown, setDropdown] = useState(false);
  const [notif, setNotif]       = useState(false);
  const navigate  = useNavigate();
  const location  = useLocation();
  const id        = sessionStorage.getItem("session_id");
  const navRef    = useRef(null);
  const topbarRef = useRef(null);

  // Auth check
  useEffect(() => {
    if (id) {
      axios
        .get(`http://localhost:4040/admin/adminGet/${id}`)
        .then((res) => {
          if (res.data.success === 1) setData(res.data.result);
          else navigate("/admin/login");
        })
        .catch(() => navigate("/admin/login"));
    } else {
      navigate("/admin/login");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // GSAP — only animate the nav list, not topbar (different DOM tree)
  useEffect(() => {
    if (!navRef.current) return;
    const items = navRef.current.querySelectorAll(".nav-item");
    gsap.fromTo(
      items,
      { x: -20, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.4, stagger: 0.06, ease: "power2.out", delay: 0.15 }
    );
  }, []);

  useEffect(() => {
    if (!topbarRef.current) return;
    gsap.fromTo(
      topbarRef.current,
      { y: -16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.45, ease: "power2.out" }
    );
  }, []);

  const isActive = (path) => {
    if (path === "/admin/") return location.pathname === "/admin/";
    return location.pathname.startsWith(path);
  };

  const currentLabel = NAV_ITEMS.find((n) => isActive(n.path))?.label || "Dashboard";

  const handleLogout = () => {
    sessionStorage.clear();
    navigate("/");
  };

  return (
    <div className="flex w-full min-h-screen bg-[#F8F8F6]">

      {/* ═══════ SIDEBAR ═══════ */}
      <aside className={`shrink-0 transition-all duration-300 ${open ? "w-[240px]" : "w-[68px]"}`}>
        <div className={`h-screen fixed top-0 left-0 flex flex-col bg-white border-r border-[#E8E8E8] shadow-sm z-50 transition-all duration-300 ${open ? "w-[240px]" : "w-[68px]"}`}>

          {/* Logo */}
          <div className={`flex items-center gap-3 py-5 border-b border-[#E8E8E8] transition-all duration-300 ${open ? "px-4" : "px-0 justify-center"}`}>
            <div className="w-9 h-9 rounded-xl bg-[#5DBE3A] flex items-center justify-center shadow-md shadow-[#5DBE3A]/30 shrink-0">
              <AiOutlineDashboard className="text-white text-lg" />
            </div>
            {open && (
              <div className="overflow-hidden">
                <div className="font-bold text-[#1A1A1A] text-sm leading-tight whitespace-nowrap">Cabique</div>
                <div className="text-[10px] text-[#8A8A8A] uppercase tracking-widest whitespace-nowrap">Admin Panel</div>
              </div>
            )}
          </div>

          {/* Nav list */}
          <nav ref={navRef} className="flex-1 px-2 py-4 space-y-0.5 overflow-y-auto">
            {NAV_ITEMS.map((item, i) => {
              const active = isActive(item.path);
              return (
                <button
                  key={i}
                  onClick={() => navigate(item.path)}
                  className={`nav-item w-full flex items-center gap-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200
                    ${open ? "px-3" : "px-0 justify-center"}
                    ${active
                      ? "bg-[#5DBE3A]/10 text-[#2D6B14] border border-[#5DBE3A]/25"
                      : "text-[#4A4A4A] hover:bg-[#F0F9EB] hover:text-[#2D6B14]"
                    }`}
                >
                  <span className={`text-xl shrink-0 transition-colors ${active ? "text-[#5DBE3A]" : "text-[#9CA3AF]"}`}>
                    {item.icon}
                  </span>
                  {open && (
                    <>
                      <span className="truncate flex-1 text-left">{item.label}</span>
                      {active && <span className="w-1.5 h-1.5 rounded-full bg-[#5DBE3A] shrink-0" />}
                    </>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Bottom actions */}
          <div className={`border-t border-[#E8E8E8] pt-3 pb-4 px-2 space-y-0.5`}>
            <button
              onClick={() => navigate("/")}
              className={`nav-item w-full flex items-center gap-3 py-2.5 rounded-xl text-sm font-medium text-[#4A4A4A] hover:bg-[#F0F9EB] hover:text-[#2D6B14] transition-all duration-200 ${open ? "px-3" : "px-0 justify-center"}`}
            >
              <RiHome4Line className="text-xl text-[#9CA3AF] shrink-0" />
              {open && <span className="truncate">Back to App</span>}
            </button>
            <button
              onClick={handleLogout}
              className={`nav-item w-full flex items-center gap-3 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition-all duration-200 ${open ? "px-3" : "px-0 justify-center"}`}
            >
              <MdLogout className="text-xl shrink-0" />
              {open && <span className="truncate">Logout</span>}
            </button>
          </div>

          {/* Collapse toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="absolute -right-3 top-[72px] w-6 h-6 rounded-full bg-white border border-[#E8E8E8] shadow flex items-center justify-center text-[#8A8A8A] hover:border-[#5DBE3A] hover:text-[#5DBE3A] transition-all z-10"
          >
            {open ? <BsChevronLeft className="text-xs" /> : <BsChevronRight className="text-xs" />}
          </button>
        </div>
      </aside>

      {/* ═══════ MAIN CONTENT ═══════ */}
      <div className="flex-1 flex flex-col min-h-screen overflow-hidden">

        {/* Topbar */}
        <header
          ref={topbarRef}
          className="sticky top-0 z-40 flex items-center justify-between px-6 py-3 bg-white/80 backdrop-blur-md border-b border-[#E8E8E8] shadow-sm"
        >
          <div>
            <h2 className="text-base font-semibold text-[#1A1A1A]">{currentLabel}</h2>
            <div className="text-xs text-[#8A8A8A]">Cabique Cabs · Admin Portal</div>
          </div>

          <div className="flex items-center gap-3">
            {/* Notification bell */}
            <div className="relative">
              <button
                onClick={() => { setNotif(!notif); setDropdown(false); }}
                className="w-9 h-9 rounded-xl border border-[#E8E8E8] bg-white flex items-center justify-center hover:border-[#5DBE3A]/50 hover:bg-[#F0F9EB] transition-all text-[#4A4A4A]"
              >
                <BsBell className="text-base" />
              </button>
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#5DBE3A] border-2 border-white" />
              {notif && (
                <div className="absolute right-0 mt-2 w-72 glass rounded-xl shadow-2xl border border-white/60 p-4 z-50">
                  <div className="text-sm font-semibold text-[#1A1A1A] mb-3">Notifications</div>
                  <div className="space-y-2">
                    {["New vendor registration pending", "2 new ride bookings today", "System running smoothly"].map((msg, i) => (
                      <div key={i} className="flex gap-3 items-start p-2 rounded-lg hover:bg-[#F0F9EB] cursor-pointer">
                        <div className="w-2 h-2 rounded-full bg-[#5DBE3A] mt-1.5 shrink-0" />
                        <div className="text-xs text-[#4A4A4A]">{msg}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Admin profile menu */}
            <div className="relative">
              <button
                onClick={() => { setDropdown(!dropdown); setNotif(false); }}
                className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl border border-[#E8E8E8] bg-white hover:border-[#5DBE3A]/50 hover:bg-[#F0F9EB] transition-all"
              >
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#5DBE3A] to-[#3a8f1f] flex items-center justify-center text-white text-xs font-bold shrink-0">
                  {data?.firstName ? data.firstName[0].toUpperCase() : "A"}
                </div>
                <div className="text-left hidden sm:block">
                  <div className="text-xs font-semibold text-[#1A1A1A] leading-tight">
                    {data?.firstName || "Admin"} {data?.lastName || ""}
                  </div>
                  <div className="text-[10px] text-[#8A8A8A]">Administrator</div>
                </div>
              </button>

              {dropdown && (
                <div className="absolute right-0 mt-2 w-48 glass rounded-xl shadow-2xl border border-white/60 p-2 z-50">
                  <div className="px-3 py-2 text-xs text-[#8A8A8A] border-b border-[#E8E8E8] mb-1">
                    Signed in as <span className="font-medium text-[#1A1A1A]">{data?.firstName || "Admin"}</span>
                  </div>
                  <button
                    onClick={() => { setDropdown(false); navigate("/admin/profile"); }}
                    className="w-full flex items-center gap-2 text-sm text-[#4A4A4A] px-3 py-2 rounded-lg hover:bg-[#F0F9EB] hover:text-[#2D6B14] transition-colors"
                  >
                    <HiUserCircle className="text-lg text-[#5DBE3A]" /> My Profile
                  </button>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 text-sm text-red-500 px-3 py-2 rounded-lg hover:bg-red-50 transition-colors"
                  >
                    <MdLogout className="text-lg" /> Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-6">
          <Outlet />
        </main>

        {/* Footer */}
        <footer className="px-6 py-3 border-t border-[#E8E8E8] bg-white/50 text-xs text-[#8A8A8A] flex items-center justify-between">
          <span>© 2025 Cabique Cabs · Admin Portal</span>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#5DBE3A] inline-block animate-pulse" />
            All systems operational
          </span>
        </footer>
      </div>

      {/* Backdrop for dropdowns */}
      {(dropdown || notif) && (
        <div className="fixed inset-0 z-30" onClick={() => { setDropdown(false); setNotif(false); }} />
      )}
    </div>
  );
};
