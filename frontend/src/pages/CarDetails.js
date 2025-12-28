import React from 'react';
import { Container, Row, Col, Card, Button, Badge, Alert, Modal } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useEffect, useState } from 'react';

const CarDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [ad, setAd] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errMsg, setErrMsg] = useState('');
  const [isOwner, setIsOwner] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');
  const [showContactModal, setShowContactModal] = useState(false);

  useEffect(() => {
    const fetchAdDetails = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`http://localhost:5000/api/advertisements/${id}`);
        setAd(res.data);
        
        // Check if current user is the owner
        const user = JSON.parse(localStorage.getItem('user') || 'null');
        if (user && res.data.postedBy) {
          const postedById = res.data.postedBy._id || res.data.postedBy;
          if (postedById === user.id || postedById.toString() === user.id) {
            setIsOwner(true);
          }
        }
      } catch (err) {
        setAd(null);
        setErrMsg('Could not load details.');
      } finally {
        setLoading(false);
      }
    };
    fetchAdDetails();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this advertisement? This action cannot be undone.')) {
      return;
    }

    setDeleting(true);
    setDeleteError('');
    
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setDeleteError('You must be logged in to delete this advertisement.');
        setDeleting(false);
        return;
      }

      await axios.delete(`http://localhost:5000/api/advertisements/${id}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      // Redirect to home after successful deletion
      navigate('/');
    } catch (err) {
      setDeleteError(err.response?.data?.message || err.response?.data?.error || 'Failed to delete advertisement');
      setDeleting(false);
    }
  };

  if (loading) return (
    <Container className="my-5 text-center">
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
      <p className="mt-2">Loading ad details...</p>
    </Container>
  );

  if (!ad) return (
    <Container className="my-5 text-center">
      <p className="text-danger">{errMsg}</p>
    </Container>
  );

  return (
    <Container className="my-5">
      <Row>
        <Col md={8}>
          <Card>
            <Card.Body>
              <h1>{ad.title}</h1>
              <div className="d-flex align-items-center mb-3">
                <Badge bg="success" className="me-2">{ad.cityArea}</Badge>
                <Badge bg="info">{ad.category}</Badge>
              </div>
              <div className="mb-4">
                <h2 className="text-success">Rs. {(ad.price||0).toLocaleString()}</h2>
              </div>
              {/* Show all images in a simple gallery */}
              <div className="bg-light rounded mb-4 d-flex align-items-center justify-content-center flex-wrap p-2" style={{ minHeight: '170px'}}>
                {(ad.images||[]).length === 0 ? (
                  <div className="text-center">
                    <div style={{ fontSize: '4rem' }}>🚗</div>
                    <p className="text-muted">No Image</p>
                  </div>
                ) : (
                  ad.images.map((img, idx) => (
                    <img key={idx} src={`http://localhost:5000/uploads/${img}`} alt={ad.title} style={{height:'170px',width:'auto',maxWidth:'270px',margin:'4px',objectFit:'cover',borderRadius:'6px'}} />
                  ))
                )}
              </div>
              <div className="mb-4">
                <h4>Car Description</h4>
                <p>{ad.description}</p>
                {(ad.cityArea || ad.city) && (
                  <div className="mt-3">
                    {ad.cityArea && <div><strong>Area:</strong> {ad.cityArea}</div>}
                    {ad.city && <div><strong>City:</strong> {ad.city}</div>}
                  </div>
                )}
              </div>
              <div className="mb-4">
                <h4>Features</h4>
                <Row>
                  {(ad.features||[]).map((feature, index) => (
                    <Col md={6} key={index}>
                      <div className="d-flex align-items-center mb-2">
                        <span className="text-success me-2">✓</span>
                        <span>{feature}</span>
                      </div>
                    </Col>
                  ))}
                </Row>
              </div>
              {isOwner && (
                <div className="mt-4 pt-4 border-top">
                  <h5 className="mb-3">Manage Advertisement</h5>
                  {deleteError && (
                    <Alert variant="danger" className="mb-3">{deleteError}</Alert>
                  )}
                  <Button 
                    variant="danger" 
                    onClick={handleDelete}
                    disabled={deleting}
                  >
                    {deleting ? 'Deleting...' : '🗑️ Delete Advertisement'}
                  </Button>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="sticky-top" style={{ top: '100px' }}>
            <Card.Header>
              <h5 className="mb-0">Contact Seller</h5>
            </Card.Header>
            <Card.Body>
              <div className="mb-3">
                <strong>Seller Name:</strong>
                <div className="h5 text-success mb-2">{ad.postedBy && ad.postedBy.name}</div>
                <strong>Seller Email:</strong>
                <div className="mb-2">{ad.postedBy && ad.postedBy.email}</div>
              </div>
              <Button 
                variant="success" 
                size="lg" 
                className="w-100"
                onClick={() => setShowContactModal(true)}
              >
                📞 Contact Seller
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Contact Seller Modal */}
      <Modal show={showContactModal} onHide={() => setShowContactModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Contact Seller</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {ad.postedBy && (
            <div>
              <div className="mb-3">
                <strong>Seller Name:</strong>
                <p className="mb-0">{ad.postedBy.name}</p>
              </div>
              <div className="mb-3">
                <strong>Email:</strong>
                <p className="mb-0">{ad.postedBy.email}</p>
              </div>
              <div className="mb-3">
                <strong>Phone Number:</strong>
                {ad.postedBy.phone ? (
                  <div>
                    <p className="h5 text-success mb-2">{ad.postedBy.phone}</p>
                    <Button 
                      variant="success" 
                      href={`tel:${ad.postedBy.phone}`}
                      className="me-2"
                    >
                      📞 Call Now
                    </Button>
                    <Button 
                      variant="success" 
                      href={`https://wa.me/${ad.postedBy.phone.replace(/[^0-9]/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      💬 WhatsApp
                    </Button>
                  </div>
                ) : (
                  <p className="text-muted">Phone number not available</p>
                )}
              </div>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowContactModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};
export default CarDetails;