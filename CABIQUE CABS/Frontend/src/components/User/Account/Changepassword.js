import axios from 'axios';
import React, { useState } from 'react'
import { BiShowAlt, BiHide } from "react-icons/bi";
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { selectUser } from '../../../store/services/authSlice';
import Loader from '../../../loader/Loader';

export const Changepassword = () => {
    const [password, setPassword] = useState()
    const [newPassword, setNewpassword] = useState()
    const [confirmnewpassword, setConfirmnewpassword] = useState()
    const [visibale, setVisibale] = useState(false);
    const [loader, setLoader] = useState(false)
    const userdata = useSelector(selectUser)

    console.log(userdata?._id)

    const updatepassword = async () => {
        if (localStorage.getItem("session_vid")) {
            if (newPassword && confirmnewpassword) {
                if (newPassword === confirmnewpassword) {
                    setLoader(true)
                    const data = { password, newPassword }
                    axios.post(`http://localhost:4040/vender/updatePassword/${userdata._id}`, data)
                        .then(res => {
                            if (res.data.success === 1) { setPassword(""); setNewpassword(""); setConfirmnewpassword(""); setLoader(false); toast.success(res.data.message) }
                            else { setLoader(false); toast.error(res.data.message) }
                        })
                        .catch(err => console.log(err))
                } else { toast.warning("Please Enter Newpassword and Confirmpassword Are Same") }
            } else { toast.warning("Please Enter Details") }
        }
        if (localStorage.getItem("session_uid")) {
            if (newPassword && confirmnewpassword) {
                if (newPassword === confirmnewpassword) {
                    setLoader(true)
                    const data = { password, newPassword }
                    axios.patch(`http://localhost:4040/user/updatePassword/${userdata._id}`, data)
                        .then(res => {
                            if (res.data.success === 1) { setPassword(""); setNewpassword(""); setConfirmnewpassword(""); setLoader(false); toast.success(res.data.message) }
                            else { setLoader(false); toast.error(res.data.message) }
                        })
                        .catch(err => console.log(err))
                } else { toast.warning("Please Enter Newpassword and Confirmpassword Are Same") }
            } else { toast.warning("Please Enter Details") }
        }
    }

    const PasswordField = ({ label, value, onChange }) => (
        <div className='grid space-y-1.5'>
            <label className='text-sm font-medium text-[#4A4A4A]'>{label}</label>
            <div className='flex w-full bg-white border border-[#E8E8E8] rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-[#5DBE3A]/30 focus-within:border-[#5DBE3A] transition-all duration-200'>
                <input
                    className='p-2.5 w-full focus:outline-none text-[#1A1A1A] placeholder-[#8A8A8A] bg-transparent text-sm'
                    type={visibale ? "text" : "password"}
                    value={value}
                    onChange={onChange}
                />
                {visibale
                    ? <BiShowAlt className="text-lg mx-3 self-center cursor-pointer text-[#8A8A8A]" onClick={() => setVisibale(false)} />
                    : <BiHide className="text-lg mx-3 self-center cursor-pointer text-[#8A8A8A]" onClick={() => setVisibale(true)} />}
            </div>
        </div>
    )

    return (
        <>
            {loader && <Loader />}
            <div className='min-h-screen bg-gradient-to-br from-[#F0F9EB] to-[#F8F8F6] py-10 px-4'>
                <div className='w-full max-w-md mx-auto glass rounded-2xl shadow-xl p-8 space-y-6'>
                    <h2 className='text-xl font-semibold text-[#1A1A1A] text-center'>Change Password</h2>
                    <div className='space-y-4'>
                        <PasswordField label="Old Password" value={password} onChange={e => setPassword(e.target.value)} />
                        <PasswordField label="New Password" value={newPassword} onChange={e => setNewpassword(e.target.value)} />
                        <PasswordField label="Confirm New Password" value={confirmnewpassword} onChange={e => setConfirmnewpassword(e.target.value)} />
                    </div>
                    <button
                        onClick={updatepassword}
                        className='bg-[#5DBE3A] hover:bg-[#4CAF30] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 w-full py-2.5 font-semibold text-white rounded-lg'
                    >Save Changes</button>
                </div>
            </div>
        </>
    )
}
