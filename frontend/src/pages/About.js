import React from 'react';
import { Container, Row, Col, Card, ListGroup } from 'react-bootstrap';

const About = () => {
  return (
    <Container className="my-5">
      {/* Header Section */}
      <Row className="mb-5">
        <Col>
          <div className="text-center">
            <h1 className="display-4 fw-bold text-success">About PakClassified</h1>
            <p className="lead">Your Premier Car Marketplace in Pakistan</p>
          </div>
        </Col>
      </Row>

      {/* Main Content Section */}
      <Row className="mb-5">
        <Col lg={8} className="mx-auto">
          <Card className="shadow-sm border-0">
            <Card.Body className="p-5">
              <h3 className="text-center mb-4">Welcome to PakClassified</h3>
              
              <p className="fs-5 text-muted mb-4">
                <strong>PakClassified is a comprehensive online platform where users can browse, buy, sell, and compare cars.</strong>
              </p>

              <p className="mb-4">
                Welcome to PakClassified, your premier destination for all things automotive in Pakistan. 
                Our platform is designed to offer a seamless experience for users looking to browse, buy, sell, 
                and compare cars. Whether you are a car enthusiast or a first-time buyer, PakClassified is 
                committed to making your car shopping journey smooth and enjoyable.
              </p>

              <Row className="mb-4">
                <Col md={4} className="text-center mb-3">
                  <div className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                       style={{ width: '80px', height: '80px' }}>
                    <i className="fs-4">👥</i>
                  </div>
                  <h5>Customer Support</h5>
                  <p className="text-muted small">24/7 customer support to assist you with any queries</p>
                </Col>
                <Col md={4} className="text-center mb-3">
                  <div className="bg-success text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                       style={{ width: '80px', height: '80px' }}>
                    <i className="fs-4">🔧</i>
                  </div>
                  <h5>Technical Assistance</h5>
                  <p className="text-muted small">Expert technical guidance for car selection and purchase</p>
                </Col>
                <Col md={4} className="text-center mb-3">
                  <div className="bg-warning text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                       style={{ width: '80px', height: '80px' }}>
                    <i className="fs-4">💡</i>
                  </div>
                  <h5>Feedback & Suggestions</h5>
                  <p className="text-muted small">We value your feedback to improve our services</p>
                </Col>
              </Row>

              <div className="bg-light p-4 rounded mb-4">
                <h5 className="mb-3">Our Mission</h5>
                <p className="mb-0">
                  To revolutionize the car buying and selling experience in Pakistan by providing a trusted, 
                  transparent, and user-friendly platform that connects buyers and sellers while ensuring 
                  the best deals and authentic information.
                </p>
              </div>

              <div className="bg-light p-4 rounded">
                <h5 className="mb-3">Why Choose PakClassified?</h5>
                <ListGroup variant="flush">
                  <ListGroup.Item className="bg-light border-0 px-0">
                    <strong>✓ Verified Listings:</strong> All cars are verified for authenticity
                  </ListGroup.Item>
                  <ListGroup.Item className="bg-light border-0 px-0">
                    <strong>✓ Competitive Pricing:</strong> Get the best market prices
                  </ListGroup.Item>
                  <ListGroup.Item className="bg-light border-0 px-0">
                    <strong>✓ Wide Selection:</strong> Thousands of cars across all categories
                  </ListGroup.Item>
                  <ListGroup.Item className="bg-light border-0 px-0">
                    <strong>✓ User-Friendly:</strong> Easy-to-use platform for all users
                  </ListGroup.Item>
                  <ListGroup.Item className="bg-light border-0 px-0">
                    <strong>✓ Secure Transactions:</strong> Safe and secure buying process
                  </ListGroup.Item>
                </ListGroup>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Stats Section */}
      <Row className="mb-5">
        <Col>
          <h3 className="text-center mb-4">Our Achievements</h3>
          <Row>
            <Col md={3} className="text-center mb-4">
              <Card className="border-0 shadow-sm h-100">
                <Card.Body>
                  <div className="text-success display-6 fw-bold">19+</div>
                  <Card.Title>Years in IT Trainings</Card.Title>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3} className="text-center mb-4">
              <Card className="border-0 shadow-sm h-100">
                <Card.Body>
                  <div className="text-success display-6 fw-bold">2,000+</div>
                  <Card.Title>Batches of IT Courses</Card.Title>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3} className="text-center mb-4">
              <Card className="border-0 shadow-sm h-100">
                <Card.Body>
                  <div className="text-warning display-6 fw-bold">60,000+</div>
                  <Card.Title>Certified Students</Card.Title>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3} className="text-center mb-4">
              <Card className="border-0 shadow-sm h-100">
                <Card.Body>
                  <div className="text-info display-6 fw-bold">Thousands</div>
                  <Card.Title>Students on Jobs</Card.Title>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Col>
      </Row>

      {/* Team Section */}
      <Row>
        <Col>
          <Card className="bg-primary text-white border-0">
            <Card.Body className="p-5 text-center">
              <h3 className="mb-3">Expert Team</h3>
              <p className="mb-4 fs-5">
                Our team consists of industry experts and automotive professionals dedicated to 
                providing you with the best car buying and selling experience.
              </p>
              <div className="d-flex justify-content-center flex-wrap gap-3">
                <span className="badge bg-light text-dark fs-6 p-2">Industry Experts</span>
                <span className="badge bg-light text-dark fs-6 p-2">Automotive Professionals</span>
                <span className="badge bg-light text-dark fs-6 p-2">IT Specialists</span>
                <span className="badge bg-light text-dark fs-6 p-2">Customer Support</span>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default About;