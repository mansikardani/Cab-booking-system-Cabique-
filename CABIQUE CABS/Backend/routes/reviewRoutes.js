const express = require('express');
const router = express.Router();
const reviewController = require('../controller/reviewController');

router.post('/add', reviewController.addReview);
router.get('/booking/:bookingId', reviewController.getReviewByBooking);
router.get('/vendor/:vendorId', reviewController.getVendorReviews);

exports.router = router;
