const mongoose = require("mongoose");

const rideSchema = new mongoose.Schema({
  pickupLocation: {
    type: String,
  },
  dropLocation: {
    type: String,
  },
  vendorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "vender",
  },
  date: {
    type: String,
  },
  time: {
    type: String,
  },
  availableSeat: {
    type: String,
  },
  price: {
    type: String,
  },
  carId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "vehicle",
  },
  otp: {
    type: String,
  },
  otp_expires: {
    type: String
  },
  rideStatus: {
    type: String,
    enum: [
      'Active',
      'DriverOnTheWay',
      'DriverArrived',
      'RideInProgress',
      'Completed',
      'Cancelled'
    ],
    default: 'Active'
  },
  completedAt: { type: Date, default: null },
  cancelledAt: { type: Date, default: null },
  cancellationReason: { type: String, default: null }
});

exports.ride = mongoose.model("ride", rideSchema);
