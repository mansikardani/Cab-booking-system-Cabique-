import axios from 'axios'
import React, { useEffect, useRef, useState } from 'react'
import { AiOutlineCheckCircle } from 'react-icons/ai'
import { useLocation, useNavigate } from 'react-router-dom'
import { PiArrowsLeftRightBold } from 'react-icons/pi'
import { gsap } from 'gsap'
import { IoArrowBack, IoDownloadOutline, IoChatbubbleEllipsesOutline } from 'react-icons/io5'
import { MdPayment } from 'react-icons/md'
import { toast } from 'react-toastify'
import { generateInvoicePDF } from '../utils/generateInvoice'

/* ─────────────────────────────────────────────
   Razorpay Key — replace with your actual key
   ───────────────────────────────────────────── */
const RAZORPAY_KEY = "rzp_test_SbugdfPyR1wQf2";

export const Ride_Details = () => {
    const [step, setStep] = useState("details") // "details" | "confirm" | "payment" | "success"
    const [paymentDone, setPaymentDone] = useState(false)
    const [bookingId, setBookingId] = useState(null)
    const [availableSeat, setAvailableSeat] = useState(0)
    const [bookingLoading, setBookingLoading] = useState(false);
    const location = useLocation()
    const data = location.state
    const cardRef = useRef(null)
    const userid = JSON.parse(localStorage.getItem('session_uid'))
    const navigate = useNavigate()

    useEffect(() => {
        setAvailableSeat(data.availableSeat)
    }, [data])

    // GSAP mount animation
    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(cardRef.current,
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.7, ease: 'power2.out', delay: 0.1 }
            )
        })
        return () => ctx.revert()
    }, [])

    const handleBookAndPay = async () => {
        const userId = JSON.parse(localStorage.getItem('session_uid'));
        if (!userId) { navigate('/login'); return; }
        setBookingLoading(true);
        let createdBookingId = null;
        try {
            // Step 1: Check for duplicate booking (simulated via booking api)
            const bookRes = await axios.post('http://localhost:4040/booking/booking', { uid: userId, rideid: data._id });
            if (bookRes.data.success !== 1) {
                toast.error(bookRes.data.message || "Booking failed.");
                setBookingLoading(false);
                return;
            }
            createdBookingId = bookRes.data.bookingId;
            setBookingId(createdBookingId);

            // Step 2: Create Razorpay order
            const orderRes = await axios.post('http://localhost:4040/payment/create-order', {
                bookingId: createdBookingId,
                amount: data.price
            });
            if (orderRes.data.success !== 1) {
                toast.error(orderRes.data.message);
                await axios.post(`http://localhost:4040/payment/cancel-booking/${createdBookingId}`);
                setBookingLoading(false);
                return;
            }

            const { orderId, key, amount } = orderRes.data;

            // Step 3: Open Razorpay
            const options = {
                key, // rzp_test_ytoQRUzHn3jtXL
                amount,
                currency: 'INR',
                name: 'Cabique Cabs',
                description: `Ride: ${data.pickupLocation} to ${data.dropLocation}`,
                order_id: orderId,
                handler: async (response) => {
                    // Step 4: Verify payment
                    try {
                        const verifyRes = await axios.post('http://localhost:4040/payment/verify', {
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_signature: response.razorpay_signature,
                            bookingId: createdBookingId
                        });
                        if (verifyRes.data.success === 1) {
                            toast.success("Payment successful! Ride confirmed.");
                            setPaymentDone(true);
                            setStep("success");
                            setAvailableSeat(prev => Math.max(0, parseInt(prev) - 1));
                        } else {
                            toast.error(verifyRes.data.message);
                        }
                    } catch {
                        toast.error("Verification error. Please contact support.");
                    }
                },
                prefill: {
                    name: 'Cabique User',
                    email: 'user@Cabique.com',
                    contact: '9999999999'
                },
                theme: { color: '#5DBE3A' },
                modal: {
                    ondismiss: async () => {
                        toast.warning("Payment cancelled. Your booking has been released.");
                        try {
                            await axios.post(`http://localhost:4040/payment/cancel-booking/${createdBookingId}`);
                        } catch { /* silent */ }
                    }
                }
            };

            const rzp = new window.Razorpay(options);

            // Step 5: Handle payment errors from Razorpay
            rzp.on('payment.failed', async (response) => {
                const errCode = response.error.code;
                const errDesc = response.error.description;
                const errReason = response.error.reason;

                let userMessage = "Payment failed. Please try again.";
                if (errCode === 'BAD_REQUEST_ERROR') userMessage = "Payment declined. Check your card details.";
                if (errReason === 'payment_failed') userMessage = "Bank declined the payment. Try a different method.";
                if (errReason === 'payment_cancelled') userMessage = "Payment was cancelled.";

                toast.error(userMessage);
                try {
                    await axios.post(`http://localhost:4040/payment/cancel-booking/${createdBookingId}`);
                } catch { /* silent */ }
            });

            rzp.open();
        } catch (err) {
            toast.error("Something went wrong. Please try again.");
            if (createdBookingId) {
                try { await axios.post(`http://localhost:4040/payment/cancel-booking/${createdBookingId}`); } catch { /* silent */ }
            }
        } finally {
            setBookingLoading(false);
        }
    };

    // ── Invoice PDF download ──
    const downloadInvoice = () => {
        // Build a booking object that matches generateInvoicePDF expected shape
        generateInvoicePDF({
            _id: bookingId,
            paymentStatus: paymentDone ? 'Paid' : 'Pending',
            rideid: {
                ...data,
                rideStatus: 'Active',
                vendorId: data.vendorId,
                carId: data.carId
            }
        });
        toast.success("Invoice PDF downloaded!");
    }

    return (
        <>
            <div ref={cardRef} className='max-w-4xl mx-auto px-4 py-8 space-y-6'>

                {/* Back button */}
                <button onClick={() => navigate(-1)} className='flex items-center gap-2 text-sm text-[#8A8A8A] hover:text-[#5DBE3A] transition-colors font-medium'>
                    <IoArrowBack /> Back to Results
                </button>

                {/* ── Step Indicator ── */}
                <StepBar step={step} />

                {/* ── Vehicle Image ── */}
                <div className='bg-white rounded-2xl shadow-sm border border-[#E8E8E8] overflow-hidden p-5'>
                    <img className='rounded-xl mx-auto w-full max-w-md h-56 object-contain' src={data.carId.vehicleImg} alt="vehicle" />
                </div>

                {/* ── Title Row ── */}
                <div className='flex items-center justify-between'>
                    <div>
                        <div className='text-2xl font-semibold text-[#1A1A1A]'>{data.carId.vehicleModel}</div>
                        <div className='text-sm text-[#8A8A8A]'>{data.carId.vehicleBrand} · {data.carId.vehicleNumber}</div>
                    </div>
                    <div className='text-right'>
                        <div className='text-3xl font-bold text-[#5DBE3A]'>₹{data.price}</div>
                        <div className='text-xs text-[#8A8A8A]'>per person</div>
                    </div>
                </div>

                {/* ── Info Grid ── */}
                <div className='grid grid-cols-2 sm:grid-cols-4 gap-3'>
                    {[
                        { label: 'Driver', value: `${data.vendorId.firstName} ${data.vendorId.lastName}` },
                        { label: 'Seats Left', value: availableSeat },
                        { label: 'Departure', value: data.time },
                        { label: 'Date', value: data.date },
                    ].map((item, i) => (
                        <div key={i} className='bg-white rounded-xl border border-[#E8E8E8] shadow-sm p-4 text-center'>
                            <div className='text-xs font-medium uppercase tracking-widest text-[#8A8A8A] mb-1'>{item.label}</div>
                            <div className='font-semibold text-[#1A1A1A] text-sm'>{item.value}</div>
                        </div>
                    ))}
                </div>

                {/* ── Route ── */}
                <div className='bg-white rounded-2xl border border-[#E8E8E8] shadow-sm p-5 flex items-center justify-between'>
                    <div>
                        <div className='text-xs font-medium uppercase tracking-widest text-[#8A8A8A] mb-1'>From</div>
                        <div className='font-semibold text-[#1A1A1A] capitalize'>{data.pickupLocation}</div>
                    </div>
                    <PiArrowsLeftRightBold className='text-2xl text-[#5DBE3A]' />
                    <div className='text-right'>
                        <div className='text-xs font-medium uppercase tracking-widest text-[#8A8A8A] mb-1'>To</div>
                        <div className='font-semibold text-[#1A1A1A] capitalize'>{data.dropLocation}</div>
                    </div>
                </div>

                {/* ── ACTION AREA by step ── */}
                {step === "details" && (
                    <button onClick={() => setStep("confirm")} className='w-full bg-[#5DBE3A] text-white font-semibold rounded-xl py-3.5 hover:bg-[#4CAF30] hover:scale-[1.01] active:scale-[0.99] transition-all duration-200 text-base'>
                        Book This Ride →
                    </button>
                )}

                {step === "confirm" && (
                    <div className='bg-white rounded-2xl border border-[#E8E8E8] shadow-sm p-6 space-y-4'>
                        <h2 className='text-lg font-semibold text-[#1A1A1A]'>Confirm Your Booking</h2>
                        <div className='flex items-center gap-4 bg-[#F8FCF6] rounded-xl p-4'>
                            <img className='w-14 h-14 rounded-full object-cover border-2 border-[#5DBE3A]/30' src={data.vendorId.profile == null ? require("../asset/user.jpg") : data.vendorId.profile} alt="driver" />
                            <div>
                                <div className='font-semibold text-[#1A1A1A]'>{data.vendorId.firstName} {data.vendorId.lastName}</div>
                                <div className='text-sm text-[#8A8A8A]'>{data.carId.vehicleModel} · {data.carId.vehicleNumber}</div>
                            </div>
                            <div className='ml-auto text-right'>
                                <div className='text-2xl font-bold text-[#5DBE3A]'>₹{data.price}</div>
                                <div className='text-xs text-[#8A8A8A]'>Total Fare</div>
                            </div>
                        </div>
                        <div className='text-sm text-[#8A8A8A]'>
                            By confirming, your seat will be reserved and you'll proceed to payment.
                        </div>
                        <div className='flex gap-3'>
                            <button onClick={() => setStep("details")} className='flex-1 border border-[#E8E8E8] text-[#4A4A4A] font-semibold rounded-xl py-3 hover:bg-[#F8F8F6] transition-all duration-200'>
                                Cancel
                            </button>
                            <button onClick={handleBookAndPay} disabled={bookingLoading || availableSeat === 0} className='flex-1 bg-[#5DBE3A] text-white font-semibold rounded-xl py-3 hover:bg-[#4CAF30] disabled:opacity-50 transition-all duration-200'>
                                {bookingLoading ? 'Processing...' : 'Confirm & Pay →'}
                            </button>
                        </div>
                    </div>
                )}



                {step === "success" && (
                    <div className='bg-white rounded-2xl border border-[#5DBE3A]/30 shadow-sm p-8 space-y-4 text-center'>
                        <AiOutlineCheckCircle className='text-6xl text-[#5DBE3A] mx-auto' />
                        <h2 className='text-2xl font-bold text-[#1A1A1A]'>Booking Confirmed!</h2>
                        <p className='text-[#8A8A8A]'>Your ride is booked and payment is complete. Enjoy your journey!</p>
                        <div className='bg-[#F8FCF6] rounded-xl p-4 text-left space-y-1 text-sm'>
                            <div className='flex justify-between'><span className='text-[#8A8A8A]'>Booking ID</span><span className='font-semibold text-[#1A1A1A]'>{bookingId}</span></div>
                            <div className='flex justify-between'><span className='text-[#8A8A8A]'>Route</span><span className='font-semibold text-[#1A1A1A] capitalize'>{data.pickupLocation} → {data.dropLocation}</span></div>
                            <div className='flex justify-between'><span className='text-[#8A8A8A]'>Driver</span><span className='font-semibold text-[#1A1A1A]'>{data.vendorId.firstName} {data.vendorId.lastName}</span></div>
                            <div className='flex justify-between'><span className='text-[#8A8A8A]'>Amount Paid</span><span className='font-bold text-[#5DBE3A]'>₹{data.price}</span></div>
                        </div>
                        <div className='grid grid-cols-2 gap-3 pt-2'>
                            <button onClick={downloadInvoice} className='flex items-center justify-center gap-2 border border-[#5DBE3A] text-[#5DBE3A] font-semibold rounded-xl py-3 hover:bg-[#F0F9EB] transition-all duration-200 text-sm'>
                                <IoDownloadOutline className='text-lg' /> Download Invoice
                            </button>
                            <button onClick={() => navigate("/user_chat/u_chat", { state: data.vendorId._id })} className='flex items-center justify-center gap-2 bg-[#5DBE3A] text-white font-semibold rounded-xl py-3 hover:bg-[#4CAF30] transition-all duration-200 text-sm'>
                                <IoChatbubbleEllipsesOutline className='text-lg' /> Chat with Driver
                            </button>
                        </div>
                        <button onClick={() => navigate("/ride_inquiry")} className='w-full text-sm text-[#8A8A8A] hover:text-[#5DBE3A] transition-colors pt-1'>
                            View all my bookings →
                        </button>
                    </div>
                )}
            </div>
        </>
    )
}

// ── Step progress bar component ──
const STEPS = ["details", "confirm", "payment", "success"]
const STEP_LABELS = ["Ride Details", "Confirm", "Payment", "Confirmed!"]

const StepBar = ({ step }) => {
    const idx = STEPS.indexOf(step)
    return (
        <div className='flex items-center justify-center gap-0 mb-2'>
            {STEPS.map((s, i) => (
                <React.Fragment key={s}>
                    <div className='flex flex-col items-center'>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all duration-300 ${i <= idx ? 'bg-[#5DBE3A] border-[#5DBE3A] text-white' : 'border-[#E8E8E8] text-[#8A8A8A] bg-white'}`}>
                            {i < idx ? '✓' : i + 1}
                        </div>
                        <div className={`text-[10px] mt-1 font-medium whitespace-nowrap ${i <= idx ? 'text-[#5DBE3A]' : 'text-[#8A8A8A]'}`}>{STEP_LABELS[i]}</div>
                    </div>
                    {i < STEPS.length - 1 && (
                        <div className={`h-0.5 w-12 sm:w-20 mb-4 mx-1 transition-all duration-500 ${i < idx ? 'bg-[#5DBE3A]' : 'bg-[#E8E8E8]'}`} />
                    )}
                </React.Fragment>
            ))}
        </div>
    )
}
