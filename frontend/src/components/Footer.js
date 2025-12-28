import React, { useState } from 'react';
import { Container, Row, Col, Alert } from 'react-bootstrap';
import axios from 'axios';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  const handleSubscribe = async (e) => {
    e.preventDefault();
    
    if (!email) {
      setMessage('Please enter your email address');
      setMessageType('danger');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const response = await axios.post('http://localhost:5000/api/contact/newsletter', {
        email: email.trim()
      });
      
      setMessage(response.data.message || 'Successfully subscribed! Please check your email.');
      setMessageType('success');
      setEmail(''); // Clear the input
    } catch (error) {
      setMessage(
        error.response?.data?.error || 
        error.response?.data?.message || 
        'Failed to subscribe. Please try again.'
      );
      setMessageType('danger');
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="footer bg-dark text-light mt-5">
      <Container>
        <Row className="py-5">
          {/* Company Description */}
          <Col md={4}>
            <h5 className="fw-bold mb-3">🚗 PakClassified</h5>
            <p className="text-light">
              Your premier destination for buying and selling cars in Pakistan. 
              Find your perfect vehicle with competitive prices and trusted sellers. 
              Join thousands of satisfied customers in their car journey.
            </p>
            <div className="mt-3">
              <small className="text-muted">
                Trusted by 10,000+ customers across Pakistan
              </small>
            </div>
          </Col>

          {/* Quick Links */}
          <Col md={2}>
            <h6 className="fw-bold mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              <li className="mb-2"><a href="/about" className="text-light text-decoration-none">About Us</a></li>
              <li className="mb-2"><a href="/contact" className="text-light text-decoration-none">Contact Us</a></li>
              <li className="mb-2"><a href="/privacy" className="text-light text-decoration-none">Privacy Policy</a></li>
              <li className="mb-2"><a href="/terms" className="text-light text-decoration-none">Terms & Conditions</a></li>
              <li className="mb-2"><a href="/faq" className="text-light text-decoration-none">FAQ</a></li>
            </ul>
          </Col>

          {/* Contact Information */}
          <Col md={3}>
            <h6 className="fw-bold mb-3">Contact Info</h6>
            <div className="mb-2">
              <span className="text-warning">📍</span> 
              <span className="ms-2">Ferozepur Road, Gulberg III, Lahore, Pakistan</span>
            </div>
            <div className="mb-2">
              <span className="text-warning">📞</span> 
              <span className="ms-2">+92 300 1387387</span>
            </div>
            <div className="mb-2">
              <span className="text-warning">📞</span> 
              <span className="ms-2">+92 42 35441404</span>
            </div>
            <div className="mb-2">
              <span className="text-warning">✉️</span> 
              <span className="ms-2">info@pakclassified.com</span>
            </div>
            <div className="mb-2">
              <span className="text-warning">🌐</span> 
              <span className="ms-2">www.pakclassified.com</span>
            </div>
          </Col>

          {/* Newsletter */}
          <Col md={3}>
            <h6 className="fw-bold mb-3">Newsletter</h6>
            <p className="text-light small">
              Subscribe to our newsletter for the latest car updates and exclusive deals.
            </p>
            {message && (
              <Alert variant={messageType} className="py-2 mb-2" style={{ fontSize: '0.85rem' }}>
                {message}
              </Alert>
            )}
            <form onSubmit={handleSubscribe}>
              <div className="d-flex mb-2">
                <input 
                  type="email" 
                  className="form-control form-control-sm" 
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                  required
                />
                <button 
                  type="submit"
                  className="btn btn-success btn-sm ms-2"
                  disabled={loading}
                >
                  {loading ? '...' : 'Subscribe'}
                </button>
              </div>
            </form>
            <div className="mt-3">
              <h6 className="fw-bold mb-2">Follow Us</h6>
              <div className="d-flex gap-3">
                <a href="#" className="text-light text-decoration-none">📘 Facebook</a>
                <a href="#" className="text-light text-decoration-none">📷 Instagram</a>
                <a href="#" className="text-light text-decoration-none">🐦 Twitter</a>
              </div>
            </div>
          </Col>
        </Row>

        {/* Copyright Section */}
        <Row>
          <Col>
            <hr className="bg-secondary" />
            <div className="text-center py-3">
              <p className="mb-0">
                © 2024 <strong>PakClassified</strong>. All Rights Reserved. | 
                Designed by <strong>Team EVS</strong>
              </p>
            </div>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;