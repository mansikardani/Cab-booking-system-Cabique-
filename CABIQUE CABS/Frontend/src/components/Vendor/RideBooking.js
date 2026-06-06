import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { PiArrowsLeftRightBold } from 'react-icons/pi';
import Loader from '../../loader/Loader';

export const RideBooking = () => {
    const [loader, setLoader] = useState(false)
    const [data, setData] = useState()
    const { state } = useLocation()
    const navigate = useNavigate()

    useEffect(() => {
        (async () => {
            setLoader(true)
            await axios.get(`http://localhost:4040/booking/get_venderbooking/${state._id}`)
                .then(res => { setData(res.data.result); setLoader(false) })
                .catch(err => console.error("Error fetching bookings:", err))
        })()
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    return (
        <>
            {loader && <Loader />}
            <div className='w-full max-w-5xl mx-auto px-4 py-8'>
                {/* Route Header */}
                <div className='bg-white rounded-2xl border border-[#E8E8E8] shadow-sm p-6 mb-6'>
                    <div className='flex items-center gap-3 text-xl font-semibold text-[#1A1A1A] mb-2'>
                        <span className='capitalize'>{state.pickupLocation}</span>
                        <PiArrowsLeftRightBold className='text-[#5DBE3A]' />
                        <span className='capitalize'>{state.dropLocation}</span>
                    </div>
                    <div className='flex flex-wrap gap-4 mt-3'>
                        {[
                            { label: 'Date', value: state.date },
                            { label: 'Time', value: state.time },
                            { label: 'Price', value: `₹${state.price}` },
                            { label: 'Seats Available', value: state.availableSeat },
                        ].map((item, i) => (
                            <div key={i} className='bg-[#F8F8F6] rounded-xl px-4 py-2 text-center'>
                                <div className='text-xs font-medium uppercase tracking-widest text-[#8A8A8A]'>{item.label}</div>
                                <div className='font-semibold text-sm text-[#1A1A1A]'>{item.value}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bookings Table */}
                <div className='bg-white rounded-2xl border border-[#E8E8E8] shadow-sm overflow-hidden'>
                    <div className='px-6 py-4 border-b border-[#E8E8E8] flex items-center justify-between'>
                        <h2 className='text-lg font-semibold text-[#1A1A1A]'>Passenger Inquiries</h2>
                        {data && <span className='bg-[#EDF9E6] text-[#2D6B14] text-xs font-medium px-3 py-1 rounded-full'>{data?.length} Total</span>}
                    </div>

                    {data?.length === 0 ? (
                        <div className='p-12 text-center'>
                            <div className='text-4xl font-bold text-[#5DBE3A] opacity-20 mb-3'>🎫</div>
                            <div className='text-lg font-semibold text-[#4A4A4A]'>No Inquiry Found</div>
                        </div>
                    ) : (
                        <div className='overflow-x-auto'>
                            <table className='w-full text-sm text-left'>
                                <thead>
                                    <tr className='bg-[#F8F8F6] border-b border-[#E8E8E8]'>
                                        {['#', 'Profile', 'First Name', 'Last Name', 'Email', 'Phone', 'Action'].map(h => (
                                            <th key={h} className='px-5 py-3 text-xs font-medium uppercase tracking-widest text-[#8A8A8A]'>{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {data?.map((e, i) => {
                                        const ee = e.uid
                                        // Guard: if user was deleted, uid populate returns null
                                        if (!ee) {
                                            return (
                                                <tr key={i} className='border-b border-[#E8E8E8]'>
                                                    <td className='px-5 py-3 text-[#8A8A8A]'>{i + 1}</td>
                                                    <td colSpan={6} className='px-5 py-3 text-[#8A8A8A] italic text-sm'>User account no longer available</td>
                                                </tr>
                                            )
                                        }
                                        return (
                                            <tr key={i} className='border-b border-[#E8E8E8] hover:bg-[#F8FCF6] transition-colors'>
                                                <td className='px-5 py-3 text-[#8A8A8A]'>{i + 1}</td>
                                                <td className='px-5 py-3'>
                                                    <img className='w-9 h-9 rounded-full object-cover' src={!ee.profile ? require("../../asset/user.jpg") : ee.profile} alt="" />
                                                </td>
                                                <td className='px-5 py-3 font-medium text-[#1A1A1A]'>{ee.firstName}</td>
                                                <td className='px-5 py-3 text-[#4A4A4A]'>{ee.lastName}</td>
                                                <td className='px-5 py-3 text-[#4A4A4A]'>{ee.email}</td>
                                                <td className='px-5 py-3 text-[#4A4A4A]'>{ee.phno}</td>
                                                <td className='px-5 py-3'>
                                                    <button
                                                        onClick={() => navigate("/v_chat/u_chat", { state: ee._id })}
                                                        className='bg-[#EDF9E6] text-[#2D6B14] border border-[#5DBE3A]/30 text-xs font-semibold rounded-lg px-4 py-1.5 hover:bg-[#5DBE3A]/20 transition-colors'
                                                    >Chat</button>
                                                </td>
                                            </tr>
                                        )
                                    })}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}
