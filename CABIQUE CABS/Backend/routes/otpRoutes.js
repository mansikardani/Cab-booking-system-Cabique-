const express = require('express');
const router = express.Router();
const otpController = require('../controller/otpController');

router.post('/send', otpController.sendOtp);
router.post('/verify', otpController.verifyOtp);

exports.router = router;