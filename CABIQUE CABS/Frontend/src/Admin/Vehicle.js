import axios from "axios";
import React, { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Loader from "../loader/Loader";
import { toast } from "react-toastify";
import { gsap } from "gsap";
import { AdminPageHeader } from "./AdminPageHeader";

export const Vehicle = () => {
  const [data, setData] = useState([]);
  const [loader, setLoader] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();
  const path = location.pathname;
  const gridRef = useRef(null);

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const res = await axios.post("http://localhost:4040/addVehicle/getVehicleId", {
          vendorID: location.state,
        });
        if (res.data.success === 1) {
          setData(res.data.result);
        } else {
          toast.error(res.data.message || "No vehicles found");
        }
      } catch (error) {
        console.error("Axios error:", error);
        toast.error("Request failed: " + error.message);
      } finally {
        setLoader(false);
      }
    };
    fetchVehicles();
  }, [location.state]);

  // NEW – GSAP card stagger
  useEffect(() => {
    if (!loader && data.length > 0) {
      const ctx = gsap.context(() => {
        gsap.fromTo(".vehicle-card", { y: 25, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, stagger: 0.1, ease: "power2.out" });
      }, gridRef);
      return () => ctx.revert();
    }
  }, [loader, data]);

  const navigateToVehicleInfo = (vehicle) => {
    if (path === "/admin/vehicle") {
      navigate("/admin/vehicle_info", { state: vehicle });
    }
  };

  return (
    <>
      {loader && <Loader />}
      <AdminPageHeader
        title="Vendor Vehicles"
        subtitle={data.length > 0 ? `${data.length} vehicle(s) registered` : "No vehicles found"}
        backLabel="Vendors"
        backPath="/admin/vendorlist"
      />
      <div className="bg-white rounded-xl border border-[#E8E8E8] shadow-sm p-5">
        {data.length > 0 ? (
          <>
            <div className="px-1 pb-4 border-b border-[#E8E8E8] mb-4">
              <h1 className="text-xl font-semibold text-[#1A1A1A] tracking-tight">Vehicles</h1>
              <div className="text-xs text-[#8A8A8A] mt-1">Total: {data.length}</div>
            </div>
            <div ref={gridRef} className="flex flex-wrap gap-4">
              {data.reverse().map((e, i) => (
                <div
                  key={i}
                  onClick={() => navigateToVehicleInfo(e)}
                  className="vehicle-card w-full sm:w-[calc(50%-8px)] bg-[#F8F8F6] rounded-xl border border-[#E8E8E8] p-4 hover:border-[#5DBE3A]/40 hover:-translate-y-1 hover:shadow-md transition-all duration-300 cursor-pointer"
                >
                  <img
                    src={e.vehicleImg}
                    alt="Vehicle"
                    className="rounded-xl w-full h-48 object-contain object-center p-2"
                  />
                  <div className="mt-3 space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-medium uppercase tracking-widest text-[#8A8A8A]">Model</span>
                      <span className="font-semibold text-sm text-[#1A1A1A]">{e.vehicleBrand} - {e.vehicleModel}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-medium uppercase tracking-widest text-[#8A8A8A]">Class</span>
                      <span className="font-semibold text-sm text-[#1A1A1A] text-right">{e.vehicleClass || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-medium uppercase tracking-widest text-[#8A8A8A]">Number</span>
                      <span className="font-semibold text-sm text-[#1A1A1A] text-right">{e.vehicleNumber}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="p-12 text-center">
            <div className="text-4xl font-bold text-[#5DBE3A] opacity-20 mb-3">🚗</div>
            <div className="text-lg font-semibold text-[#4A4A4A]">No Vehicle Available</div>
          </div>
        )}
      </div>
    </>
  );
};
