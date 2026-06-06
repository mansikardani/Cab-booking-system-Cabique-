import axios from "axios";
import React, { useEffect, useRef, useState } from "react";
import DataTable from "react-data-table-component";
import { useNavigate } from "react-router-dom";
import Loader from "../loader/Loader";
import { toast } from "react-toastify";
import { gsap } from "gsap";
import { AdminPageHeader } from "./AdminPageHeader";

const customTableStyles = {
  headRow: {
    style: {
      backgroundColor: "#F8F8F6", color: "#4A4A4A", fontSize: "11px",
      fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.08em",
      borderBottom: "1px solid #E8E8E8",
    },
  },
  rows: {
    style: {
      borderBottom: "1px solid #E8E8E8", transition: "background-color 0.15s",
      "&:hover": { backgroundColor: "#F8FCF6" },
    },
  },
  subHeader: { style: { backgroundColor: "transparent", paddingBottom: "12px" } },
};

export const Verification = () => {
  const [id, setId] = useState();
  const [code, setCode] = useState();
  const [loader, setLoader] = useState(true);
  const [search, setSearch] = useState();
  const [data, setData] = useState([]);
  const [filterData, setFilterData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const navigate = useNavigate();
  const listRef = useRef(null);

  useEffect(() => {
    (async () => {
      await axios.get("http://localhost:4040/vender/allVenders")
        .then((res) => { setData(res.data.result); setLoader(false); })
        .catch((err) => console.log(err));
    })();
  }, [loader]);

  useEffect(() => {
    if (data) {
      const arr = [];
      data.reverse().forEach((e) => { if (e.verification === "Pending") arr.push(e); });
      setFilterData(arr);
      setFilteredData(arr);
    }
  }, [data]);

  useEffect(() => {
    const result = filterData.filter((e) => {
      return e.phno.toLowerCase().match(search.toLowerCase());
    });
    setFilteredData(result);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  useEffect(() => {
    if (id) {
      (async () => {
        setLoader(true);
        await axios.post(`http://localhost:4040/vender/documentApproved/${id}`, { code: code })
          .then((res) => { console.log(res); if (res.data.success === 1) toast.success(res.data.message); })
          .catch((err) => console.log(err));
      })();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  // NEW – GSAP row stagger
  useEffect(() => {
    if (!loader) {
      const ctx = gsap.context(() => {
        gsap.from(".rdt_TableRow", { y: 15, opacity: 0, duration: 0.35, stagger: 0.04, ease: "power2.out" });
      }, listRef);
      return () => ctx.revert();
    }
  }, [loader]);

  const columns = [
    { name: "Index", selector: (e, index) => index + 1, width: "70px" },
    { name: "First Name", selector: (e) => e.firstName },
    { name: "Last Name", selector: (e) => e.lastName },
    { name: "Phone No.", selector: (e) => e.phno },
    {
      name: "Profile",
      selector: (e) =>
        e.profile == null ? (
          <img className="w-9 h-9 rounded-full object-cover" src={require("../asset/user.jpg")} alt="" />
        ) : (
          <img className="w-9 h-9 rounded-full object-cover" src={e.profile} alt="" />
        ),
    },
    {
      name: "Reject",
      cell: (e) => (
        <button
          className="bg-red-50 text-red-600 border border-red-200 text-xs font-semibold rounded-lg px-3 py-1.5 hover:bg-red-100 transition-colors"
          onClick={() => { setCode(0); setId(e._id); }}
        >Rejected</button>
      ),
    },
    {
      name: "Approve",
      cell: (e) => (
        <button
          className="bg-[#EDF9E6] text-[#2D6B14] border border-[#5DBE3A]/30 text-xs font-semibold rounded-lg px-3 py-1.5 hover:bg-[#5DBE3A]/20 transition-colors"
          onClick={() => { setCode(1); setId(e._id); }}
        >Approved</button>
      ),
    },
    {
      name: "Details",
      cell: (e) => (
        <button
          onClick={() => navigate("/admin/details", { state: { Id: e._id, type: "vendor" } })}
          className="bg-blue-50 text-blue-700 border border-blue-200 text-xs font-semibold rounded-lg px-3 py-1.5 hover:bg-blue-100 transition-colors"
        >Details</button>
      ),
    },
  ];

  console.log(data);
  return (
    <>
      {loader && <Loader />}
      <AdminPageHeader
        title="Document Verification"
        subtitle={`${filteredData.length} vendor(s) pending verification`}
      />
      <div ref={listRef} className="bg-white rounded-xl border border-[#E8E8E8] shadow-sm overflow-hidden">
        <div className="overflow-y-auto">
          <DataTable
            customStyles={customTableStyles}
            fixedHeader
            subHeader
            subHeaderComponent={
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border border-[#E8E8E8] bg-[#F8F8F6] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#5DBE3A]/30 focus:border-[#5DBE3A] transition-all"
                type="text"
                placeholder="Search by phone number..."
              />
            }
            highlightOnHover
            fixedHeaderScrollHeight="440px"
            columns={columns}
            data={filteredData}
            pagination
          />
        </div>
      </div>
    </>
  );
};
