const bcrypt = require('bcryptjs');
const nodemailer = require('nodemailer');
const OTPModel = require('../model/otpModel').otp;

// Set up real Gmail SMTP transport
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        // REPLACE THESE WITH YOUR REAL CREDENTIALS (do not share these online)
        // Note: For Gmail, do NOT use your regular login password here!
        // You MUST generate an "App Password" via Google Account -> Security -> 2-Step Verification
        user: 'Cabique.infothec@gmail.com',
        pass: 'tmqrysvbhuajyswc'
    }
});

exports.sendOtp = async (req, res) => {
    try {
        const { identifier } = req.body;
        if (!identifier) return res.json({ success: 0, message: "Identifier is required" });

        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const hashed = await bcrypt.hash(otp, 10);

        await OTPModel.findOneAndUpdate(
            { identifier },
            { otp: hashed, expiresAt: new Date(Date.now() + 10 * 60 * 1000), verified: false },
            { upsert: true, new: true }
        );

        // Try to send email
        try {
            await transporter.sendMail({
                from: '"Cabique Cabs" <noreply@Cabiquecabs.com>',
                to: identifier,
                subject: "Your Cabique Cabs verification code",
                text: `Your OTP is: ${otp}. It expires in 10 minutes. Do not share it.`
            });
            console.log(`[OTP SENT] to ${identifier}: ${otp}`);
        } catch(e) {
            console.log(`[SMTP ERROR - OTP SENT DIRECT TO LOG] to ${identifier}: ${otp}`, e);
        }

        return res.json({ success: 1, message: "OTP sent to your email." });
    } catch (err) {
        return res.json({ success: 0, message: "Failed to send OTP", error: err.message });
    }
}

exports.verifyOtp = async (req, res) => {
    try {
        const { identifier, otp } = req.body;
        const record = await OTPModel.findOne({ identifier });
        
        if (!record) return res.json({ success: 0, message: "OTP not found. Please request a new one." });
        if (new Date(record.expiresAt).getTime() < Date.now()) return res.json({ success: 0, message: "OTP has expired. Please request a new one." });
        if (record.verified) return res.json({ success: 0, message: "OTP already used." });
        
        const match = await bcrypt.compare(otp, record.otp);
        if (!match) return res.json({ success: 0, message: "Incorrect OTP. Please try again." });
        
        record.verified = true;
        await record.save();
        return res.json({ success: 1, message: "OTP verified successfully." });
    } catch (err) {
        return res.json({ success: 0, message: "Verification failed", error: err.message });
    }
}
