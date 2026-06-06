const express = require('express');
const router = express.Router();
const paymentController = require('../controller/paymentController');

router.post('/create-order', paymentController.createOrder);
router.post('/verify', paymentController.verifyPayment);
router.post('/cancel-booking/:bookingId', paymentController.cancelBooking);

exports.router = router;
