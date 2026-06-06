import axios from "axios";
import React, { useEffect, useState } from "react";

export const Profile = () => {
  const [open, setOpen] = useState(true);
  const [data, setData] = useState();
  const [firstName, setFirstname] = useState();
  const [lastName, setLastname] = useState();
  const [email, setEmail] = useState();
  const [password, setPassword] = useState("");
  const [newPassword, setNewpassword] = useState("");
  const [confirmnewpassword, setConfirmnewpassword] = useState("");
  const id = sessionStorage.getItem("session_id");

  useEffect(() => {
    (async () => {
      await axios
        .get(`http://localhost:4040/admin/adminGet/${id}`)
        .then((res) => setData(res.data.result))
        .catch((err) => console.log(err));
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  console.log(data);

  useEffect(() => {
    if (data) {
      setFirstname(data.firstName);
      setLastname(data.lastName);
      setEmail(data.email);
    }
  }, [data]);

  const update = async () => {
    const updateData = { firstName, lastName, email };
    console.log(updateData);
    await axios
      .patch(`http://localhost:4040/admin/updateProfile/${id}`, updateData)
      .then((res) => { console.log(res); if (res.data.success === 1) window.location.reload(); })
      .catch((err) => console.log(err));
  };

  const changepassword = async () => {
    const Pdata = { password, newPassword, confirmnewpassword };
    console.log(Pdata);
    if (newPassword === confirmnewpassword) {
      await axios
        .post(`http://localhost:4040/admin/changePassword/${id}`, { password, newPassword })
        .then((res) => alert(res.data.message))
        .catch((err) => console.log(err));
    } else {
      alert("Please Enter Newpassword and Confirmpassword Are Same");
    }
  };

  const inputCls = "w-full bg-white border border-[#E8E8E8] rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#5DBE3A]/30 focus:border-[#5DBE3A] transition-all duration-200 text-[#1A1A1A] text-sm";
  const labelCls = "text-xs font-medium uppercase tracking-widest text-[#8A8A8A] mb-1.5 block";

  return (
    <>
      <div className="bg-white rounded-xl border border-[#E8E8E8] shadow-sm p-8 mb-5 text-center">
        <img className="w-20 h-20 rounded-full object-cover mx-auto border-2 border-[#5DBE3A]/30" src={require("../asset/animation_loh24k7f_small.gif")} alt="admin" />
        <div className="text-lg font-semibold text-[#1A1A1A] mt-3">{data?.firstName} {data?.lastName}</div>
        <div className="text-sm text-[#8A8A8A]">Administrator</div>
      </div>

      <div className="flex gap-3 mb-5">
        <button
          onClick={() => setOpen(true)}
          className={`px-5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${open ? "bg-[#111827] text-white" : "bg-white border border-[#E8E8E8] text-[#4A4A4A] hover:bg-[#F8F8F6]"}`}
        >Personal Details</button>
        <button
          onClick={() => setOpen(false)}
          className={`px-5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${!open ? "bg-[#111827] text-white" : "bg-white border border-[#E8E8E8] text-[#4A4A4A] hover:bg-[#F8F8F6]"}`}
        >Change Password</button>
      </div>

      <div className="bg-white rounded-xl border border-[#E8E8E8] shadow-sm p-6">
        {open ? (
          <div className="space-y-5">
            <div className="text-sm font-semibold text-[#1A1A1A] mb-4">Personal Details</div>
            <div className="flex w-full gap-4">
              <div className="grid w-full space-y-1.5">
                <label className={labelCls}>First Name</label>
                <input className={inputCls} onChange={(e) => setFirstname(e.target.value)} value={firstName} type="text" />
              </div>
              <div className="grid w-full space-y-1.5">
                <label className={labelCls}>Last Name</label>
                <input className={inputCls} onChange={(e) => setLastname(e.target.value)} value={lastName} type="text" />
              </div>
              <div className="grid w-full space-y-1.5">
                <label className={labelCls}>Email Address</label>
                <input className={inputCls} onChange={(e) => setEmail(e.target.value)} value={email} type="email" />
              </div>
            </div>
            <div className="flex justify-end">
              <button onClick={update} className="bg-[#5DBE3A] hover:bg-[#4CAF30] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 text-white font-medium px-6 py-2 rounded-lg text-sm">
                Update
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="text-sm font-semibold text-[#1A1A1A] mb-4">Change Password</div>
            <div className="flex w-full gap-4">
              <div className="grid w-full space-y-1.5">
                <label className={labelCls}>Old Password</label>
                <input className={inputCls} onChange={(e) => setPassword(e.target.value)} value={password} type="password" />
              </div>
              <div className="grid w-full space-y-1.5">
                <label className={labelCls}>New Password</label>
                <input className={inputCls} onChange={(e) => setNewpassword(e.target.value)} value={newPassword} type="password" />
              </div>
              <div className="grid w-full space-y-1.5">
                <label className={labelCls}>Confirm Password</label>
                <input className={inputCls} onChange={(e) => setConfirmnewpassword(e.target.value)} value={confirmnewpassword} type="password" />
              </div>
            </div>
            <div className="flex justify-end">
              <button onClick={changepassword} className="bg-[#5DBE3A] hover:bg-[#4CAF30] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 text-white font-medium px-6 py-2 rounded-lg text-sm">
                Update
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};
