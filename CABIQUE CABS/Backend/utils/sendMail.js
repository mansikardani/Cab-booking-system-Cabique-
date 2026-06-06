const nodemailer = require('nodemailer');

exports.sendEmail = async (firstName, lastName, email, pass) => {
    const transporter = await nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: 'Cabique.infothec@gmail.com',
            pass: 'tmqrysvbhuajyswc'
        }
    });

    const mailOptions = {
        from: '"Cabique Cabs" <noreply@Cabiquecabs.com>',
        to: `${email}`,
        subject: 'Cabique Password',
        text: `Hello ${firstName} ${lastName} Your Reset Password is ${pass}`
    };

    try {
        const info = await transporter.sendMail(mailOptions);
        console.log('Email sent: ' + info.response);
    } catch (error) {
        console.error('SMTP ERROR:', error);
    }
}