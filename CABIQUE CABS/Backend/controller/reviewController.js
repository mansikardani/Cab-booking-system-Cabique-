const Review = require('../model/reviewModel').review;
const Booking = require('../model/booking').booking;
const rideModel = require('../model/ride').ride;

// POST /review/add
exports.addReview = async (req, res) => {
  try {
    const { bookingId, userId, vendorId, rating, comment } = req.body;
    if (!bookingId || !userId || !vendorId || !rating) {
      return res.json({ success: 0, message: "Missing required fields." });
    }
    const booking = await Booking.findOne({ _id: bookingId, paymentStatus: 'Paid' });
    if (!booking) return res.json({ success: 0, message: "Only paid rides can be reviewed." });
    
    const ride = await rideModel.findById(booking.rideid);
    if (!ride || ride.rideStatus !== 'Completed') {
      return res.json({ success: 0, message: "Only completed rides can be reviewed." });
    }
    const existing = await Review.findOne({ bookingId });
    if (existing) return res.json({ success: 0, message: "You have already reviewed this ride." });
    
    const review = new Review({ bookingId, userId, vendorId, rating: Number(rating), comment: comment || '' });
    await review.save();
    return res.json({ success: 1, message: "Thank you for your review!" });
  } catch (err) {
    console.error('Review error:', err);
    return res.json({ success: 0, message: "Failed to submit review.", error: err.message });
  }
};

// GET /review/booking/:bookingId
exports.getReviewByBooking = async (req, res) => {
  try {
    const { bookingId } = req.params;
    const review = await Review.findOne({ bookingId });
    return res.json({ success: 1, review: review || null });
  } catch {
    return res.json({ success: 0, review: null });
  }
};

// GET /review/vendor/:vendorId — avg rating for vendor profile
exports.getVendorReviews = async (req, res) => {
  try {
    const { vendorId } = req.params;
    const reviews = await Review.find({ vendorId }).populate('userId', 'firstName lastName profile');
    const avg = reviews.length > 0
      ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
      : null;
    return res.json({ success: 1, reviews, average: avg });
  } catch {
    return res.json({ success: 0, reviews: [], average: null });
  }
};
