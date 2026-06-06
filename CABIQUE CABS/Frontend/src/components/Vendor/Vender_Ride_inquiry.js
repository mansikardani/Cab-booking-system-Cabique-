import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { PiArrowsLeftRightBold } from 'react-icons/pi';
import Loader from '../../loader/Loader';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { MdDelete } from 'react-icons/md';
import RideStatusStepper from '../RideStatusStepper';
import { RideStatusBadge } from '../StatusBadge';

export const Vender_Ride_inquiry = () => {
    const [data, setdata] = useState();
    const [expandedId, setExpandedId] = useState(null);
    const navigate = useNavigate();
    const id = JSON.parse(localStorage.getItem('session_vid'));

    const fetchRides = async () => {
        await axios.get(`http://localhost:4040/ride/venderInquiry/${id}`)
            .then(res => setdata(res.data.result))
            .catch(err => console.log(err));
    };

    useEffect(() => {
        fetchRides();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const deleteRide = async (e, rideId, rideStatus) => {
        e.stopPropagation();
        if (['Active', 'DriverOnTheWay', 'DriverArrived', 'RideInProgress'].includes(rideStatus)) {
            toast.warning("Cannot delete an active ride. Cancel it first.");
            return;
        }
        if (!window.confirm('Are you sure you want to delete this ride? This cannot be undone.')) return;
        try {
            const res = await axios.post('http://localhost:4040/ride/deleteRide', { id: rideId });
            if (res.data.success === 1) {
                toast.success(res.data.message);
                setdata(prev => prev.filter(r => r._id !== rideId));
            } else {
                toast.error(res.data.message);
            }
        } catch {
            toast.error("Failed to delete ride");
        }
    };

    const updateStatus = async (rideId, newStatus) => {
        try {
            const res = await axios.post(`http://localhost:4040/ride/updateStatus/${rideId}`, {
                rideStatus: newStatus,
                vendorId: id
            });
            if (res.data.success === 1) {
                toast.success("Status updated!");
                setdata(prev => prev.map(r => r._id === rideId ? { ...r, rideStatus: newStatus } : r));
            } else {
                toast.error(res.data.message || "Update failed.");
            }
        } catch {
            toast.error("Failed to update status");
        }
    };

    const filteredData = data?.filter(r => r.isDeleted !== true) || [];

    return (
        <>
            {!data && <Loader />}
            <div className='w-full max-w-6xl mx-auto px-4 py-8'>
                <div className='flex items-center justify-between mb-6'>
                    <h1 className='text-2xl font-semibold text-[#1A1A1A]'>My Rides</h1>
                    {data && <span className='bg-[#EDF9E6] text-[#2D6B14] text-sm font-medium px-4 py-1.5 rounded-full'>{filteredData.length} Rides</span>}
                </div>
                <div className='border-b border-[#E8E8E8] mb-6' />
                <div className='flex flex-wrap gap-5 justify-start'>
                    {[...filteredData].reverse().map((e, i) => {
                        const ee = e.carId;
                        const isExpanded = expandedId === e._id;

                        return (
                            <div
                                key={i}
                                className='bg-white rounded-2xl border border-[#E8E8E8] shadow-sm w-full max-w-sm hover:shadow-md hover:border-[#5DBE3A]/40 transition-all duration-300 overflow-hidden'
                            >
                                {/* Card Header */}
                                <div
                                    className='p-5 cursor-pointer'
                                    onClick={() => navigate("/ride_book", { state: e })}
                                >
                                    <div className='flex justify-between items-start mb-3'>
                                        <RideStatusBadge status={e.rideStatus || 'Active'} />
                                        <div className='flex items-center gap-2'>
                                            <span className='text-xs text-[#8A8A8A] font-medium'>{e.date} | {e.time}</span>
                                            <button
                                                onClick={(ev) => { ev.stopPropagation(); deleteRide(ev, e._id, e.rideStatus); }}
                                                className='text-[#ef4444] hover:bg-[#fee2e2] p-1.5 rounded transition-colors'
                                                title='Delete Ride'
                                            >
                                                <MdDelete size={18} />
                                            </button>
                                        </div>
                                    </div>
                                    <div className='flex items-center gap-3'>
                                        <img
                                            className='w-12 h-12 rounded-xl object-cover shrink-0'
                                            src={ee?.vehicleImg || "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/No_image_available.svg/1024px-No_image_available.svg.png"}
                                            alt="vehicle"
                                        />
                                        <div>
                                            <div className='font-semibold text-[#1A1A1A]'>{ee?.vehicleModel || 'Vehicle'}</div>
                                            <div className='text-xs text-[#8A8A8A]'>{ee?.vehicleNumber || 'N/A'}</div>
                                            <div className='text-xs text-[#8A8A8A]'>{ee?.vehicleBrand}</div>
                                        </div>
                                        <div className='ml-auto text-right'>
                                            <div className='text-xl font-bold text-[#5DBE3A]'>₹{e.price}</div>
                                            <div className='text-xs text-[#8A8A8A]'>{e.availableSeat} seats</div>
                                        </div>
                                    </div>
                                </div>

                                {/* Route */}
                                <div className='border-t border-[#E8E8E8] px-5 py-3 flex items-center justify-between'>
                                    <div className='text-center'>
                                        <div className='text-xs font-medium uppercase tracking-widest text-[#8A8A8A]'>FROM</div>
                                        <div className='font-semibold text-sm text-[#1A1A1A] capitalize'>{e.pickupLocation}</div>
                                    </div>
                                    <PiArrowsLeftRightBold className='text-xl text-[#5DBE3A]' />
                                    <div className='text-center'>
                                        <div className='text-xs font-medium uppercase tracking-widest text-[#8A8A8A]'>TO</div>
                                        <div className='font-semibold text-sm text-[#1A1A1A] capitalize'>{e.dropLocation}</div>
                                    </div>
                                </div>

                                {/* Status Expand Toggle */}
                                {e.rideStatus !== 'Cancelled' && (
                                    <div className='border-t border-[#E8E8E8] px-5 py-2'>
                                        <button
                                            onClick={() => setExpandedId(isExpanded ? null : e._id)}
                                            className='text-xs text-[#5DBE3A] font-medium hover:text-[#4CAF30] transition-colors w-full text-left flex items-center justify-between py-1'
                                        >
                                            <span>{isExpanded ? 'Hide status controls' : 'Manage ride status'}</span>
                                            <span>{isExpanded ? '▲' : '▼'}</span>
                                        </button>

                                        {isExpanded && (
                                            <div className='pt-3 pb-2 border-t border-[#E8E8E8] mt-2'>
                                                <RideStatusStepper
                                                    currentStatus={e.rideStatus || 'Active'}
                                                    isVendor={true}
                                                    onStatusChange={(newStatus) => updateStatus(e._id, newStatus)}
                                                />
                                            </div>
                                        )}
                                    </div>
                                )}

                                {/* Chat with bookers */}
                                <div className='bg-[#F8F8F6] px-5 py-3 border-t border-[#E8E8E8]'>
                                    <button
                                        onClick={() => navigate("/ride_book", { state: e })}
                                        className='w-full border border-[#5DBE3A] text-[#5DBE3A] text-xs font-semibold rounded-lg py-2 hover:bg-[#5DBE3A] hover:text-white transition-colors'
                                    >
                                        View Bookings
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
                {filteredData.length === 0 && data && (
                    <div className='text-center py-20 text-[#8A8A8A]'>
                        <div className='text-5xl mb-4'>🚗</div>
                        <p className='font-medium'>No rides yet.</p>
                        <p className='text-sm'>Add your first ride to get started.</p>
                    </div>
                )}
            </div>
        </>
    )
}
