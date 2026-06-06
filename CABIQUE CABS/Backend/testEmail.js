const nodemailer = require('nodemailer'); 
const transporter = nodemailer.createTransport({ 
    service: 'gmail', 
    auth: { 
        user: 'Cabique.infothec@gmail.com', 
        pass: 'tmqrysvbhuajyswc' 
    } 
});
transporter.sendMail({ 
    from: '"Cabique Cabs" <noreply@Cabiquecabs.com>', 
    to: 'Cabique.infothec@gmail.com', 
    subject: 'Test', 
    text: 'Test OTP' 
}).then(info => console.log('SENT', info)).catch(e => console.error('FAILED', e));
