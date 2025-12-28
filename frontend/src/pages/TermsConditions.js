import React from 'react';
import { Container, Row, Col, Card, ListGroup } from 'react-bootstrap';

const TermsConditions = () => {
  return (
    <Container className="my-5">
      <Row>
        <Col lg={10} className="mx-auto">
          <Card className="shadow-sm border-0">
            <Card.Body className="p-5">
              {/* Header */}
              <div className="text-center mb-5">
                <h1 className="display-4 fw-bold text-success">Terms & Conditions</h1>
                <p className="lead text-muted">Last updated: December 2024</p>
              </div>

              {/* Introduction */}
              <div className="mb-5">
                <h3 className="mb-3">1. Introduction</h3>
                <p>
                  Welcome to PakClassified. These Terms and Conditions govern your use of our website 
                  and services. By accessing or using PakClassified, you agree to be bound by these 
                  terms. If you disagree with any part of these terms, you may not access our services.
                </p>
              </div>

              {/* User Accounts */}
              <div className="mb-5">
                <h3 className="mb-3">2. User Accounts</h3>
                <p>When you create an account with us, you must:</p>
                <ListGroup variant="flush" className="mb-3">
                  <ListGroup.Item>Provide accurate, complete, and current information</ListGroup.Item>
                  <ListGroup.Item>Maintain the security of your password</ListGroup.Item>
                  <ListGroup.Item>Accept responsibility for all activities under your account</ListGroup.Item>
                  <ListGroup.Item>Notify us immediately of any unauthorized use</ListGroup.Item>
                </ListGroup>
              </div>

              {/* Listings */}
              <div className="mb-5">
                <h3 className="mb-3">3. Vehicle Listings</h3>
                <p><strong>As a seller, you agree to:</strong></p>
                <ul className="mb-3">
                  <li>Provide accurate and truthful information about vehicles</li>
                  <li>Include clear and recent photographs</li>
                  <li>Disclose any known defects or issues</li>
                  <li>Set fair and reasonable prices</li>
                  <li>Respond promptly to buyer inquiries</li>
                </ul>
                <p><strong>Prohibited listings include:</strong></p>
                <ul>
                  <li>Stolen vehicles or vehicles with questionable ownership</li>
                  <li>Vehicles with tampered odometers</li>
                  <li>Misrepresented vehicle conditions</li>
                  <li>Fraudulent or misleading advertisements</li>
                </ul>
              </div>

              {/* Transactions */}
              <div className="mb-5">
                <h3 className="mb-3">4. Transactions</h3>
                <p>
                  PakClassified acts as a platform to connect buyers and sellers. We are not party to 
                  any transactions between users. All negotiations, payments, and vehicle transfers 
                  are solely between the buyer and seller.
                </p>
                <div className="alert alert-warning">
                  <strong>Important:</strong> Always verify vehicle documents and conduct thorough 
                  inspections before completing any transaction.
                </div>
              </div>

              {/* User Conduct */}
              <div className="mb-5">
                <h3 className="mb-3">5. User Conduct</h3>
                <p>You agree not to:</p>
                <ListGroup variant="flush">
                  <ListGroup.Item>Use the service for any illegal purpose</ListGroup.Item>
                  <ListGroup.Item>Harass, abuse, or harm other users</ListGroup.Item>
                  <ListGroup.Item>Post false or misleading information</ListGroup.Item>
                  <ListGroup.Item>Attempt to gain unauthorized access to our systems</ListGroup.Item>
                  <ListGroup.Item>Interfere with the proper functioning of the service</ListGroup.Item>
                </ListGroup>
              </div>

              {/* Intellectual Property */}
              <div className="mb-5">
                <h3 className="mb-3">6. Intellectual Property</h3>
                <p>
                  The PakClassified name, logo, and all related names, logos, product and service names, 
                  designs, and slogans are trademarks of PakClassified or its affiliates. You must not 
                  use such marks without our prior written permission.
                </p>
              </div>

              {/* Limitation of Liability */}
              <div className="mb-5">
                <h3 className="mb-3">7. Limitation of Liability</h3>
                <p>
                  To the fullest extent permitted by law, PakClassified shall not be liable for any 
                  indirect, incidental, special, consequential, or punitive damages resulting from 
                  your use or inability to use the service.
                </p>
              </div>

              {/* Changes to Terms */}
              <div className="mb-5">
                <h3 className="mb-3">8. Changes to Terms</h3>
                <p>
                  We reserve the right to modify these terms at any time. We will notify users of 
                  any material changes by posting the new terms on this page and updating the 
                  "Last updated" date.
                </p>
              </div>

              {/* Contact Information */}
              <div className="bg-light p-4 rounded">
                <h4 className="mb-3">Contact Us</h4>
                <p className="mb-2">
                  If you have any questions about these Terms & Conditions, please contact us:
                </p>
                <p className="mb-1">📧 Email: legal@pakclassified.com</p>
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

export default TermsConditions;