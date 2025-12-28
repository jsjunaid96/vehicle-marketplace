import React from 'react';
import { Container, Row, Col, Card, Accordion } from 'react-bootstrap';

const PrivacyPolicy = () => {
  return (
    <Container className="my-5">
      <Row>
        <Col lg={10} className="mx-auto">
          <Card className="shadow-sm border-0">
            <Card.Body className="p-5">
              {/* Header */}
              <div className="text-center mb-5">
                <h1 className="display-4 fw-bold text-success">Privacy Policy</h1>
                <p className="lead text-muted">Last updated: December 2024</p>
              </div>

              {/* Introduction */}
              <div className="mb-5">
                <h3 className="mb-3">Introduction</h3>
                <p>
                  Welcome to PakClassified. We are committed to protecting your privacy and ensuring 
                  that your personal information is handled in a safe and responsible manner. This 
                  Privacy Policy outlines how we collect, use, and protect your information when you 
                  use our website and services.
                </p>
              </div>

              {/* Information Collection */}
              <div className="mb-5">
                <h3 className="mb-3">Information We Collect</h3>
                <p>We collect the following types of information:</p>
                <ul>
                  <li><strong>Personal Information:</strong> Name, email address, phone number, and contact details</li>
                  <li><strong>Vehicle Information:</strong> Details about cars you list for sale</li>
                  <li><strong>Usage Data:</strong> How you interact with our website</li>
                  <li><strong>Technical Information:</strong> IP address, browser type, and device information</li>
                </ul>
              </div>

              {/* How We Use Information */}
              <Accordion className="mb-5">
                <Accordion.Item event="0">
                  <Accordion.Header>
                    <strong>How We Use Your Information</strong>
                  </Accordion.Header>
                  <Accordion.Body>
                    <ul className="mb-0">
                      <li>To provide and maintain our services</li>
                      <li>To notify you about changes to our services</li>
                      <li>To allow you to participate in interactive features</li>
                      <li>To provide customer support</li>
                      <li>To gather analysis or valuable information to improve our services</li>
                      <li>To monitor the usage of our services</li>
                      <li>To detect, prevent and address technical issues</li>
                    </ul>
                  </Accordion.Body>
                </Accordion.Item>
              </Accordion>

              {/* Data Protection */}
              <div className="mb-5">
                <h3 className="mb-3">Data Protection</h3>
                <p>
                  We implement appropriate security measures to protect your personal information 
                  against unauthorized access, alteration, disclosure, or destruction. However, 
                  no method of transmission over the Internet or electronic storage is 100% secure.
                </p>
              </div>

              {/* Cookies */}
              <div className="mb-5">
                <h3 className="mb-3">Cookies and Tracking</h3>
                <p>
                  We use cookies and similar tracking technologies to track activity on our service 
                  and hold certain information. Cookies are files with a small amount of data which 
                  may include an anonymous unique identifier.
                </p>
              </div>

              {/* Third-Party Services */}
              <div className="mb-5">
                <h3 className="mb-3">Third-Party Services</h3>
                <p>
                  We may employ third-party companies and individuals to facilitate our service, 
                  provide the service on our behalf, perform service-related services, or assist 
                  us in analyzing how our service is used.
                </p>
              </div>

              {/* Your Rights */}
              <div className="mb-5">
                <h3 className="mb-3">Your Rights</h3>
                <p>You have the right to:</p>
                <ul>
                  <li>Access and receive a copy of your personal data</li>
                  <li>Rectify or update your personal data</li>
                  <li>Delete your personal data</li>
                  <li>Restrict or object to our processing of your personal data</li>
                  <li>Data portability</li>
                </ul>
              </div>

              {/* Contact Information */}
              <div className="bg-light p-4 rounded">
                <h4 className="mb-3">Contact Us</h4>
                <p className="mb-2">
                  If you have any questions about this Privacy Policy, please contact us:
                </p>
                <p className="mb-1">📧 Email: privacy@pakclassified.com</p>
                <p className="mb-1">📞 Phone: +92 42 35441404</p>
                <p className="mb-0">📍 Address: Ferozepur Road, Gulberg III, Lahore, Pakistan</p>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default PrivacyPolicy;