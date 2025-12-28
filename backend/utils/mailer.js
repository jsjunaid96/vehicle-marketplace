const nodemailer = require('nodemailer');
require('dotenv').config();

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// Support both old format (to, subject, text) and new format (object with to, subject, text/html)
const sendEmail = (toOrOptions, subject, text) => {
    let mailOptions;
    
    // If first argument is an object, use new format
    if (typeof toOrOptions === 'object' && toOrOptions !== null) {
        mailOptions = {
            from: process.env.EMAIL_USER,
            to: toOrOptions.to || process.env.CONTACT_RECEIVER || process.env.EMAIL_USER,
            subject: toOrOptions.subject,
            text: toOrOptions.text,
            html: toOrOptions.html
        };
    } else {
        // Old format: (to, subject, text)
        mailOptions = {
            from: process.env.EMAIL_USER,
            to: toOrOptions,
            subject: subject,
            text: text
        };
    }

    return transporter.sendMail(mailOptions);
};

module.exports = sendEmail;
