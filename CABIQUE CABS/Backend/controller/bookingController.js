const bookingModel = require("../model/booking");
const rideModel = require("../model/ride");
const book = bookingModel.booking;
const Ride = rideModel.ride;
const mongoose = require("mongoose");

// Booked Ride
exports.booking = async (req, res) => {
  try {
    const data = new book({
      uid: req.body.uid,
      rideid: req.body.rideid,
    });
    const existingbooking = await book.findOne({ uid: req.body.uid, rideid: req.body.rideid, isDeleted: false });
    if (existingbooking) {
      if (existingbooking.paymentStatus === 'Paid') {
        return res.send({
          success: 0,
          message: "You have already booked and paid for this ride.",
        });
      } else if (existingbooking.paymentStatus === 'Cancelled') {
        await book.findByIdAndDelete(existingbooking._id);
      } else {
        const rideDoc = await Ride.findById(req.body.rideid);
        return res.send({
          success: 1,
          message: "Ride Booked successfully.",
          bookingId: existingbooking._id,
          rideId: rideDoc ? rideDoc._id : null,
          price: rideDoc ? rideDoc.price : null,
          bookings: existingbooking,
        });
      }
    }
    const bookings = await new book(data).save();
    
    const rideDoc = await Ride.findById(req.body.rideid);
    if (rideDoc && parseInt(rideDoc.availableSeat) > 0) {
      rideDoc.availableSeat = (parseInt(rideDoc.availableSeat) - 1).toString();
      await rideDoc.save();
    }

    return res.send({
      success: 1,
      message: "Ride Booked successfully.",
      bookingId: bookings._id,
      rideId: rideDoc ? rideDoc._id : null,
      price: rideDoc ? rideDoc.price : null,
      bookings,
    });
  } catch (error) {
    return res.json({
      success: 0,
      message: "Error in booking.",
    });
  }
};

// Cancel Booking
exports.cancelBooking = async (req, res) => {
  const { bookingId } = req.params;
  try {
    const bookingDoc = await book.findById(bookingId);
    if (!bookingDoc) return res.json({ success: 0, message: "Booking not found" });

    const rideDoc = await Ride.findById(bookingDoc.rideid);
    if (rideDoc) {
      rideDoc.availableSeat = (parseInt(rideDoc.availableSeat) + 1).toString();
      await rideDoc.save();
    }

    await book.findByIdAndDelete(bookingId);
    return res.json({ success: 1, message: "Booking cancelled successfully." });
  } catch (err) {
    return res.json({ success: 0, message: "Error cancelling booking" });
  }
};

// user Boookings
exports.userbooking = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await book.find({ uid: id }).populate("rideid").exec();
    if (result) {
      const populatedData = await book.populate(result, [
        "rideid.vendorId",
        "rideid.carId",
      ]);
      return res.json({
        success: 1,
        populatedData,
      });
    }
  } catch (error) {
    return res.json({
      success: 0,
      message: "Error in code.",
    });
  }
};

// Vender Inquiry
exports.venderInquiry = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await book
      .find({ rideid: id })
      .populate(["uid", "rideid"])
      .exec();
    console.log(result);
    if (result) {
      return res.json({
        success: 1,
        result,
      });
    }
  } catch (error) {
    return res.json({
      success: 0,
      message: "Error in code.",
    });
  }
};

// Check if user has a paid booking for a specific ride
exports.checkPaidBooking = async (req, res) => {
  const { userId, rideId } = req.params;
  try {
    const booking = await book.findOne({ uid: userId, rideid: rideId, paymentStatus: 'Paid', isDeleted: false });
    return res.json({ paid: !!booking, bookingId: booking?._id || null });
  } catch {
    return res.json({ paid: false });
  }
};

// Check if user has paid booking for vendor (for chat gate)
exports.checkPaidByVendor = async (req, res) => {
  const { userId, vendorId } = req.params;
  try {
    const rideModel = require('../model/ride').ride;
    const vendorRides = await rideModel.find({ vendorId }).select('_id');
    const rideIds = vendorRides.map(r => r._id);
    const booking = await book.findOne({ uid: userId, rideid: { $in: rideIds }, paymentStatus: 'Paid', isDeleted: false });
    return res.json({ paid: !!booking });
  } catch {
    return res.json({ paid: false });
  }
};

// DELETE single booking from user history (soft delete)
exports.deleteBooking = async (req, res) => {
  try {
    const { bookingId } = req.params;
    const { userId } = req.body;
    const booking = await book.findOne({ _id: bookingId, uid: userId, isDeleted: false });
    if (!booking) return res.json({ success: 0, message: "Booking not found." });
    const rideModel = require('../model/ride').ride;
    const ride = await rideModel.findById(booking.rideid);
    if (ride && !['Completed', 'Cancelled'].includes(ride.rideStatus)) {
      return res.json({ success: 0, message: "Cannot delete an active or upcoming ride." });
    }
    await book.findByIdAndUpdate(bookingId, { isDeleted: true, deletedAt: new Date() });
    return res.json({ success: 1, message: "Ride removed from history." });
  } catch {
    return res.json({ success: 0, message: "Failed to delete booking." });
  }
};

// Clear User History
exports.clearUserHistory = async (req, res) => {
  const { id } = req.params;
  try {
    await book.updateMany({ uid: id }, { $set: { isDeleted: true } });
    return res.json({ success: 1, message: "History cleared successfully." });
  } catch (error) {
    return res.json({ success: 0, message: "Error clearing history." });
  }
};
