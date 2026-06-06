const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
  bookingId: { type: mongoose.Schema.Types.ObjectId, ref: 'booking', required: true, unique: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'user', required: true },
  vendorId: { type: mongoose.Schema.Types.ObjectId, ref: 'vender', required: true },
  rating: { type: Number, min: 1, max: 5, required: true },
  comment: { type: String, maxlength: 300, default: '' },
  createdAt: { type: Date, default: Date.now }
});

exports.review = mongoose.model("review", reviewSchema);
