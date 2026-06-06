import axios from 'axios';
import React, { useEffect, useRef, useState } from 'react';
import { FaUser, FaCar } from 'react-icons/fa';
import { MdVerifiedUser, MdOutlineBookOnline } from 'react-icons/md';
import { BsArrowUpRight } from 'react-icons/bs';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useNavigate } from 'react-router-dom';
gsap.registerPlugin(ScrollTrigger);

export const Dash = () => {
  const [user, setUser]               = useState(null);
  const [vendor, setVendor]           = useState(null);
  const [pending, setPending]         = useState(null);
  const [bookings, setBookings]       = useState(null);
  const [recentUsers, setRecentUsers] = useState([]);
  const [recentVendors, setRecentVendors] = useState([]);
  const statsRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:4040/user/getAlldata")
      .then(res => {
        const data = res.data.data || [];
        setUser(data.length);
        setRecentUsers(data.slice(-5).reverse());
      })
      .catch(() => setUser(0));

    axios.get("http://localhost:4040/vender/allVenders")
      .then(res => {
        const result = res.data.result || [];
        setVendor(result.length);
        const pendingCount = result.filter(v => v.verification === "Pending").length;
        setPending(pendingCount);
        setRecentVendors(result.slice(-5).reverse());
      })
      .catch(() => { setVendor(0); setPending(0); });

    axios.get("http://localhost:4040/booking/allBookings")
      .then(res => setBookings((res.data.result || res.data.data || []).length))
      .catch(() => setBookings(0));
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.stat-card',
        { y: 30, opacity: 0, scale: 0.96 },
        { y: 0, opacity: 1, scale: 1, duration: 0.55, stagger: 0.1, ease: 'back.out(1.3)', delay: 0.1 }
      );
      gsap.fromTo('.section-card',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.12, ease: 'power2.out', delay: 0.5 }
      );
    }, statsRef);
    return () => ctx.revert();
  }, [user]);

  const STATS = [
    { label: 'Total Users',    value: user,    icon: <FaUser />,            color: 'blue',   path: 'userlist',     bg: 'bg-blue-50',    text: 'text-blue-500',   border: 'border-blue-400' },
    { label: 'Total Vendors',  value: vendor,  icon: <FaCar />,             color: 'violet', path: 'vendorlist',   bg: 'bg-violet-50',  text: 'text-violet-500', border: 'border-violet-400' },
    { label: 'Pending Verify', value: pending, icon: <MdVerifiedUser />,    color: 'amber',  path: 'verification', bg: 'bg-amber-50',   text: 'text-amber-500',  border: 'border-amber-400' },
    { label: 'Bookings',       value: bookings,icon: <MdOutlineBookOnline />,color: 'green', path: null,           bg: 'bg-[#EDF9E6]',  text: 'text-[#3a8f1f]', border: 'border-[#5DBE3A]' },
  ];

  return (
    <div ref={statsRef} className="space-y-6">
      {/* Welcome Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-[#5DBE3A] to-[#3a8f1f] p-6 text-white shadow-lg shadow-[#5DBE3A]/20 relative overflow-hidden">
        <div className="blob absolute w-64 h-64 bg-white right-[-40px] top-[-40px]" style={{ opacity: 0.06 }} />
        <div className="relative z-10">
          <div className="text-xs font-semibold uppercase tracking-widest opacity-80 mb-1">Good morning ðŸ‘‹</div>
          <h1 className="text-2xl font-bold mb-1">Cabique Admin Dashboard</h1>
          <p className="text-sm opacity-80">Here's what's happening in your platform today.</p>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map((s, i) => (
          <div
            key={i}
            onClick={() => s.path && navigate(s.path)}
            className={`stat-card bg-white rounded-2xl border-l-4 ${s.border} border border-[#E8E8E8] shadow-sm p-5 flex items-center justify-between hover:-translate-y-1 hover:shadow-md transition-all duration-300 ${s.path ? 'cursor-pointer' : ''}`}
          >
            <div>
              <div className="text-xs font-medium uppercase tracking-widest text-[#8A8A8A] mb-1">{s.label}</div>
              <div className="text-3xl font-bold text-[#1A1A1A]">
                {s.value === null ? <span className="text-lg text-[#8A8A8A]">...</span> : s.value}
              </div>
              {s.path && (
                <div className={`text-xs mt-1 ${s.text} flex items-center gap-1 font-medium`}>
                  View all <BsArrowUpRight className="text-[10px]" />
                </div>
              )}
            </div>
            <div className={`${s.bg} p-3 rounded-xl ${s.text} text-2xl`}>
              {s.icon}
            </div>
          </div>
        ))}
      </div>

      {/* Recent Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Recent Users */}
        <div className="section-card bg-white rounded-2xl border border-[#E8E8E8] shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#E8E8E8]">
            <div className="font-semibold text-[#1A1A1A] text-sm">Recent Users</div>
            <button onClick={() => navigate('userlist')} className="text-xs text-[#5DBE3A] hover:underline font-medium">View all â†’</button>
          </div>
          <div className="divide-y divide-[#F0F0F0]">
            {recentUsers.length === 0 ? (
              <div className="px-5 py-8 text-center text-sm text-[#8A8A8A]">No users yet</div>
            ) : recentUsers.map((u, i) => (
              <div key={i} className="flex items-center gap-3 px-5 py-3 hover:bg-[#FAFAFA] transition-colors">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
                  {u.firstName ? u.firstName[0].toUpperCase() : "U"}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-[#1A1A1A] truncate">{u.firstName} {u.lastName}</div>
                  <div className="text-xs text-[#8A8A8A] truncate">{u.email || u.phno}</div>
                </div>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${u.LoginStatus === 1 ? 'bg-red-100 text-red-600' : 'bg-[#EDF9E6] text-[#3a8f1f]'}`}>
                  {u.LoginStatus === 1 ? 'Blocked' : 'Active'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Vendors */}
        <div className="section-card bg-white rounded-2xl border border-[#E8E8E8] shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#E8E8E8]">
            <div className="font-semibold text-[#1A1A1A] text-sm">Recent Vendors</div>
            <button onClick={() => navigate('vendorlist')} className="text-xs text-[#5DBE3A] hover:underline font-medium">View all â†’</button>
          </div>
          <div className="divide-y divide-[#F0F0F0]">
            {recentVendors.length === 0 ? (
              <div className="px-5 py-8 text-center text-sm text-[#8A8A8A]">No vendors yet</div>
            ) : recentVendors.map((v, i) => (
              <div key={i} className="flex items-center gap-3 px-5 py-3 hover:bg-[#FAFAFA] transition-colors">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-400 to-violet-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
                  {v.firstName ? v.firstName[0].toUpperCase() : "V"}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-[#1A1A1A] truncate">{v.firstName} {v.lastName}</div>
                  <div className="text-xs text-[#8A8A8A] truncate">{v.email || v.phno}</div>
                </div>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                  v.verification === 'Pending'  ? 'bg-amber-100 text-amber-600' :
                  v.verification === 'Verified' ? 'bg-[#EDF9E6] text-[#3a8f1f]' :
                                                   'bg-red-100 text-red-600'
                }`}>
                  {v.verification || 'Pending'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="section-card bg-white rounded-2xl border border-[#E8E8E8] shadow-sm p-5">
        <div className="font-semibold text-[#1A1A1A] text-sm mb-4">Quick Actions</div>
        <div className="flex flex-wrap gap-3">
          {[
            { label: 'ðŸ‘¥ Manage Users',        path: 'userlist' },
            { label: 'ðŸš— Manage Vendors',       path: 'vendorlist' },
            { label: 'âœ… Verify Vendors',       path: 'verification' },
            { label: 'ðŸš˜ View Vehicles',        path: 'vehicle' },
            { label: 'ðŸ’¬ See Messages',         path: 'contact' },
          ].map((a, i) => (
            <button
              key={i}
              onClick={() => navigate(a.path)}
              className="px-4 py-2 text-sm font-medium rounded-xl bg-[#F0F9EB] text-[#3a8f1f] border border-[#5DBE3A]/20 hover:bg-[#5DBE3A] hover:text-white hover:border-[#5DBE3A] transition-all duration-200"
            >
              {a.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
