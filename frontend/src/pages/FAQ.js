import React from 'react';
import { Container, Row, Col, Card, Accordion } from 'react-bootstrap';

const FAQ = () => {
  return (
    <Container className="my-5">
      <Row>
        <Col lg={10} className="mx-auto">
          <Card className="shadow-sm border-0">
            <Card.Body className="p-5">
              {/* Header */}
              <div className="text-center mb-5">
                <h1 className="display-4 fw-bold text-success">Frequently Asked Questions</h1>
                <p className="lead text-muted">Find answers to common questions about PakClassified</p>
              </div>

              {/* FAQ Accordion */}
              <Accordion flush>
                {/* Buying Questions */}
                <h3 className="mb-4 text-success">🤔 Buying Questions</h3>
                
                <Accordion.Item event="0" className="mb-3">
                  <Accordion.Header>How do I contact a seller?</Accordion.Header>
                  <Accordion.Body>
                    You can contact sellers directly through the contact information provided in their 
                    listings. We recommend calling or messaging them to schedule a viewing and discuss 
                    the vehicle details.
                  </Accordion.Body>
                </Accordion.Item>

                <Accordion.Item event="1" className="mb-3">
                  <Accordion.Header>How can I verify a vehicle's condition?</Accordion.Header>
                  <Accordion.Body>
                    Always conduct a thorough inspection before purchasing. Check the vehicle's 
                    documents, service history, and consider getting a professional inspection. 
                    Test drive the vehicle and verify all features are working properly.
                  </Accordion.Body>
                </Accordion.Item>

                <Accordion.Item event="2" className="mb-3">
                  <Accordion.Header>What documents should I check before buying?</Accordion.Header>
                  <Accordion.Body>
                    Essential documents include:
                    <ul className="mt-2">
                      <li>Vehicle Registration Certificate (RC)</li>
                      <li>Insurance documents</li>
                      <li>Service and maintenance records</li>
                      <li>Original purchase invoice (if available)</li>
                      <li>No Objection Certificate (NOC) if applicable</li>
                    </ul>
                  </Accordion.Body>
                </Accordion.Item>

                {/* Selling Questions */}
                <h3 className="mb-4 mt-5 text-success">💰 Selling Questions</h3>

                <Accordion.Item event="3" className="mb-3">
                  <Accordion.Header>How do I list my car for sale?</Accordion.Header>
                  <Accordion.Body>
                    Click on "Post Advertisement" in the navigation menu. Fill out the required 
                    information including vehicle details, photos, price, and contact information. 
                    Your listing will be reviewed and published within 24 hours.
                  </Accordion.Body>
                </Accordion.Item>

                <Accordion.Item event="4" className="mb-3">
                  <Accordion.Header>What information should I include in my listing?</Accordion.Header>
                  <Accordion.Body>
                    Include clear photos from multiple angles, accurate mileage, service history, 
                    any modifications or repairs, and be honest about the vehicle's condition. 
                    Detailed listings receive more interest from buyers.
                  </Accordion.Body>
                </Accordion.Item>

                <Accordion.Item event="5" className="mb-3">
                  <Accordion.Header>How long does my listing stay active?</Accordion.Header>
                  <Accordion.Body>
                    Listings remain active for 30 days. You can renew your listing before it expires 
                    or mark it as sold once the vehicle is purchased.
                  </Accordion.Body>
                </Accordion.Item>

                {/* Account Questions */}
                <h3 className="mb-4 mt-5 text-success">👤 Account Questions</h3>

                <Accordion.Item event="6" className="mb-3">
                  <Accordion.Header>How do I create an account?</Accordion.Header>
                  <Accordion.Body>
                    Click on "Sign Up" in the top navigation. You'll need to provide your name, 
                    email address, phone number, and create a password. You'll receive a verification 
                    email to activate your account.
                  </Accordion.Body>
                </Accordion.Item>

                <Accordion.Item event="7" className="mb-3">
                  <Accordion.Header>I forgot my password. What should I do?</Accordion.Header>
                  <Accordion.Body>
                    Click on "Login" and then "Forgot Password." Enter your email address and we'll 
                    send you instructions to reset your password.
                  </Accordion.Body>
                </Accordion.Item>

                <Accordion.Item event="8" className="mb-3">
                  <Accordion.Header>How do I update my profile information?</Accordion.Header>
                  <Accordion.Body>
                    Log in to your account and go to your Profile page. Click "Edit Profile" to 
                    update your personal information, contact details, or profile picture.
                  </Accordion.Body>
                </Accordion.Item>

                {/* General Questions */}
                <h3 className="mb-4 mt-5 text-success">🌐 General Questions</h3>

                <Accordion.Item event="9" className="mb-3">
                  <Accordion.Header>Is PakClassified free to use?</Accordion.Header>
                  <Accordion.Body>
                    Yes! Basic browsing and creating an account are completely free. There may be 
                    premium features available for enhanced visibility of your listings.
                  </Accordion.Body>
                </Accordion.Item>

                <Accordion.Item event="10" className="mb-3">
                  <Accordion.Header>How does PakClassified ensure listing quality?</Accordion.Header>
                  <Accordion.Body>
                    We have a team that reviews listings for accuracy and completeness. We also 
                    encourage user reporting of suspicious listings and have systems in place to 
                    detect and remove fraudulent content.
                  </Accordion.Body>
                </Accordion.Item>

                <Accordion.Item event="11" className="mb-3">
                  <Accordion.Header>What should I do if I encounter a suspicious listing?</Accordion.Header>
                  <Accordion.Body>
                    Immediately report the listing using the "Report" button on the listing page. 
                    Provide details about why you find it suspicious. Our team will investigate 
                    and take appropriate action.
                  </Accordion.Body>
                </Accordion.Item>
              </Accordion>

              {/* Contact Support */}
              <div className="bg-light p-4 rounded mt-5">
                <h4 className="mb-3">Still Need Help?</h4>
                <p className="mb-3">
                  Can't find the answer you're looking for? Our support team is here to help!
                </p>
                <div className="d-flex gap-3 flex-wrap">
                  <div>
                    <strong>📧 Email Support</strong>
                    <div>support@pakclassified.com</div>
                  </div>
                  <div>
                    <strong>📞 Phone Support</strong>
                    <div>+92 42 35441404</div>
                  </div>
                  <div>
                    <strong>🕒 Business Hours</strong>
                    <div>Mon-Fri: 9AM-6PM</div>
                  </div>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default FAQ;