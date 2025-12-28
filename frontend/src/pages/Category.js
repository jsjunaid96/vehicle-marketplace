import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const Category = () => {
  const { categoryName = '' } = useParams();
  const [categoryCars, setCategoryCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [displayName, setDisplayName] = useState(decodeURIComponent(categoryName));

  useEffect(() => {
    const fetchCategoryAds = async () => {
      setLoading(true);
      try {
        const response = await axios.get(
          `http://localhost:5000/api/advertisements/category/${categoryName}`
        );
        setCategoryCars(response.data);
        console.log(response.data);
        if (response.data.length > 0) {
          setDisplayName(response.data[0].category);
        } else {
          setDisplayName(decodeURIComponent(categoryName));
        }
        console.log(displayName);
      } catch (err) {
        setCategoryCars([]);
        setDisplayName(decodeURIComponent(categoryName));
      } finally {
        setLoading(false);
      }
    };
    if (categoryName) {
      fetchCategoryAds();
    }
  }, [categoryName]);

  if (loading) {
    return (
      <Container className="my-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2">Loading {categoryName} cars...</p>
      </Container>
    );
  }

  return (
    <Container className="my-5">
      {/* Breadcrumb */}
      {/*<Breadcrumb className="mb-4">
        <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
        <Breadcrumb.Item href="/">Categories</Breadcrumb.Item>
        <Breadcrumb.Item active>{categoryName}</Breadcrumb.Item>
      </Breadcrumb>*/}

      {/* Category Header */}
      <Row className="mb-4">
        <Col>
          <div className="text-center">
            <h1 className="display-5 fw-bold text-success">{displayName} Cars</h1>
            <p className="lead text-muted">
              Explore our collection of {categoryCars.length} {displayName} vehicles
            </p>
          </div>
        </Col>
      </Row>

      {/* Cars Grid */}
      <Row>
        {categoryCars.map(car => (
          <Col md={6} lg={4} key={car._id} className="mb-4">
            <Card className="h-100 shadow-sm category-card">
              {car.images && car.images[0] && (
                <Card.Img variant="top" src={`http://localhost:5000/uploads/${car.images[0]}`} style={{height:'170px',objectFit:'cover'}} />
              )}
              <Card.Body className="d-flex flex-column">
                <Card.Title className="fw-bold">{car.title}</Card.Title>
                <Card.Text className="text-muted flex-grow-1">{car.description}</Card.Text>
                <div className="mb-3">
                  <strong>Features:</strong>
                  <div className="mt-1">
                    {(car.features||[]).map((feature, idx) => (
                      <span key={idx} className="badge bg-light text-dark me-1 mb-1">{feature}</span>
                    ))}
                  </div>
                </div>
                <div className="mt-auto">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="h4 text-success mb-0">Rs. {(car.price||0).toLocaleString()}</span>
                    <small className="text-muted">{car.cityArea}</small>
                  </div>
                  <Button as={Link} to={`/car/${car._id}`} variant="success" size="sm">View Details</Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Category;
