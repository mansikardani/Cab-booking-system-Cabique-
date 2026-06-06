const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  uid: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
  },
  rideid: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "ride",
  },
  vendorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'vender'
  },
  carId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'vehicle'
  },
  paymentStatus: {
      type: String,
      default: 'Pending',
      enum: ['Pending', 'Paid', 'Failed', 'Cancelled']
  },
  paymentId: {
      type: String, default: null
  },
  razorpayOrderId: {
      type: String, default: null
  },
  isDeleted: { type: Boolean, default: false },
  deletedAt: { type: Date, default: null }
});

exports.booking = mongoose.model("booking", bookingSchema);
