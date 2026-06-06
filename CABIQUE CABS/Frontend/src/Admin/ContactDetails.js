import axios from "axios";
import React, { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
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

export const ContactDetails = () => {
  const [search, setSearch] = useState();
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);

  useEffect(() => {
    (async () => {
      await axios.get("http://localhost:4040/contact/getContact")
        .then((res) => {
          console.log(res);
          setFilteredData(res.data.result);
          setData(res.data.result);
        })
        .catch((err) => console.log(err));
    })();
  }, []);

  useEffect(() => {
    const result = data.filter((e) => {
      return e.phno.toLowerCase().match(search.toLowerCase());
    });
    setFilteredData(result);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const columns = [
    { name: "Index", selector: (e, index) => index + 1, width: "70px" },
    { name: "Phone No.", selector: (e) => e.phno },
    { name: "Email", selector: (e) => e.email },
    {
      name: "Details",
      cell: (e) => (
        <button className="bg-[#EDF9E6] text-[#2D6B14] border border-[#5DBE3A]/30 text-xs font-semibold rounded-lg px-3 py-1.5 hover:bg-[#5DBE3A]/20 transition-colors">
          Details
        </button>
      ),
    },
  ];

  console.log(data);
  return (
    <>
      <AdminPageHeader
        title="Contact Messages"
        subtitle={`${data.length} message(s) received`}
      />
      <div className="bg-white rounded-xl border border-[#E8E8E8] shadow-sm overflow-hidden">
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
            data={filteredData.reverse()}
            pagination
          />
        </div>
      </div>
    </>
  );
};
