require('dotenv').config(); // Load .env

// Correct path to mailer.js (same directory)
const sendEmail = require('./mailer');

sendEmail('hashimdottcom@gmail.com', 'Test Email from PakClassified', 'This is a test email to check if mailing is working.')
  .then(info => {
    console.log('✅ Test email sent successfully:', info.response);
  })
  .catch(error => {
    console.error('❌ Failed to send test email:', error);
  });
