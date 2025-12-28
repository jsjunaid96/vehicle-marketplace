const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const sendEmail = require('../utils/mailer');
const auth = require('../middleware/auth');

// In-memory OTP storage (in production, use Redis or database)
const otpStore = new Map(); // email -> { otp, expiresAt, userData }

// Generate 6-digit OTP
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// Clean expired OTPs
setInterval(() => {
  const now = Date.now();
  for (const [email, data] of otpStore.entries()) {
    if (data.expiresAt < now) {
      otpStore.delete(email);
    }
  }
}, 60000); // Clean every minute

// Send OTP to email for registration
router.post('/send-otp', async (req, res) => {
  try {
    const { name, email, password, phone, birthDate, securityQuestion, securityAnswer } = req.body;
    
    // Validate required fields
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists with this email' });
    }

    // Generate OTP
    const otp = generateOTP();
    const expiresAt = Date.now() + 10 * 60 * 1000; // 10 minutes

    // Store OTP with user data
    otpStore.set(email, {
      otp,
      expiresAt,
      userData: {
        name,
        email,
        password,
        phone,
        birthDate,
        securityQuestion,
        securityAnswer
      }
    });

    // Send OTP email
    const emailSubject = 'PakClassified - Email Verification OTP';
    const emailText = `Hello ${name},\n\nYour OTP for email verification is: ${otp}\n\nThis OTP will expire in 10 minutes.\n\nIf you didn't request this, please ignore this email.\n\nBest regards,\nPakClassified Team`;

    await sendEmail(email, emailSubject, emailText);

    res.json({ 
      message: 'OTP sent to your email. Please check your inbox.',
      email: email // Return email for frontend reference
    });
  } catch (error) {
    console.error('Error sending OTP:', error);
    res.status(500).json({ error: 'Failed to send OTP. Please try again.' });
  }
});

// Resend OTP
router.post('/resend-otp', async (req, res) => {
  try {
    const { email } = req.body;
    
    if (!email) {
      return res.status(400).json({ message: 'Email is required' });
    }

    // Check if OTP data exists
    const otpData = otpStore.get(email);
    if (!otpData) {
      return res.status(400).json({ message: 'No pending registration found. Please start the signup process again.' });
    }

    // Generate new OTP
    const otp = generateOTP();
    const expiresAt = Date.now() + 10 * 60 * 1000; // 10 minutes

    // Update OTP
    otpStore.set(email, {
      ...otpData,
      otp,
      expiresAt
    });

    // Send OTP email
    const emailSubject = 'PakClassified - Email Verification OTP (Resent)';
    const emailText = `Hello ${otpData.userData.name},\n\nYour new OTP for email verification is: ${otp}\n\nThis OTP will expire in 10 minutes.\n\nIf you didn't request this, please ignore this email.\n\nBest regards,\nPakClassified Team`;

    await sendEmail(email, emailSubject, emailText);

    res.json({ 
      message: 'OTP resent to your email. Please check your inbox.',
      email: email
    });
  } catch (error) {
    console.error('Error resending OTP:', error);
    res.status(500).json({ error: 'Failed to resend OTP. Please try again.' });
  }
});

// Verify OTP and register user
router.post('/verify-otp', async (req, res) => {
  try {
    const { email, otp } = req.body;
    
    if (!email || !otp) {
      return res.status(400).json({ message: 'Email and OTP are required' });
    }

    // Get stored OTP data
    const otpData = otpStore.get(email);
    if (!otpData) {
      return res.status(400).json({ message: 'OTP expired or not found. Please request a new OTP.' });
    }

    // Check if OTP expired
    if (Date.now() > otpData.expiresAt) {
      otpStore.delete(email);
      return res.status(400).json({ message: 'OTP has expired. Please request a new OTP.' });
    }

    // Verify OTP
    if (otpData.otp !== otp) {
      return res.status(400).json({ message: 'Invalid OTP. Please try again.' });
    }

    // OTP verified - create user
    const { userData } = otpData;
    
    // Double check user doesn't exist (race condition protection)
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      otpStore.delete(email);
      return res.status(400).json({ message: 'User already exists' });
    }

    // Create new user
    const user = new User({
      name: userData.name,
      email: userData.email,
      password: userData.password,
      phone: userData.phone,
      birthDate: userData.birthDate,
      securityQuestion: userData.securityQuestion,
      securityAnswer: userData.securityAnswer,
      isVerified: true
    });

    await user.save();
    
    // Remove OTP from store
    otpStore.delete(email);
    
    res.status(201).json({ 
      message: 'Email verified and account created successfully!',
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Error verifying OTP:', error);
    res.status(400).json({ error: error.message });
  }
});

// User registration (deprecated - now requires OTP verification)
router.post('/register', async (req, res) => {
  res.status(400).json({ 
    message: 'Registration now requires OTP verification. Please use /send-otp and /verify-otp endpoints.' 
  });
});

// User login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'User not found' });
    }

    // Check if email is verified
    if (!user.isVerified) {
      return res.status(400).json({ 
        message: 'Email not verified. Please verify your email before logging in.' 
      });
    }

    // Check password
    const isMatch = await user.correctPassword(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Create token
    const token = jwt.sign(
      { userId: user._id }, 
      process.env.JWT_SECRET, 
      { expiresIn: '24h' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get user profile
router.get('/profile/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update user profile (protected route)
router.put('/profile', auth, async (req, res) => {
  try {
    const { name, phone, birthDate } = req.body;
    
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Update fields if provided
    if (name) user.name = name;
    if (phone !== undefined) user.phone = phone;
    if (birthDate) user.birthDate = birthDate;

    await user.save();

    // Return updated user without password
    const updatedUser = await User.findById(req.userId).select('-password');
    res.json({
      message: 'Profile updated successfully',
      user: updatedUser
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;