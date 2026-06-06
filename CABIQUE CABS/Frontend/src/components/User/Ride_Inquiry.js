import axios from 'axios';
import React, { useEffect, useRef, useState } from 'react';
import { PiArrowsLeftRightBold } from 'react-icons/pi';
import Loader from '../../loader/Loader';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FaStar } from 'react-icons/fa';
import { IoDownloadOutline } from 'react-icons/io5';
import { MdDeleteOutline } from 'react-icons/md';
import { LiveTrackModal } from './LiveTrackModal';
import { RideStatusBadge, PaymentStatusBadge } from '../StatusBadge';
import { generateInvoicePDF } from '../../utils/generateInvoice';

const POLL_INTERVAL = 15000; // 15 seconds

export const Ride_Inquiry = () => {
    const [data, setdata] = useState();
    const id = JSON.parse(localStorage.getItem('session_uid'));
    const navigate = useNavigate();
    const pollRef = useRef(null);

    const [reviewModalOpen, setReviewModalOpen] = useState(false);
    const [reviewData, setReviewData] = useState({ bookingId: null, vendorId: null });
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [comment, setComment] = useState("");

    const [trackModalOpen, setTrackModalOpen] = useState(false);
    const [trackRide, setTrackRide] = useState(null);

    const fetchHistory = async () => {
        try {
            const res = await axios.get(`http://localhost:4040/booking/get_booking/${id}`);
            setdata(res.data.populatedData);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchHistory();
        // Start polling for active rides
        pollRef.current = setInterval(() => {
            fetchHistory();
        }, POLL_INTERVAL);
        return () => clearInterval(pollRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const clearHistory = async () => {
        if (!window.confirm("Are you sure you want to clear your entire ride history?")) return;
        await axios.post(`http://localhost:4040/booking/clear_history/${id}`)
            .then(res => {
                if (res.data.success === 1) { toast.success("History cleared!"); fetchHistory(); }
            })
            .catch(() => toast.error("Error clearing history"));
    };

    const deleteBooking = async (bookingId, rideStatus) => {
        if (!['Completed', 'Cancelled'].includes(rideStatus)) {
            toast.warning("Only completed or cancelled rides can be removed.");
            return;
        }
        if (!window.confirm("Remove this ride from your history?")) return;
        try {
            const res = await axios.delete(`http://localhost:4040/booking/delete/${bookingId}`, {
                data: { userId: id }
            });
            if (res.data.success === 1) { toast.success("Removed from history."); fetchHistory(); }
            else toast.error(res.data.message);
        } catch {
            toast.error("Failed to remove.");
        }
    };

    const submitReview = async () => {
        if (rating === 0) { toast.error("Please select a rating."); return; }
        try {
            const res = await axios.post('http://localhost:4040/review/add', {
                bookingId: reviewData.bookingId,
                vendorId: reviewData.vendorId,
                userId: id,
                rating,
                comment
            });
            if (res.data.success) {
                toast.success("Review submitted!");
                setReviewModalOpen(false); setRating(0); setComment('');
            } else {
                toast.error(res.data.message);
            }
        } catch {
            toast.error("Failed to submit review");
        }
    };

    const filteredData = data?.filter(b => !b.isDeleted) || [];

    return (
        <>
            {!data && <Loader />}
            <div className='w-full max-w-6xl mx-auto px-4 py-8'>
                <div className='flex items-center justify-between mb-6'>
                    <h1 className='text-2xl font-semibold text-[#1A1A1A]'>Booking History</h1>
                    <div className='flex gap-3 items-center'>
                        {data && (
                            <span className='bg-[#EDF9E6] text-[#2D6B14] text-sm font-medium px-4 py-1.5 rounded-full'>
                                {filteredData.length} Bookings
                            </span>
                        )}
                        {filteredData.length > 0 && (
                            <button
                                onClick={clearHistory}
                                className='text-red-500 hover:text-white hover:bg-red-500 border border-red-500 transition-colors text-sm font-medium px-4 py-1.5 rounded-full'
                            >
                                Clear History
                            </button>
                        )}
                    </div>
                </div>
                <div className='border-b border-[#E8E8E8] mb-6' />
                <div className='flex flex-wrap gap-5 justify-start'>
                    {[...filteredData].reverse().map((booking, i) => {
                        const ee = booking.rideid;
                        if (!ee) return null;

                        const rideStatus  = ee.rideStatus || 'Active';
                        const payStatus   = booking.paymentStatus || 'Pending';
                        const isCompleted = payStatus === 'Paid' && rideStatus === 'Completed';
                        const isCancelled = rideStatus === 'Cancelled' || payStatus === 'Cancelled';
                        const isPaid      = payStatus === 'Paid';
                        const canDelete   = isCompleted || isCancelled;
                        const isActiveRide= isPaid && !['Completed', 'Cancelled'].includes(rideStatus);

                        return (
                            <div
                                key={i}
                                className='bg-white rounded-2xl border border-[#E8E8E8] shadow-sm w-full max-w-sm hover:shadow-md hover:border-[#5DBE3A]/40 hover:-translate-y-1 transition-all duration-300 overflow-hidden relative'
                            >
                                <div className='p-5'>
                                    {/* Status row */}
                                    <div className='flex items-center justify-between mb-3'>
                                        <RideStatusBadge status={isCancelled ? 'Cancelled' : rideStatus} />
                                        <div className='flex items-center gap-2'>
                                            <span className='text-xs text-[#8A8A8A] font-medium'>{ee.date}</span>
                                            {canDelete && (
                                                <button
                                                    onClick={() => deleteBooking(booking._id, rideStatus)}
                                                    className='text-red-400 hover:text-red-600 hover:bg-red-50 p-1 rounded transition-colors'
                                                    title="Remove from history"
                                                >
                                                    <MdDeleteOutline size={18} />
                                                </button>
                                            )}
                                        </div>
                                    </div>

                                    {/* Payment badge */}
                                    <div className='mb-3'>
                                        <PaymentStatusBadge status={payStatus} />
                                    </div>

                                    {/* Vehicle & driver info */}
                                    <div className='flex items-center gap-4'>
                                        <img
                                            className='w-14 h-14 rounded-xl object-cover object-center shrink-0'
                                            src={ee.carId?.vehicleImg}
                                            alt="car"
                                        />
                                        <div>
                                            <div className='font-semibold text-[#1A1A1A]'>{ee.carId?.vehicleModel}</div>
                                            <div className='text-sm font-semibold text-[#4A4A4A] mt-1'>
                                                {ee.vendorId?.firstName} {ee.vendorId?.lastName}
                                            </div>
                                            <div className='text-xs text-[#8A8A8A]'>{ee.vendorId?.phno}</div>
                                        </div>
                                    </div>
                                </div>

                                {/* Route */}
                                <div className='border-t border-[#E8E8E8] px-5 py-4 flex items-center justify-between'>
                                    <div className='text-center flex-1'>
                                        <div className='text-xs font-medium uppercase tracking-widest text-[#8A8A8A]'>FROM</div>
                                        <div className='font-semibold text-sm text-[#1A1A1A] capitalize truncate px-1'>{ee.pickupLocation}</div>
                                    </div>
                                    <PiArrowsLeftRightBold className='text-xl text-[#5DBE3A] flex-shrink-0' />
                                    <div className='text-center flex-1'>
                                        <div className='text-xs font-medium uppercase tracking-widest text-[#8A8A8A]'>TO</div>
                                        <div className='font-semibold text-sm text-[#1A1A1A] capitalize truncate px-1'>{ee.dropLocation}</div>
                                    </div>
                                </div>

                                {/* Action buttons */}
                                <div className='bg-[#F8F8F6] px-5 py-3 flex gap-2 flex-wrap'>
                                    {/* Chat — gated behind payment */}
                                    {isPaid ? (
                                        <button
                                            onClick={() => navigate('/user_chat/u_chat', { state: ee.vendorId?._id })}
                                            className='flex-1 border border-[#5DBE3A] text-[#5DBE3A] text-xs font-semibold rounded-lg py-2 hover:bg-[#5DBE3A] hover:text-white transition-colors'
                                        >Chat</button>
                                    ) : (
                                        <button
                                            disabled
                                            className='flex-1 border border-[#E8E8E8] text-[#C8C8C8] text-xs font-semibold rounded-lg py-2 cursor-not-allowed'
                                            title="Pay to unlock chat"
                                        >Chat 🔒</button>
                                    )}

                                    {/* Review for completed rides */}
                                    {isCompleted && (
                                        <button
                                            onClick={() => {
                                                setReviewData({ bookingId: booking._id, vendorId: ee.vendorId?._id });
                                                setReviewModalOpen(true);
                                            }}
                                            className='flex-1 bg-[#5DBE3A] text-white text-xs font-semibold rounded-lg py-2 hover:bg-[#4CAF30] transition-colors'
                                        >Review</button>
                                    )}

                                    {/* Track for active paid rides */}
                                    {isActiveRide && (
                                        <button
                                            onClick={() => { setTrackRide(ee); setTrackModalOpen(true); }}
                                            className='flex-1 bg-[#2D6B14] text-white text-xs font-semibold rounded-lg py-2 hover:bg-[#1A420A] transition-colors'
                                        >Live Track</button>
                                    )}

                                    {/* Invoice download for paid */}
                                    {isPaid && (
                                        <button
                                            onClick={() => {
                                                generateInvoicePDF({ ...booking, rideid: ee });
                                                toast.success("Invoice downloaded!");
                                            }}
                                            className='flex-1 border border-[#8A8A8A] text-[#4A4A4A] text-xs font-semibold rounded-lg py-2 hover:bg-[#F0F0F0] transition-colors flex items-center justify-center gap-1'
                                        >
                                            <IoDownloadOutline /> Invoice
                                        </button>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {filteredData.length === 0 && data && (
                    <div className='text-center py-20 text-[#8A8A8A]'>
                        <div className='text-5xl mb-4'>🎫</div>
                        <p className='font-medium'>No bookings yet.</p>
                        <p className='text-sm'>Search and book your first ride!</p>
                    </div>
                )}
            </div>

            {/* Review Modal */}
            {reviewModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
                    <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-2xl relative">
                        <button
                            onClick={() => { setReviewModalOpen(false); setRating(0); setComment(""); }}
                            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                        >✕</button>
                        <h2 className="text-xl font-semibold text-center mb-4 text-[#1A1A1A]">Rate Your Ride</h2>
                        <div className="flex justify-center gap-2 mb-4">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    key={star}
                                    type="button"
                                    onMouseEnter={() => setHoverRating(star)}
                                    onMouseLeave={() => setHoverRating(0)}
                                    onClick={() => setRating(star)}
                                    className="focus:outline-none transition-transform hover:scale-110"
                                >
                                    <FaStar className={`text-3xl ${star <= (hoverRating || rating) ? "text-yellow-400" : "text-gray-200"}`} />
                                </button>
                            ))}
                        </div>
                        <textarea
                            className="w-full bg-[#F8F8F6] border border-[#E8E8E8] rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#5DBE3A]"
                            rows="3"
                            placeholder="Write a comment (optional)..."
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            maxLength="300"
                        />
                        <div className="text-right text-xs text-gray-400 mt-1 mb-4">{comment.length}/300</div>
                        <button
                            disabled={rating === 0}
                            onClick={submitReview}
                            className="w-full bg-[#5DBE3A] text-white font-semibold py-3 rounded-xl hover:bg-[#4CAF30] disabled:opacity-50 transition-colors cursor-pointer"
                        >
                            Submit Review
                        </button>
                    </div>
                </div>
            )}

            <LiveTrackModal
                isOpen={trackModalOpen}
                onClose={() => setTrackModalOpen(false)}
                ride={trackRide}
            />
        </>
    );
};
