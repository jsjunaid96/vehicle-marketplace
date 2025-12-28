import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Alert, Modal, Form } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [userAds, setUserAds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editFormData, setEditFormData] = useState({
    name: '',
    phone: '',
    birthDate: ''
  });
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    const fetchUserData = async () => {
      const userData = localStorage.getItem('user');
      const token = localStorage.getItem('token');
      
      if (!userData || !token) {
        navigate('/login');
        return;
      }

      try {
        setLoading(true);
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);

        // Fetch user's advertisements
        const response = await axios.get('http://localhost:5000/api/advertisements/my-ads', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        setUserAds(response.data);
      } catch (err) {
        if (err.response?.status === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          navigate('/login');
        } else {
          setError('Failed to load profile data');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [navigate]);

  const handleDelete = async (adId) => {
    if (!window.confirm('Are you sure you want to delete this advertisement? This action cannot be undone.')) {
      return;
    }

    setDeletingId(adId);
    setError('');
    
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:5000/api/advertisements/${adId}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      // Remove the deleted ad from the list
      setUserAds(userAds.filter(ad => ad._id !== adId));
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data?.error || 'Failed to delete advertisement');
    } finally {
      setDeletingId(null);
    }
  };

  const handleEditClick = () => {
    setEditFormData({
      name: user.name || '',
      phone: user.phone || '',
      birthDate: user.birthDate ? new Date(user.birthDate).toISOString().split('T')[0] : ''
    });
    setShowEditModal(true);
    setError('');
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    setUpdating(true);
    setError('');

    try {
      const token = localStorage.getItem('token');
      const response = await axios.put('http://localhost:5000/api/users/profile', editFormData, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      // Update local user state
      setUser(response.data.user);
      
      // Update localStorage
      localStorage.setItem('user', JSON.stringify(response.data.user));

      setShowEditModal(false);
      setError(''); // Clear any previous errors
    } catch (err) {
      setError(err.response?.data?.error || err.response?.data?.message || 'Failed to update profile');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <Container className="my-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2">Loading profile...</p>
      </Container>
    );
  }

  if (!user) {
    return (
      <Container className="my-5">
        <Alert variant="danger">Please login to view your profile.</Alert>
      </Container>
    );
  }

  const getInitials = (name) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
  };

  return (
    <Container className="my-5">
      {error && (
        <Alert variant="danger" dismissible onClose={() => setError('')}>
          {error}
        </Alert>
      )}
      <Row>
        <Col md={4}>
          <Card className="mb-4">
            <Card.Body className="text-center">
              <div className="mb-3">
                <div className="rounded-circle bg-success d-inline-flex align-items-center justify-content-center text-white"
                  style={{ width: '80px', height: '80px', fontSize: '2rem' }}>
                  {getInitials(user.name)}
                </div>
              </div>
              <h4>{user.name}</h4>
              <p className="text-muted">{user.email}</p>
              {user.phone && <p className="text-muted mb-3">📞 {user.phone}</p>}
              <Button variant="outline-success" onClick={handleEditClick}>Edit Profile</Button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={8}>
          <Card>
            <Card.Header>
              <h4 className="mb-0">Posted Advertisements ({userAds.length})</h4>
            </Card.Header>
            <Card.Body>
              {userAds.length > 0 ? (
                userAds.map(ad => (
                  <Card key={ad._id} className="mb-3">
                    <Card.Body>
                      <Row>
                        <Col md={8}>
                          <h5>{ad.title}</h5>
                          <p className="text-muted">{ad.description?.substring(0, 100)}...</p>
                          <div className="d-flex gap-3 flex-wrap">
                            <span><strong>Price:</strong> Rs. {ad.price?.toLocaleString()}</span>
                            <span><strong>City:</strong> {ad.cityArea}</span>
                            <span><strong>Category:</strong> {ad.category}</span>
                          </div>
                        </Col>
                        <Col md={4} className="d-flex flex-column justify-content-center gap-2">
                          <Button 
                            as={Link} 
                            to={`/car/${ad._id}`}
                            variant="outline-success" 
                            size="sm"
                          >
                            View Details
                          </Button>
                          <Button 
                            as={Link}
                            to={`/post-ad?edit=${ad._id}`}
                            variant="outline-warning" 
                            size="sm"
                          >
                            Edit
                          </Button>
                          <Button 
                            variant="outline-danger" 
                            size="sm"
                            onClick={() => handleDelete(ad._id)}
                            disabled={deletingId === ad._id}
                          >
                            {deletingId === ad._id ? 'Deleting...' : '🗑️ Delete'}
                          </Button>
                        </Col>
                      </Row>
                    </Card.Body>
                  </Card>
                ))
              ) : (
                <div className="text-center py-4">
                  <p className="text-muted">You haven't posted any advertisements yet.</p>
                  <Button as={Link} to="/post-ad" variant="success">
                    Post Your First Advertisement
                  </Button>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Edit Profile Modal */}
      <Modal show={showEditModal} onHide={() => setShowEditModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Edit Profile</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleEditSubmit}>
          <Modal.Body>
            {error && (
              <Alert variant="danger" className="mb-3">{error}</Alert>
            )}
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                value={editFormData.name}
                onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Phone</Form.Label>
              <Form.Control
                type="tel"
                value={editFormData.phone}
                onChange={(e) => setEditFormData({ ...editFormData, phone: e.target.value })}
                placeholder="Enter phone number"
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Birth Date</Form.Label>
              <Form.Control
                type="date"
                value={editFormData.birthDate}
                onChange={(e) => setEditFormData({ ...editFormData, birthDate: e.target.value })}
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowEditModal(false)}>
              Cancel
            </Button>
            <Button variant="success" type="submit" disabled={updating}>
              {updating ? 'Updating...' : 'Update Profile'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </Container>
  );
};

export default Profile;