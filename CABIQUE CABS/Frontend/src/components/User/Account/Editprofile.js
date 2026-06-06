import React, { useRef, useState } from "react";
import { AiOutlineCamera } from "react-icons/ai";
import { useEffect } from "react";
import axios from "axios";
import Loader from "../../../loader/Loader";
import { useSelector } from "react-redux";
import { selectUser } from "../../../store/services/authSlice";
import { toast } from "react-toastify";

export const Editprofile = () => {
  const [firstName, setFirstname] = useState();
  const [lastName, setLastname] = useState();
  const [phon, setPhon] = useState();
  const [email, setEmail] = useState();
  const [address, setAddress] = useState();
  const [profile, setProfile] = useState();
  const [loader, setLoader] = useState(false);
  const inputRef = useRef();
  const formdata = new FormData();
  const [a, setA] = useState(0);

  const data = useSelector(selectUser);

  useEffect(() => {
    if (a === 0) {
      setLoader(true);
      setFirstname(data?.firstName);
      setLastname(data?.lastName);
      setPhon(data?.phno);
      setEmail(data?.email);
      setAddress(data?.address);
      if (data) { setLoader(false); setA(1); }
    }
  }, [a, data]);

  useEffect(() => {
    if (localStorage.getItem("session_vid")) {
      if (profile) {
        (async () => {
          setLoader(true);
          formdata.append("venderProfile", profile);
          if (formdata) {
            await axios
              .post(`http://localhost:4040/vender/venderProfile/${data._id}`, formdata)
              .then((res) => {
                if (res.data.success === 1) { setLoader(false); toast.success(res.data.message); }
                else { setLoader(false); toast.error(res.data.message); }
              })
              .catch((err) => console.log(err));
          }
        })();
      }
    }
    if (localStorage.getItem("session_uid")) {
      if (profile) {
        (async () => {
          setLoader(true);
          formdata.append("profile", profile);
          if (formdata) {
            await axios
              .post(`http://localhost:4040/user/profileUpdate/${data._id}`, formdata)
              .then((res) => {
                if (res.data.success === 1) { setLoader(false); toast.success(res.data.message); }
                else { setLoader(false); toast.error(res.data.message); }
              })
              .catch((err) => console.log(err));
          }
        })();
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile]);

  const update = async (e) => {
    e.preventDefault();
    const updatedata = { firstName, lastName, email, address };
    if (localStorage.getItem("session_vid")) {
      await axios.patch(`http://localhost:4040/vender/update/${data._id}`, updatedata)
        .then((res) => { if (res.data.success === 1) toast.success(res.data.message); else toast.warning(res.data.message); })
        .catch((err) => console.log(err));
    }
    if (localStorage.getItem("session_uid")) {
      await axios.patch(`http://localhost:4040/user/updateUser/${data._id}`, updatedata)
        .then((res) => { if (res.data.success === 1) toast.success(res.data.message); else toast.warning(res.data.message); })
        .catch((err) => console.log(err));
    }
  };

  const inputCls = "w-full bg-white border border-[#E8E8E8] rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#5DBE3A]/30 focus:border-[#5DBE3A] transition-all duration-200 text-[#1A1A1A] text-sm";
  const labelCls = "text-sm font-medium text-[#4A4A4A] mb-1.5 block";

  return (
    <>
      {loader && <Loader />}
      <div className="min-h-screen bg-gradient-to-br from-[#F0F9EB] to-[#F8F8F6] py-10 px-4">
        <div className="w-full max-w-md mx-auto glass rounded-2xl shadow-xl p-8">
          <h2 className="text-xl font-semibold text-[#1A1A1A] mb-6 text-center">Edit Profile</h2>
          <form onSubmit={update} className="space-y-5">
            {/* Avatar */}
            <div
              onClick={() => inputRef.current.click()}
              className="flex w-full justify-center items-end mb-2 cursor-pointer"
            >
              <input ref={inputRef} onChange={(e) => setProfile(e.target.files[0])} className="hidden" type="file" />
              <div className="relative">
                <img
                  className="w-20 h-20 rounded-full object-cover border-2 border-[#5DBE3A]/30"
                  src={data?.profile == null ? require("../../../asset/user.jpg") : data?.profile}
                  alt="profile"
                />
                <span className="absolute bottom-0 right-0 bg-[#5DBE3A] rounded-full p-1">
                  <AiOutlineCamera className="text-white text-sm" />
                </span>
              </div>
            </div>

            <div className="grid gap-4">
              <div>
                <label className={labelCls}>First Name</label>
                <input className={inputCls} type="text" onChange={(e) => setFirstname(e.target.value)} value={firstName} />
              </div>
              <div>
                <label className={labelCls}>Last Name</label>
                <input className={inputCls} type="text" value={lastName} onChange={(e) => setLastname(e.target.value)} />
              </div>
              <div>
                <label className={labelCls}>Mobile Number</label>
                <input className="w-full bg-[#F0F0F0] border border-[#E8E8E8] rounded-lg px-4 py-2.5 text-sm text-[#8A8A8A] cursor-not-allowed" type="text" value={phon} disabled />
              </div>
              <div>
                <label className={labelCls}>Email</label>
                <input className={inputCls} type="text" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
              <div>
                <label className={labelCls}>Address</label>
                <input className={inputCls} type="text" value={address} onChange={(e) => setAddress(e.target.value)} />
              </div>
            </div>

            <button className="bg-[#5DBE3A] hover:bg-[#4CAF30] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 w-full py-2.5 font-semibold text-white rounded-lg">
              Save Changes
            </button>
          </form>
        </div>
      </div>
    </>
  );
};
