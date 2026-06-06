const Razorpay = require('razorpay');
const crypto = require('crypto');
const Booking = require('../model/booking').booking;
const Ride = require('../model/ride').ride;

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_ytoQRUzHn3jtXL',
  key_secret: process.env.RAZORPAY_KEY_SECRET || 'Sc3eDMyJEuNfGzcf5r5eWiLz'
});

// POST /payment/create-order
exports.createOrder = async (req, res) => {
  try {
    const { bookingId, amount } = req.body;
    if (!bookingId || !amount) {
      return res.json({ success: 0, message: "Missing bookingId or amount." });
    }
    const amountInPaise = Math.round(parseFloat(amount) * 100);
    const order = await razorpay.orders.create({
      amount: amountInPaise,
      currency: 'INR',
      receipt: bookingId.toString(),
      notes: { bookingId: bookingId.toString() }
    });
    await Booking.findByIdAndUpdate(bookingId, { razorpayOrderId: order.id });
    return res.json({
      success: 1,
      orderId: order.id,
      amount: amountInPaise,
      currency: 'INR',
      key: process.env.RAZORPAY_KEY_ID || 'rzp_test_ytoQRUzHn3jtXL'
    });
  } catch (err) {
    console.error('Create order error:', err);
    return res.json({ success: 0, message: "Payment initiation failed. Please try again." });
  }
};

// POST /payment/verify
exports.verifyPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, bookingId } = req.body;
    const body = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSig = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET || 'Sc3eDMyJEuNfGzcf5r5eWiLz')
      .update(body)
      .digest('hex');

    if (expectedSig !== razorpay_signature) {
      await Booking.findByIdAndUpdate(bookingId, { paymentStatus: 'Failed' });
      const booking = await Booking.findById(bookingId);
      if (booking) await Ride.findByIdAndUpdate(booking.rideid, { $inc: { availableSeat: 1 } });
      return res.json({ success: 0, message: "Payment verification failed. Your seat has been released." });
    }

    await Booking.findByIdAndUpdate(bookingId, {
      paymentStatus: 'Paid',
      paymentId: razorpay_payment_id
    });
    return res.json({ success: 1, message: "Payment successful. Your ride is confirmed!" });
  } catch (err) {
    console.error('Verify payment error:', err);
    return res.json({ success: 0, message: "Verification error. Contact support." });
  }
};

// POST /payment/cancel-booking/:bookingId
exports.cancelBooking = async (req, res) => {
  try {
    const { bookingId } = req.params;
    const booking = await Booking.findById(bookingId);
    if (!booking) return res.json({ success: 0, message: "Booking not found." });
    if (booking.paymentStatus === 'Paid') {
      return res.json({ success: 0, message: "Paid bookings cannot be auto-cancelled. Contact support." });
    }
    await Ride.findByIdAndUpdate(booking.rideid, { $inc: { availableSeat: 1 } });
    await Booking.findByIdAndUpdate(bookingId, { paymentStatus: 'Cancelled' });
    return res.json({ success: 1, message: "Booking cancelled. Seat released." });
  } catch (err) {
    return res.json({ success: 0, message: "Cancellation failed." });
  }
};
