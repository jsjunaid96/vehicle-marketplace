require('dotenv').config();
const sendEmail = require('./utils/mailer');

sendEmail('hashimdottcom@gmail.com', 'Test Email', 'This is a test email from PakClassified backend')
  .then(info => {
    console.log('✅ Test email sent successfully:', info.response);
  })
  .catch(error => {
    console.error('❌ Failed to send test email:', error);
  });
