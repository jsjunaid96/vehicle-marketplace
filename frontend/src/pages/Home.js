import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Carousel, Form } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom'; // Add useNavigate
import axios from 'axios';

const Home = () => {
  const [categories, setCategories] = useState([]);
  const [latestAds, setLatestAds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchData, setSearchData] = useState({
    keyword: '',
    category: '',
    cityArea: ''
  });
  const [categoryCounts, setCategoryCounts] = useState({});
  const navigate = useNavigate(); // Add navigate

  useEffect(() => {
    fetchData();
    // Also fetch real ad counts for each category
    axios.get('http://localhost:5000/api/categories/ad-counts')
      .then(r => {
        // Structure as { categoryName: count }
        const obj = {};
        (r.data || []).forEach(item => {
          obj[item.category] = item.count;
        });
        setCategoryCounts(obj);
      })
      .catch(err => {
        console.error('Error fetching category counts:', err);
        // Set empty counts on error
        setCategoryCounts({});
      });
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      
      // Fetch categories from backend
      const categoriesResponse = await axios.get('http://localhost:5000/api/categories');
      setCategories(categoriesResponse.data);
      
      // Fetch latest advertisements
      const adsResponse = await axios.get('http://localhost:5000/api/advertisements/latest');
      setLatestAds(adsResponse.data);
      
    } catch (err) {
      console.error('Error fetching data:', err);
      // Use static categories if API fails (fallback)
      const staticCategories = [
        { _id: '1', name: 'SUV', carCount: 11 },
        { _id: '2', name: 'Sedan', carCount: 14 },
        { _id: '3', name: 'Crossover', carCount: 14 },
        { _id: '4', name: 'Hatchback', carCount: 10 },
        { _id: '5', name: 'Wagon', carCount: 12 },
        { _id: '6', name: 'Sports', carCount: 10 },
        { _id: '7', name: 'Hybrid', carCount: 12 },
        { _id: '8', name: 'Convertible', carCount: 11 }
      ];
      setCategories(staticCategories);
      setLatestAds([]);
    } finally {
      setLoading(false);
    }
  };

  // Handle search input changes
  const handleSearchChange = (e) => {
    setSearchData({
      ...searchData,
      [e.target.name]: e.target.value
    });
  };

  // Handle search submission
  const handleSearch = (e) => {
    e.preventDefault();
    
    // If all fields are empty, show all cars
    if (!searchData.keyword && !searchData.category && !searchData.cityArea) {
      navigate('/category/all');
      return;
    }

    // Build search query
    const queryParams = new URLSearchParams();
    
    if (searchData.keyword) queryParams.append('keyword', searchData.keyword);
    if (searchData.category) queryParams.append('category', searchData.category);
    if (searchData.cityArea) queryParams.append('cityArea', searchData.cityArea);

    // Navigate to search results page
    navigate(`/search?${queryParams.toString()}`);
  };

  // Get car emoji for each category
  const getCarEmoji = (categoryName) => {
    const emojiMap = {
      'suv': '🚙',
      'sedan': '🚗',
      'crossover': '🚘',
      'hatchback': '🚐',
      'wagon': '🚛',
      'sports': '🏎️',
      'hybrid': '🔋',
      'convertible': '🌅'
    };
    return emojiMap[categoryName.toLowerCase()] || '🚗';
  };

  if (loading) {
    return (
      <Container className="my-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2">Loading PakClassified...</p>
      </Container>
    );
  }

  return (
    <div>
      {/* Hero Carousel */}
      <Carousel>
        <Carousel.Item>
          <div className="hero-section banner-slide">
            <img 
              className="banner-image" 
              src="/images/amg.jpeg" 
              alt="Premium Cars Banner"
            />
            <div className="banner-overlay">
              <Container>
                <Row>
                  <Col>
                    <h1 className="display-4 fw-bold">Unlock Your Drive: Explore, Compare</h1>
                    <p className="lead">Where Every Journey Begins with the Right Car</p>
                    <Button 
                      as={Link} 
                      to="/category/all" 
                      variant="success" 
                      size="lg" 
                      className="me-3"
                    >
                      Browse All Cars
                    </Button>
                    <Button 
                      as={Link} 
                      to="/post-ad" 
                      variant="outline-light" 
                      size="lg"
                    >
                      Post Advertisement
                    </Button>
                  </Col>
                </Row>
              </Container>
            </div>
          </div>
        </Carousel.Item>
        <Carousel.Item>
          <div className="hero-section banner-slide">
            <img 
              className="banner-image" 
              src="/images/honda fit.jpg" 
              alt="Car Collection Banner"
            />
            <div className="banner-overlay">
              <Container>
                <Row>
                  <Col>
                    <h1 className="display-4 fw-bold">Shift Into Gear: Your Destination for Car Excellence</h1>
                    <p className="lead">Drive Your Dream: Find Your Perfect Car Today</p>
                    <Button 
                      as={Link} 
                      to="/category/all" 
                      variant="success" 
                      size="lg" 
                      className="me-3"
                    >
                      Browse All Cars
                    </Button>
                    <Button 
                      as={Link} 
                      to="/post-ad" 
                      variant="outline-light" 
                      size="lg"
                    >
                      Post Advertisement
                    </Button>
                  </Col>
                </Row>
              </Container>
            </div>
          </div>
        </Carousel.Item>
        <Carousel.Item>
          <div className="hero-section banner-slide">
            <div className="banner-image" style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}></div>
            <div className="banner-overlay">
              <Container>
                <Row>
                  <Col>
                    <h1 className="display-4 fw-bold">Find Your Perfect Ride</h1>
                    <p className="lead">Thousands of Cars Waiting for You</p>
                    <Button 
                      as={Link} 
                      to="/category/all" 
                      variant="success" 
                      size="lg" 
                      className="me-3"
                    >
                      Browse All Cars
                    </Button>
                    <Button 
                      as={Link} 
                      to="/post-ad" 
                      variant="outline-light" 
                      size="lg"
                    >
                      Post Advertisement
                    </Button>
                  </Col>
                </Row>
              </Container>
            </div>
          </div>
        </Carousel.Item>
      </Carousel>

      {/* Search Section */}
      <div className="search-section">
        <Container>
          <Row className="justify-content-center">
            <Col md={8}>
              <Card className="p-4 shadow">
                <h4 className="text-center mb-4">Find Your Perfect Car</h4>
                <Form onSubmit={handleSearch}>
                  <Row>
                    <Col md={4}>
                      <Form.Control
                        type="text"
                        name="keyword"
                        value={searchData.keyword}
                        onChange={handleSearchChange}
                        placeholder="Keyword (car name, brand, model)"
                        className="mb-2"
                      />
                    </Col>
                    <Col md={3}>
                      <Form.Select
                        name="category"
                        value={searchData.category}
                        onChange={handleSearchChange}
                        className="mb-2"
                      >
                        <option value="">All Categories</option>
                        {categories.map(cat => (
                          <option key={cat._id} value={cat.name}>{cat.name}</option>
                        ))}
                      </Form.Select>
                    </Col>
                    <Col md={3}>
                      <Form.Select
                        name="cityArea"
                        value={searchData.cityArea}
                        onChange={handleSearchChange}
                        className="mb-2"
                      >
                        <option value="">All Cities</option>
                        <option value="Lahore">Lahore</option>
                        <option value="Karachi">Karachi</option>
                        <option value="Islamabad">Islamabad</option>
                        <option value="Rawalpindi">Rawalpindi</option>
                        <option value="Faisalabad">Faisalabad</option>
                      </Form.Select>
                    </Col>
                    <Col md={2}>
                      <Button 
                        type="submit"
                        variant="success" 
                        className="w-100"
                      >
                        Search
                      </Button>
                    </Col>
                  </Row>
                </Form>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Categories Section */}
      <Container className="my-5">
        <Row>
          <Col>
            <h2 className="text-center mb-5">Explore By Categories</h2>
            <Row>
              {categories.map(category => (
                <Col md={3} key={category._id} className="mb-4">
                  <Card className="category-card text-center h-100 shadow-sm">
                    <Card.Body className="d-flex flex-column">
                      <div className="mb-3" style={{ fontSize: '3rem' }}>
                        {getCarEmoji(category.name)}
                      </div>
                      <Card.Title className="flex-grow-0 fw-bold">{category.name}</Card.Title>
                      <Card.Text className="text-success fw-bold fs-4 flex-grow-0">
                        {(categoryCounts[category.name] || 0)} Cars
                      </Card.Text>
                      <div className="flex-grow-1"></div>
                      <Button 
                        as={Link} 
                        to={`/category/${category.name.toLowerCase()}`} 
                        variant="outline-success" 
                        className="mt-auto"
                      >
                        View All
                      </Button>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>
      </Container>

      {/* Latest Posts Section */}
      <Container className="my-5">
        <Row>
          <Col>
            <h2 className="text-center mb-5">Latest Postings</h2>
            {latestAds.length > 0 ? (
              <Row>
                {latestAds.map(ad => (
                  <Col md={6} key={ad._id} className="mb-4">
                    <Card className="h-100 shadow-sm">
                      <Card.Body>
                        <Card.Title>{ad.title}</Card.Title>
                        <Card.Text>{ad.description?.substring(0, 150)}...</Card.Text>
                        <div className="d-flex justify-content-between align-items-center">
                          <span className="h5 text-success">Rs. {ad.price?.toLocaleString()}</span>
                          <Button 
                            as={Link} 
                            to={`/car/${ad._id}`} 
                            variant="success"
                          >
                            More Details
                          </Button>
                        </div>
                        <div className="mt-2">
                          <small className="text-muted">
                            {ad.cityArea} • {ad.category}
                          </small>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            ) : (
              <div className="text-center py-4">
                <p className="text-muted">No advertisements posted yet.</p>
                <Button 
                  as={Link} 
                  to="/post-ad" 
                  variant="primary"
                >
                  Post First Advertisement
                </Button>
              </div>
            )}
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Home;