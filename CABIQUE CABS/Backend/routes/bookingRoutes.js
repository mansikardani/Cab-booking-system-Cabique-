const bookController = require("../controller/bookingController");
const express = require("express");
const router = express.Router();

router.post("/booking", bookController.booking);
router.get("/get_booking/:id", bookController.userbooking);
router.get("/get_venderbooking/:id", bookController.venderInquiry);
router.post("/cancel/:bookingId", bookController.cancelBooking);
router.post("/clear_history/:id", bookController.clearUserHistory);

// New routes
router.get("/check-paid/:userId/:rideId", bookController.checkPaidBooking);
router.get("/check-paid-vendor/:userId/:vendorId", bookController.checkPaidByVendor);
router.delete("/delete/:bookingId", bookController.deleteBooking);

exports.router = router;
