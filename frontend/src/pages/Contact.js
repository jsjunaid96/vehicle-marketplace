import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import axios from 'axios';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertVariant, setAlertVariant] = useState('success');
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setShowAlert(false);
    
    try {
      const response = await axios.post('http://localhost:5000/api/contact', formData);
      
      setAlertMessage('✅ Thank you for your message! We\'ll get back to you soon.');
      setAlertVariant('success');
      setShowAlert(true);
      setTimeout(() => setShowAlert(false), 5000);
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    } catch (error) {
      console.error('Error sending message:', error);
      setAlertMessage(error.response?.data?.error || '❌ Failed to send message. Please try again later.');
      setAlertVariant('danger');
      setShowAlert(true);
      setTimeout(() => setShowAlert(false), 5000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="my-5">
      <Row>
        <Col md={12}>
          <Card className="shadow-sm">
            <Card.Body className="p-5">
              <h2 className="text-center mb-4">Contact For Any Query</h2>
              <p className="text-center text-muted mb-4">
                For any inquiry, assistance or feedback, please fill out our contact form below. 
                Our team is committed to responding promptly to ensure your experience with PakClassified is exceptional.
              </p>

              {showAlert && (
                <Alert variant={alertVariant} className="mb-4" dismissible onClose={() => setShowAlert(false)}>
                  {alertMessage}
                </Alert>
              )}

              <Form onSubmit={handleSubmit}>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Your Name *</Form.Label>
                      <Form.Control
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Enter your full name"
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Your Email *</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Enter your email address"
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label>Subject *</Form.Label>
                  <Form.Control
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="Enter the subject of your message"
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Your Message *</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={6}
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Type your message here..."
                    required
                  />
                </Form.Group>

                <div className="text-center">
                  <Button variant="success" type="submit" size="lg" className="px-5" disabled={loading}>
                    {loading ? 'Sending...' : 'Send Message'}
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Google Maps Section */}
      <Row className="mt-5">
        <Col md={12}>
          <Card className="shadow-sm">
            <Card.Body className="p-4">
              <h4 className="text-center mb-4">📍 Find Us Here</h4>
              <div className="map-container">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d217898.440097872!2d74.18257135!3d31.483220899999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39190483e58107d9%3A0xc23abe6ccc7e2462!2sLahore%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s" 
                  width="100%" 
                  height="400" 
                  style={{ border: 0, borderRadius: '10px' }}
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="PakClassified Location"
                ></iframe>
              </div>
              
              {/* Contact Info Below Map */}
              <Row className="mt-4 text-center">
                <Col md={4}>
                  <div className="mb-3">
                    <h6 className="text-success">📍 Address</h6>
                    <p className="text-muted mb-0">
                      Ferozepur Road, Gulberg III<br />
                      Lahore, Pakistan
                    </p>
                  </div>
                </Col>
                <Col md={4}>
                  <div className="mb-3">
                    <h6 className="text-success">📞 Phone</h6>
                    <p className="text-muted mb-0">
                      +92 300 1387387<br />
                      +92 42 35441404
                    </p>
                  </div>
                </Col>
                <Col md={4}>
                  <div className="mb-3">
                    <h6 className="text-success">✉️ Email</h6>
                    <p className="text-muted mb-0">
                      info@pakclassified.com
                    </p>
                  </div>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Business Hours Card */}
      <Row className="mt-4">
        <Col md={12}>
          <Card className="shadow-sm bg-light">
            <Card.Body className="text-center">
              <h6 className="text-success mb-3">🕒 Business Hours</h6>
              <Row>
                <Col md={6}>
                  <p className="mb-1"><strong>Monday - Friday:</strong> 9:00 AM - 6:00 PM</p>
                </Col>
                <Col md={6}>
                  <p className="mb-1"><strong>Saturday:</strong> 10:00 AM - 4:00 PM</p>
                </Col>
              </Row>
              <p className="text-muted mt-2 mb-0">
                <small>Our support team typically responds within 2-4 hours during business days.</small>
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Contact;