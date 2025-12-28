import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Breadcrumb, Alert } from 'react-bootstrap';
import { useLocation, Link } from 'react-router-dom';
import axios from 'axios';

const SearchResults = () => {
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  
  // Get search parameters from URL
  const searchParams = new URLSearchParams(location.search);
  const keyword = searchParams.get('keyword') || '';
  const category = searchParams.get('category') || '';
  const cityArea = searchParams.get('cityArea') || '';

  useEffect(() => {
    performSearch();
  }, [location.search]);

  const performSearch = async () => {
    try {
      setLoading(true);
      
      // Build API query
      let apiUrl = 'http://localhost:5000/api/advertisements';
      const params = {};
      
      if (keyword) params.keyword = keyword;
      if (category) params.category = category;
      if (cityArea) params.cityArea = cityArea;

      const response = await axios.get(apiUrl, { params });
      setSearchResults(response.data);
      
    } catch (error) {
      console.error('Search error:', error);
      setSearchResults([]);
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
        <p className="mt-2">Searching for cars...</p>
      </Container>
    );
  }

  return (
    <Container className="my-5">
      {/* Breadcrumb */}
      <Breadcrumb className="mb-4">
        <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Search Results</Breadcrumb.Item>
      </Breadcrumb>

      {/* Search Header */}
      <Row className="mb-4">
        <Col>
          <div className="text-center">
            <h1 className="display-5 fw-bold text-success">Search Results</h1>
            <p className="lead text-muted">
              {keyword && `Keyword: "${keyword}"`} 
              {category && ` • Category: ${category}`}
              {cityArea && ` • City: ${cityArea}`}
            </p>
            <p>Found {searchResults.length} cars matching your search</p>
          </div>
        </Col>
      </Row>

      {/* Search Results */}
      <Row>
        {searchResults.length > 0 ? (
          searchResults.map(car => (
            <Col md={6} lg={4} key={car._id} className="mb-4">
              <Card className="h-100 shadow-sm">
                <Card.Body className="d-flex flex-column">
                  <Card.Title className="fw-bold">{car.title}</Card.Title>
                  <Card.Text className="text-muted flex-grow-1">
                    {car.description?.substring(0, 100)}...
                  </Card.Text>
                  
                  <div className="mt-auto">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span className="h4 text-success mb-0">Rs. {car.price?.toLocaleString()}</span>
                      <small className="text-muted">{car.cityArea}</small>
                    </div>
                    <div className="d-flex justify-content-between align-items-center">
                      <small className="text-muted">{car.category}</small>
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
            <Alert variant="info">
              <h4>No cars found matching your search criteria</h4>
              <p className="mb-3">Try adjusting your search filters or browse all categories</p>
              <Button as={Link} to="/category/all" variant="success">
                Browse All Cars
              </Button>
            </Alert>
          </Col>
        )}
      </Row>
    </Container>
  );
};

export default SearchResults;