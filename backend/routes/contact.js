const express = require("express");
const router = express.Router();
const sendEmail = require("../utils/mailer");

// POST /api/contact
router.post("/", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // Email content
    const htmlContent = `
      <h3>New Contact Message</h3>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Subject:</strong> ${subject}</p>
      <p><strong>Message:</strong><br>${message}</p>
    `;

    // Send email to the contact receiver (or fallback to EMAIL_USER)
    const receiverEmail = process.env.CONTACT_RECEIVER || process.env.EMAIL_USER;
    
    await sendEmail({
      to: receiverEmail,
      subject: `Contact Form: ${subject}`,
      html: htmlContent
    });

    res.json({ message: "Message sent successfully!" });
  } catch (error) {
    console.error("Contact form error:", error);
    res.status(500).json({ error: "Failed to send message" });
  }
});

// POST /api/contact/newsletter
router.post("/newsletter", async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ error: "Email is required" });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: "Invalid email format" });
    }

    // Send confirmation email to the subscriber
    const emailSubject = 'Welcome to PakClassified Newsletter!';
    const emailText = `Hello!

Thank you for subscribing to PakClassified newsletter!

You will now receive:
- Latest car listings and updates
- Exclusive deals and offers
- Tips for buying and selling cars
- Market trends and insights

We're excited to have you as part of our community!

Best regards,
PakClassified Team

---
If you did not subscribe to this newsletter, please ignore this email.`;

    await sendEmail(email, emailSubject, emailText);

    // Also notify admin about new subscription
    const adminEmail = process.env.CONTACT_RECEIVER || process.env.EMAIL_USER;
    const adminSubject = 'New Newsletter Subscription';
    const adminText = `A new user has subscribed to the newsletter:

Email: ${email}
Date: ${new Date().toLocaleString()}`;

    try {
      await sendEmail(adminEmail, adminSubject, adminText);
    } catch (adminError) {
      console.error('Failed to send admin notification:', adminError);
      // Don't fail the request if admin notification fails
    }

    res.json({ message: "Successfully subscribed to newsletter! Please check your email for confirmation." });
  } catch (error) {
    console.error("Newsletter subscription error:", error);
    res.status(500).json({ error: "Failed to subscribe to newsletter. Please try again." });
  }
});

module.exports = router;
