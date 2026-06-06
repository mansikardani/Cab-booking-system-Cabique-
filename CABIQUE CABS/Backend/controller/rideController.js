const rideModel = require("../model/ride");
const ride = rideModel.ride;
const bookingModel = require("../model/booking");
const book = bookingModel.booking;
const mongoose = require("mongoose");

//Add Ride
exports.addRide = async (req, res) => {
  try {
    const data = new ride({
      pickupLocation: req.body.pickupLocation,
      dropLocation: req.body.dropLocation,
      vendorId: req.body.vendorId,
      date: req.body.date,
      time: req.body.time,
      availableSeat: req.body.availableSeat,
      price: req.body.price,
      carId: req.body.carId,
      otp: null,
      otp_expires: null,
    });
    const result = await new ride(data).save();
    if (result) {
      return res.json({
        success: 1,
        message: "Data Inserted.",
      });
    } else {
      return res.json({
        success: 0,
        message: "Data not inserted.",
      });
    }
  } catch (error) {
    return res.json({
      success: 0,
      message: "Error in code.",
    });
  }
};

//Get All Ride
exports.getAllRide = async (req, res) => {
  try {
    const result = await ride.find().populate(["vendorId", "carId"]).exec();
    if (result.length > 0) {
      return res.json({
        success: 1,
        message: "All Rides",
        result,
      });
    } else {
      return res.json({
        success: 0,
        message: "No rides found",
      });
    }
  } catch (error) {
    return res.json({
      success: 0,
      message: "Error in code",
      error: error.message,
    });
  }
};

//Get One Ride
exports.getOneRide = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await ride
      .findOne({ _id: id })
      .populate(["vendorId", "carId"])
      .exec();
    if (result) {
      return res.json({
        success: 1,
        message: "All Rides",
        result,
      });
    } else {
      return res.json({
        success: 0,
        message: "No rides found",
      });
    }
  } catch (error) {
    return res.json({
      success: 0,
      message: "Error in code",
      error: error.message,
    });
  }
};

//Search Ride
exports.searchRide = async (req, res) => {
  try {
    const { pickupLocation, dropLocation, date } = req.body;

    if (pickupLocation && dropLocation) {
      const result = await ride
        .find({
          pickupLocation: { $regex: new RegExp('^\\s*' + pickupLocation.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*$', 'i') },
          dropLocation: { $regex: new RegExp('^\\s*' + dropLocation.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*$', 'i') },
          date: date
        })
        .populate(["vendorId", "carId"])
        .exec();
      if (result.length > 0) {
        const currentTime = new Date().toTimeString().slice(0, 5);
        const rd = new Date(date).toDateString();
        const Today = new Date().toDateString();
        if (rd == Today) {
          const validRides = result.filter(r => r.time >= currentTime);
          if (validRides.length > 0) {
            return res.json({
              success: 1,
              message: "Available Ride",
              result: validRides,
            });
          } else {
            return res.json({
              success: 1,
              message: "No rides available for this time.",
              result: [],
            });
          }
        } else {
          return res.json({
            success: 1,
            message: "Available Ride",
            result,
          });
        }
      } else {
        return res.json({
          success: 1,
          message: "No rides found for this route.",
          result: [],
        });
      }
    } else {
      return res.json({
        success: 0,
        message: "Please provide the PickupLocation,DropOffLocation and Date. ",
      });
    }
  } catch (error) {
    return res.json({
      success: 0,
      message: "Error in code.",
    });
  }
};

//Delete Ride
exports.deleteRide = async (req, res) => {
  const { id } = req.body;
  try {
    const data = await ride.findOne({ _id: id });
    if (!data) {
      return res.json({ success: 0, message: "Ride not found." });
    }

    const rs = await book.deleteMany({ rideid: id });
    if (rs) {
      const result = await ride.deleteOne({ _id: id });
      if (result) {
        return res.json({
          success: 1,
          message: "Ride Deleted Successfully",
        });
      }
    } else {
      return res.json({
        success: 0,
        message: "Failed to delete associated bookings.",
      });
    }
  } catch (error) {
    return res.json({
      success: 0,
      message: error.message,
    });
  }
};

// demo
exports.demo = async (req, res) => {
  const { ab } = req.body;
  try {
    res.send(req.body);
  } catch (err) {
    console.log(err);
  }
};

// Booked Ride by Vender
exports.venderInquiry = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await ride.find({ vendorId: id }).populate("carId").exec();
    if (result) {
      return res.json({
        success: 1,
        message: "Details of Rides",
        result,
      });
    } else {
      res.send("error");
    }
  } catch (error) {
    return res.json({
      success: 0,
      message: "Error in code",
    });
  }
};

// Update Ride Status (with transition validation)
exports.updateRideStatus = async (req, res) => {
  const { id } = req.params;
  const { rideStatus, vendorId, reason } = req.body;

  const validTransitions = {
    'Active':          ['DriverOnTheWay', 'Cancelled'],
    'DriverOnTheWay':  ['DriverArrived',  'Cancelled'],
    'DriverArrived':   ['RideInProgress'],
    'RideInProgress':  ['Completed'],
    'Completed':       [],
    'Cancelled':       []
  };

  try {
    const query = vendorId ? { _id: id, vendorId } : { _id: id };
    const existing = await ride.findOne(query);
    if (!existing) return res.json({ success: 0, message: "Ride not found." });

    const allowed = validTransitions[existing.rideStatus] || [];
    if (!allowed.includes(rideStatus)) {
      return res.json({
        success: 0,
        message: `Cannot move from ${existing.rideStatus} to ${rideStatus}.`
      });
    }

    const update = { rideStatus };
    if (rideStatus === 'Completed') update.completedAt = new Date();
    if (rideStatus === 'Cancelled') {
      update.cancelledAt = new Date();
      update.cancellationReason = reason || 'Cancelled by driver';
      // Release all Pending bookings for this ride
      await book.updateMany(
        { rideid: id, paymentStatus: { $nin: ['Paid'] } },
        { paymentStatus: 'Cancelled' }
      );
    }

    const updated = await ride.findByIdAndUpdate(id, { $set: update }, { new: true });
    return res.json({ success: 1, rideStatus: updated.rideStatus, message: "Ride status updated." });
  } catch (err) {
    return res.json({ success: 0, message: "Error updating status.", error: err.message });
  }
};

