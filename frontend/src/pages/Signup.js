import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Modal } from 'react-bootstrap';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(true);
  const [step, setStep] = useState(1); // 1: Form, 2: OTP Verification
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [password, setPassword] = useState('');
  const [securityQuestion, setSecurityQuestion] = useState('');
  const [securityAnswer, setSecurityAnswer] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);

  // Handle form submission - send OTP
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccessMsg('');
    try {
      const response = await axios.post('http://localhost:5000/api/users/send-otp', {
        name,
        email,
        password,
        phone,
        birthDate,
        securityQuestion,
        securityAnswer
      });
      setSuccessMsg('OTP sent to your email! Please check your inbox.');
      setOtpSent(true);
      setStep(2);
      setResendCooldown(60); // 60 seconds cooldown
      // Start countdown
      const countdown = setInterval(() => {
        setResendCooldown((prev) => {
          if (prev <= 1) {
            clearInterval(countdown);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } catch (err) {
      setError(
        err.response?.data?.message || err.response?.data?.error || 'Failed to send OTP'
      );
    } finally {
      setLoading(false);
    }
  };

  // Handle OTP verification
  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccessMsg('');
    try {
      const response = await axios.post('http://localhost:5000/api/users/verify-otp', {
        email,
        otp
      });
      setSuccessMsg('Email verified and account created successfully! Redirecting to login...');
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err) {
      setError(
        err.response?.data?.message || err.response?.data?.error || 'OTP verification failed'
      );
    } finally {
      setLoading(false);
    }
  };

  // Handle resend OTP
  const handleResendOTP = async () => {
    if (resendCooldown > 0) return;
    setLoading(true);
    setError('');
    setSuccessMsg('');
    try {
      const response = await axios.post('http://localhost:5000/api/users/resend-otp', {
        email
      });
      setSuccessMsg('OTP resent to your email! Please check your inbox.');
      setResendCooldown(60); // 60 seconds cooldown
      // Start countdown
      const countdown = setInterval(() => {
        setResendCooldown((prev) => {
          if (prev <= 1) {
            clearInterval(countdown);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } catch (err) {
      setError(
        err.response?.data?.message || err.response?.data?.error || 'Failed to resend OTP'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Modal show={showModal} onHide={() => {
        setShowModal(false);
        if (step === 2) {
          setStep(1);
          setOtpSent(false);
          setOtp('');
        }
      }} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>
            {step === 1 ? 'Sign Up for PakClassified' : 'Verify Your Email'}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {step === 1 ? (
            <>
              <Form onSubmit={handleSubmit}>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Name</Form.Label>
                      <Form.Control type="text" placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)} required />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Email</Form.Label>
                      <Form.Control type="email" placeholder="Enter email" value={email} onChange={(e) => setEmail(e.target.value)} required/>
                    </Form.Group>
                  </Col>
                </Row>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Phone</Form.Label>
                      <Form.Control type="tel" placeholder="Enter contact number" value={phone} onChange={(e) => setPhone(e.target.value)} required/>
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Birth Date</Form.Label>
                      <Form.Control type="date" value={birthDate} onChange={(e) => setBirthDate(e.target.value)} required/>
                    </Form.Group>
                  </Col>
                </Row>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Password</Form.Label>
                      <Form.Control type="password" placeholder="Enter password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Security Question</Form.Label>
                      <Form.Control type="text" placeholder="Enter security question" value={securityQuestion} onChange={(e) => setSecurityQuestion(e.target.value)} required />
                    </Form.Group>
                  </Col>
                </Row>
                <Form.Group className="mb-3">
                  <Form.Label>Security Answer</Form.Label>
                  <Form.Control type="text" placeholder="Enter security answer" value={securityAnswer} onChange={(e) => setSecurityAnswer(e.target.value)} required />
                </Form.Group>
                {error && (
                  <div className="text-danger mb-3">{error}</div>
                )}
                {successMsg && (
                  <div className="text-success mb-3">{successMsg}</div>
                )}
                <Button variant="success" className="w-100" type="submit" disabled={loading}>
                  {loading ? 'Sending OTP...' : 'Send OTP'}
                </Button>
              </Form>
              <div className="text-center mt-3">
                <p>Already have an account? <a href="/login">Login here</a></p>
              </div>
            </>
          ) : (
            <div>
              <div className="alert alert-info mb-4">
                <strong>OTP Sent!</strong><br />
                We've sent a 6-digit OTP to <strong>{email}</strong>. Please check your inbox and enter the OTP below.
              </div>
              <Form onSubmit={handleVerifyOTP}>
                <Form.Group className="mb-3">
                  <Form.Label>Enter OTP</Form.Label>
                  <Form.Control 
                    type="text" 
                    placeholder="Enter 6-digit OTP" 
                    value={otp} 
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))} 
                    maxLength={6}
                    required 
                    style={{ fontSize: '1.5rem', textAlign: 'center', letterSpacing: '0.5rem' }}
                  />
                  <Form.Text className="text-muted">
                    OTP expires in 10 minutes
                  </Form.Text>
                </Form.Group>
                {error && (
                  <div className="text-danger mb-3">{error}</div>
                )}
                {successMsg && (
                  <div className="text-success mb-3">{successMsg}</div>
                )}
                <Button variant="success" className="w-100 mb-2" type="submit" disabled={loading || otp.length !== 6}>
                  {loading ? 'Verifying...' : 'Verify OTP & Create Account'}
                </Button>
                <div className="text-center">
                  <Button 
                    variant="outline-secondary" 
                    type="button" 
                    onClick={handleResendOTP}
                    disabled={loading || resendCooldown > 0}
                    size="sm"
                  >
                    {resendCooldown > 0 ? `Resend OTP (${resendCooldown}s)` : 'Resend OTP'}
                  </Button>
                </div>
                <div className="text-center mt-3">
                  <Button 
                    variant="link" 
                    type="button"
                    onClick={() => {
                      setStep(1);
                      setOtpSent(false);
                      setOtp('');
                      setError('');
                      setSuccessMsg('');
                    }}
                  >
                    ← Back to Sign Up Form
                  </Button>
                </div>
              </Form>
            </div>
          )}
        </Modal.Body>
      </Modal>

      <Container className="my-5">
        <Row className="justify-content-center">
          <Col md={8}>
            <Card>
              <Card.Body>
                <h2 className="text-center mb-4">Sign Up</h2>
                <Form>
                  {/* Same form as above */}
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default Signup;