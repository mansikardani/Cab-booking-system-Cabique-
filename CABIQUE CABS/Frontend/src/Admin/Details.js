import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { GrFormView } from "react-icons/gr";
import { useLocation } from 'react-router-dom'
import { AdminPageHeader } from './AdminPageHeader';

export const Details = () => {
    const [data, setData] = useState()
    const location = useLocation()

    useEffect(() => {
        (async () => {
            if (location.state.type === "user") {
                await axios.get(`http://localhost:4040/user/userdata/${location.state.Id}`)
                    .then(res => { setData(res.data.data) })
                    .catch(err => console.log(err))
            }
            if (location.state.type === "vendor") {
                await axios.get(`http://localhost:4040/vender/getVender/${location.state.Id}`)
                    .then(res => { console.log(res); setData(res.data.data) })
                    .catch(err => console.log(err))
            }
        })()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const LabelValue = ({ label, value }) => (
        <div className='flex justify-between items-center py-3 px-4 border-b border-[#E8E8E8] hover:bg-[#F8FCF6] transition-colors'>
            <span className='text-xs font-medium uppercase tracking-widest text-[#8A8A8A]'>{label}</span>
            <span className='text-sm font-semibold text-[#1A1A1A]'>{value ?? 'null'}</span>
        </div>
    )

    if (location.state.type === "user") {
        return (
            <>
                <AdminPageHeader
                    title="User Details"
                    subtitle="Full profile of the selected user"
                    backLabel="Users"
                    backPath="/admin/userlist"
                />
                {data && <div className='w-full flex gap-4'>
                    <div className='w-1/3'>
                        <div className='bg-white rounded-xl border border-[#E8E8E8] shadow-sm overflow-hidden'>
                            <div className='px-4 py-3 border-b border-[#E8E8E8] bg-[#F8F8F6]'>
                                <h2 className='text-xs font-medium uppercase tracking-widest text-[#8A8A8A]'>Personal Info</h2>
                            </div>
                            <div className='text-center py-6 px-4'>
                                {data.profile == null
                                    ? <img className='w-20 h-20 mx-auto rounded-full object-cover border-2 border-[#5DBE3A]/30' src={require("../asset/user.jpg")} alt='' />
                                    : <img className='w-20 h-20 mx-auto rounded-full object-cover border-2 border-[#5DBE3A]/30' src={data.profile} alt='' />}
                                <div className='text-xl font-semibold text-[#1A1A1A] mt-3'>{data.firstName} {data.lastName}</div>
                            </div>
                            <LabelValue label="Email" value={data.email} />
                            <LabelValue label="Phone" value={data.phno} />
                            <LabelValue label="Address" value={data.address || 'null'} />
                        </div>
                    </div>
                    <div className='w-2/3'>
                        <div className='bg-white rounded-xl border border-[#E8E8E8] shadow-sm overflow-hidden'>
                            <div className='px-4 py-3 border-b border-[#E8E8E8] bg-[#F8F8F6]'>
                                <h2 className='text-xs font-medium uppercase tracking-widest text-[#8A8A8A]'>Account Details</h2>
                            </div>
                            <LabelValue label="Account Role" value={location.state.type} />
                            <LabelValue label="Profile Id" value={data._id} />
                            <LabelValue label="Created At" value={data.createAt} />
                            <LabelValue label="Last Login" value={data.lastLoggedin} />
                            <LabelValue label="Email" value={data.email} />
                            <LabelValue label="Phone" value={data.phno} />
                            <div className='flex justify-between items-center py-3 px-4 hover:bg-[#F8FCF6] transition-colors'>
                                <span className='text-xs font-medium uppercase tracking-widest text-[#8A8A8A]'>Status</span>
                                {data.LoginStatus === 0
                                    ? <span className='bg-[#EDF9E6] text-[#2D6B14] text-xs font-medium px-3 py-1 rounded-full'>Active</span>
                                    : <span className='bg-[#FEE2E2] text-[#991B1B] text-xs font-medium px-3 py-1 rounded-full'>Blocked</span>}
                            </div>
                        </div>
                    </div>
                </div>}
            </>
        )
    }

    if (location.state.type === "vendor") {
        return (
            <>
                <AdminPageHeader
                    title="Vendor Details"
                    subtitle="Full profile of the selected vendor"
                    backLabel="Vendors"
                    backPath="/admin/vendorlist"
                />
                {data && <div className='w-full flex gap-4'>
                    <div className='w-1/3'>
                        <div className='bg-white rounded-xl border border-[#E8E8E8] shadow-sm overflow-hidden'>
                            <div className='px-4 py-3 border-b border-[#E8E8E8] bg-[#F8F8F6]'>
                                <h2 className='text-xs font-medium uppercase tracking-widest text-[#8A8A8A]'>Personal Info</h2>
                            </div>
                            <div className='text-center py-6 px-4'>
                                {data.profile == null
                                    ? <img className='w-20 h-20 mx-auto rounded-full object-cover border-2 border-[#5DBE3A]/30' src={require("../asset/user.jpg")} alt='' />
                                    : <img className='w-20 h-20 mx-auto object-cover rounded-full border-2 border-[#5DBE3A]/30' src={data.profile} alt='' />}
                                <div className='text-xl font-semibold text-[#1A1A1A] mt-3'>{data.firstName} {data.lastName}</div>
                            </div>
                            <LabelValue label="Email" value={data.email} />
                            <LabelValue label="Phone" value={data.phno} />
                            <LabelValue label="Birthday" value={data.dob} />
                            <LabelValue label="Address" value={data.address || 'null'} />
                        </div>
                    </div>
                    <div className='w-2/3'>
                        <div className='bg-white rounded-xl border border-[#E8E8E8] shadow-sm overflow-hidden'>
                            <div className='px-4 py-3 border-b border-[#E8E8E8] bg-[#F8F8F6]'>
                                <h2 className='text-xs font-medium uppercase tracking-widest text-[#8A8A8A]'>Account Details</h2>
                            </div>
                            <LabelValue label="Account Role" value={location.state.type} />
                            <LabelValue label="Profile Id" value={data._id} />
                            <LabelValue label="Created At" value={data.createAt} />
                            <LabelValue label="Last Login" value={data.lastLoggin} />
                            <div className='flex justify-between items-center py-3 px-4 border-b border-[#E8E8E8] hover:bg-[#F8FCF6] transition-colors'>
                                <span className='text-xs font-medium uppercase tracking-widest text-[#8A8A8A]'>Aadhar No</span>
                                {data.aadharNo == null
                                    ? <span className='text-sm text-[#8A8A8A]'>null</span>
                                    : <div className='flex items-center gap-2'>
                                        <span className='text-sm font-semibold text-[#1A1A1A]'>{data.aadharNo}</span>
                                        <a target='_blank' rel='noreferrer' href={data.aadharimg} className='text-xl text-[#5DBE3A] cursor-pointer'><GrFormView /></a>
                                    </div>}
                            </div>
                            <div className='flex justify-between items-center py-3 px-4 border-b border-[#E8E8E8] hover:bg-[#F8FCF6] transition-colors'>
                                <span className='text-xs font-medium uppercase tracking-widest text-[#8A8A8A]'>Licence No</span>
                                {data.lienceImg == null
                                    ? <span className='text-sm text-[#8A8A8A]'>null</span>
                                    : <div className='flex items-center gap-2'>
                                        <span className='text-sm font-semibold text-[#1A1A1A]'>{data.lienceno}</span>
                                        <a target='_blank' rel='noreferrer' href={data.lienceImg} className='text-xl text-[#5DBE3A] underline cursor-pointer'><GrFormView /></a>
                                    </div>}
                            </div>
                            <LabelValue label="Licence Expiry" value={data.lienceExpirydate ?? 'null'} />
                            <div className='flex justify-between items-center py-3 px-4 border-b border-[#E8E8E8] hover:bg-[#F8FCF6] transition-colors'>
                                <span className='text-xs font-medium uppercase tracking-widest text-[#8A8A8A]'>Verification</span>
                                {data.verification == null
                                    ? <span className='bg-gray-100 text-gray-600 text-xs font-medium px-3 py-1 rounded-full'>Not Uploaded</span>
                                    : data.verification === "Pending"
                                        ? <span className='bg-[#FEF3C7] text-[#92400E] text-xs font-medium px-3 py-1 rounded-full'>Pending</span>
                                        : data.verification === "Rejected"
                                            ? <span className='bg-[#FEE2E2] text-[#991B1B] text-xs font-medium px-3 py-1 rounded-full'>Rejected</span>
                                            : <span className='bg-[#EDF9E6] text-[#2D6B14] text-xs font-medium px-3 py-1 rounded-full'>Verified</span>}
                            </div>
                            <div className='flex justify-between items-center py-3 px-4 hover:bg-[#F8FCF6] transition-colors'>
                                <span className='text-xs font-medium uppercase tracking-widest text-[#8A8A8A]'>Status</span>
                                {data.LoginStatus === 0
                                    ? <span className='bg-[#EDF9E6] text-[#2D6B14] text-xs font-medium px-3 py-1 rounded-full'>Active</span>
                                    : <span className='bg-[#FEE2E2] text-[#991B1B] text-xs font-medium px-3 py-1 rounded-full'>Blocked</span>}
                            </div>
                        </div>
                    </div>
                </div>}
            </>
        )
    }
}
