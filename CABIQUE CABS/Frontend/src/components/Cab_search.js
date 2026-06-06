import axios from "axios";
import React, { useEffect, useRef, useState } from "react";
import { PiArrowsLeftRightBold } from "react-icons/pi";
import { useLocation, useNavigate } from "react-router-dom";
import Loader from "../loader/Loader";
import { toast } from "react-toastify";
import { gsap } from "gsap";
import { IoArrowBack } from "react-icons/io5";

export const Cab_search = () => {
  const [res, setRes] = useState(null);
  const [loader, setLoader] = useState(true);
  const [noRides, setNoRides] = useState(false);
  const [filterClass, setFilterClass] = useState("All");
  const navigate = useNavigate();
  const location = useLocation();
  const data = location.state.data;
  const cardsRef = useRef(null);

  useEffect(() => {
    (async () => {
      await axios
        .post("http://localhost:4040/ride/seachRide", {
          pickupLocation: data.from,
          dropLocation: data.to,
          date: data.formatdate,
        })
        .then((r) => {
          if (r.data.success === 1 && r.data.result.length > 0) {
            setRes(r.data.result);
          } else {
            setNoRides(true);
          }
          setLoader(false);
        })
        .catch((err) => { console.log(err); setLoader(false); setNoRides(true); });
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!loader && res) {
      const ctx = gsap.context(() => {
        gsap.fromTo(".ride-card", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.1, ease: "power2.out" });
      }, cardsRef);
      return () => ctx.revert();
    }
  }, [loader, res]);

  const details = (e) => {
    const id = localStorage.getItem("session_uid");
    if (id) { navigate("/ride_details", { state: e }); }
    else { toast.warning("Please login first to book a ride!"); }
  };

  return (
    <>
      {loader && <Loader />}

      {/* ── No Rides Modal ── */}
      {noRides && (
        <div className='fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-4'>
          <div className='glass rounded-2xl p-8 max-w-sm w-full text-center shadow-2xl'>
            <div className='text-6xl mb-4'>🚕</div>
            <h2 className='text-xl font-bold text-[#1A1A1A] mb-2'>No Rides Available</h2>
            <p className='text-[#8A8A8A] text-sm mb-6'>
              We couldn't find any rides from <strong className='text-[#1A1A1A] capitalize'>{data.from}</strong> to{" "}
              <strong className='text-[#1A1A1A] capitalize'>{data.to}</strong> on{" "}
              <strong className='text-[#1A1A1A]'>{new Date(location.state.date).toDateString()}</strong>.
              <br /><br />Try a different date or route.
            </p>
            <button
              onClick={() => navigate("/")}
              className='w-full bg-[#5DBE3A] hover:bg-[#4CAF30] text-white font-semibold py-2.5 rounded-xl transition-all duration-200'
            >
              Search Again
            </button>
          </div>
        </div>
      )}

      <div className="p-6 w-full max-w-5xl mx-auto">
        {/* Back */}
        <button onClick={() => navigate(-1)} className='flex items-center gap-2 text-sm text-[#8A8A8A] hover:text-[#5DBE3A] transition-colors mb-5 font-medium'>
          <IoArrowBack /> Back to Search
        </button>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-[#1A1A1A]">
            {new Date(location.state.date).toDateString()}
          </h1>
          <div className="flex items-center gap-3 mt-2 text-[#8A8A8A] text-sm flex-wrap">
            <span className="capitalize font-semibold text-[#1A1A1A]">{data.from}</span>
            <PiArrowsLeftRightBold className="text-[#5DBE3A]" />
            <span className="capitalize font-semibold text-[#1A1A1A]">{data.to}</span>
            {res && (
              <span className="ml-2 bg-[#EDF9E6] text-[#2D6B14] text-xs font-semibold px-3 py-1 rounded-full">
                {res.length} Ride{res.length !== 1 ? "s" : ""} Available
              </span>
            )}
          </div>
          
          {res && res.length > 0 && (
            <div className="mt-4 flex items-center gap-3">
              <span className="text-sm font-medium text-[#4A4A4A]">Filter by Class:</span>
              <select 
                value={filterClass} 
                onChange={(e) => setFilterClass(e.target.value)}
                className="bg-white border border-[#E8E8E8] text-[#1A1A1A] text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#5DBE3A]/30 focus:border-[#5DBE3A] cursor-pointer"
              >
                <option value="All">All Classes</option>
                <option value="Premium SUV">Premium SUV</option>
                <option value="Premium Sedan">Premium Sedan</option>
                <option value="Standard SUV">Standard SUV</option>
                <option value="Standard Sedan">Standard Sedan</option>
                <option value="Hatchback">Hatchback</option>
                <option value="MPV">MPV</option>
              </select>
            </div>
          )}
        </div>

        {/* Ride Cards */}
        <div ref={cardsRef} className="space-y-4">
          {res && res.filter(e => e.carId && (filterClass === "All" || e.carId.vehicleClass === filterClass)).map((e, i) => (
            <div key={i} className="ride-card bg-white rounded-2xl border border-[#E8E8E8] shadow-sm hover:shadow-md hover:border-[#5DBE3A]/40 hover:-translate-y-0.5 transition-all duration-300">
              <div className="flex items-center p-5 gap-4 flex-wrap sm:flex-nowrap">
                <img className="w-36 h-24 object-contain rounded-xl shrink-0 bg-[#F8F8F6] p-2" src={e.carId?.vehicleImg || "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/No_image_available.svg/1024px-No_image_available.svg.png"} alt="vehicle" />
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-[#1A1A1A] text-lg">{e.carId?.vehicleModel || "Deleted Vehicle"}</div>
                  <div className="text-sm text-[#8A8A8A]">Driver: {e.vendorId?.firstName || "Unknown"} {e.vendorId?.lastName || ""}</div>
                  <div className="flex items-center gap-2 mt-2 text-sm text-[#4A4A4A]">
                    <span className="capitalize">{e.pickupLocation}</span>
                    <span className="text-[#5DBE3A] font-bold">→</span>
                    <span className="capitalize">{e.dropLocation || data.to}</span>
                  </div>
                  <div className="flex gap-3 mt-2 flex-wrap">
                    <span className="bg-[#F8F8F6] text-[#4A4A4A] text-xs px-2.5 py-1 rounded-full font-medium">🕐 {e.time}</span>
                    <span className="bg-[#F8F8F6] text-[#4A4A4A] text-xs px-2.5 py-1 rounded-full font-medium">💺 {e.availableSeat} seats</span>
                    <span className="bg-[#F8F8F6] text-[#4A4A4A] text-xs px-2.5 py-1 rounded-full font-medium">🚘 {e.carId?.vehicleBrand || "Unknown"}</span>
                    <span className="bg-[#EFFFEC] text-[#2D6B14] border border-[#5DBE3A]/20 text-xs px-2.5 py-1 rounded-full font-semibold">{e.carId?.vehicleClass || 'Standard'}</span>
                  </div>
                </div>
                <div className="shrink-0 border-l border-[#E8E8E8] pl-5 text-center space-y-2 min-w-[100px]">
                  <div className="text-2xl font-bold text-[#1A1A1A]">₹{e.price}</div>
                  <div className="text-xs text-[#8A8A8A]">per person</div>
                  <button onClick={() => details(e)} className="bg-[#5DBE3A] hover:bg-[#4CAF30] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 text-white text-sm font-semibold px-5 py-2 rounded-xl w-full">
                    View & Book
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};
