import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Breadcrumb } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import axios from 'axios';

const AllCars = () => {
  const [allCars, setAllCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllCars();
  }, []);

  const fetchAllCars = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:5000/api/advertisements');
      setAllCars(response.data);
    } catch (error) {
      console.error('Error fetching all cars:', error);
      setAllCars([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Container className="my-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2">Loading all cars...</p>
      </Container>
    );
  }

  return (
    <Container className="my-5">
      {/* Breadcrumb */}
      {/*
      <Breadcrumb className="mb-4">
        <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>All Cars</Breadcrumb.Item>
      </Breadcrumb>*/}

      {/* Header */}
      <Row className="mb-4">
        <Col>
          <div className="text-center">
            <h1 className="display-5 fw-bold text-success">All Cars</h1>
            <p className="lead text-muted">
              Explore our complete collection of {allCars.length} vehicles
            </p>
          </div>
        </Col>
      </Row>

      {/* All Cars Grid */}
      <Row>
        {allCars.length > 0 ? (
          allCars.map(car => (
            <Col md={6} lg={4} key={car._id} className="mb-4">
              <Card className="h-100 shadow-sm category-card">
                <Card.Body className="d-flex flex-column">
                  <div className="text-center mb-3" style={{ fontSize: '4rem' }}>
                    🚗
                  </div>
                  
                  <Card.Title className="fw-bold">{car.title}</Card.Title>
                  
                  <Card.Text className="text-muted flex-grow-1">
                    {car.description?.substring(0, 100)}...
                  </Card.Text>

                  <div className="mb-3">
                    <strong>Category:</strong> {car.category}
                  </div>

                  <div className="mt-auto">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span className="h4 text-success mb-0">Rs. {car.price?.toLocaleString()}</span>
                      <small className="text-muted">{car.cityArea}</small>
                    </div>
                    <div className="d-flex justify-content-between align-items-center">
                      <small className="text-muted">Posted: {new Date(car.createdAt).toLocaleDateString()}</small>
                      <Button 
                        as={Link} 
                        to={`/car/${car._id}`} 
                        variant="success" 
                        size="sm"
                      >
                        View Details
                      </Button>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))
        ) : (
          <Col className="text-center py-5">
            <div style={{ fontSize: '4rem' }}>🚗</div>
            <h4 className="mt-3">No cars available</h4>
            <p className="text-muted">Check back later for new listings</p>
            <Button as={Link} to="/post-ad" variant="success">
              Post First Advertisement
            </Button>
          </Col>
        )}
      </Row>
    </Container>
  );
};

export default AllCars;