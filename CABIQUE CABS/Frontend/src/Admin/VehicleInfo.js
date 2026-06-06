import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { IoMdCloseCircleOutline } from "react-icons/io";

export const VehicleInfo = () => {
  const [open, setOpen] = useState();
  const location = useLocation();
  console.log(location.state);
  const data = location.state;

  const fields = [
    { label: "Vehicle Id", value: data._id },
    { label: "Vehicle Brand", value: data.vehicleBrand },
    { label: "Vehicle Model", value: data.vehicleModel },
    { label: "Vehicle Number", value: data.vehicleNumber },
  ];

  const docs = [
    { label: "Vehicle Image", src: data.vehicleImg, onClick: () => setOpen(data.vehicleImg) },
    { label: "Vehicle Insurance", src: data.vehicleInsurance, onClick: () => setOpen(data.vehicleInsurance) },
    { label: "PUC", src: data.puc, onClick: () => setOpen(data.puc) },
    { label: "Vehicle RC", src: data.vehicleRC, onClick: () => setOpen(data.vehicleRC) },
  ];

  return (
    <>
      <div className={`w-full ${open ? "h-[80vh] overflow-hidden" : ""}`}>
        <div className="bg-white rounded-xl border border-[#E8E8E8] shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-[#E8E8E8]">
            <h1 className="text-xl font-semibold text-[#1A1A1A] tracking-tight">Vehicle Information</h1>
          </div>
          <div className="divide-y divide-[#E8E8E8]">
            {fields.map((f, i) => (
              <div key={i} className="flex justify-between items-center px-5 py-3 hover:bg-[#F8FCF6] transition-colors">
                <span className="text-xs font-medium uppercase tracking-widest text-[#8A8A8A]">{f.label}</span>
                <span className="font-semibold text-sm text-[#1A1A1A]">{f.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Document Images */}
        <div className="grid grid-cols-2 gap-4 mt-5">
          {docs.map((doc, i) => (
            <div
              key={i}
              onClick={doc.onClick}
              className="bg-white rounded-xl border border-[#E8E8E8] shadow-sm p-4 cursor-pointer hover:border-[#5DBE3A]/40 hover:-translate-y-1 hover:shadow-md transition-all duration-300 space-y-3"
            >
              <img
                className="rounded-xl w-full h-48 object-contain"
                src={doc.src}
                onError={(e) => e.target.src = "/fallback.jpg"}
                alt={doc.label}
              />
              <div className="text-center text-sm font-semibold text-[#4A4A4A]">{doc.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {open && (
        <div className="fixed grid place-items-center top-0 left-0 bg-[#000000ae] w-full h-screen overflow-y-scroll z-50">
          <div className="bg-white w-full max-w-5xl rounded-2xl overflow-hidden">
            <div className="flex justify-end p-3 border-b border-[#E8E8E8]">
              <IoMdCloseCircleOutline
                className="cursor-pointer text-3xl text-[#4A4A4A] hover:text-[#1A1A1A] transition-colors"
                onClick={() => setOpen(false)}
              />
            </div>
            <div className="p-4">
              <img className="mx-auto w-full h-full max-h-fit rounded-xl" src={open} alt="document" />
            </div>
          </div>
        </div>
      )}
    </>
  );
};
