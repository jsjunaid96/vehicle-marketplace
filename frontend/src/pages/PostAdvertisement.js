import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Modal } from 'react-bootstrap';
import axios from 'axios';
import { useNavigate, useSearchParams } from 'react-router-dom';

const PostAdvertisement = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editId = searchParams.get('edit');
  const isEditMode = !!editId;
  const [showModal, setShowModal] = useState(true);
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [features, setFeatures] = useState('');
  const [endDate, setEndDate] = useState('');
  const [category, setCategory] = useState('');
  const [type, setType] = useState('');
  const [images, setImages] = useState([]); // Actual File objects
  const [existingImages, setExistingImages] = useState([]); // Existing image filenames
  const [loading, setLoading] = useState(false);
  const [loadingAd, setLoadingAd] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [locationError, setLocationError] = useState('');
  
  // Location states
  const [provinces, setProvinces] = useState([]);
  const [cities, setCities] = useState([]);
  const [cityAreas, setCityAreas] = useState([]);
  const [selectedProvince, setSelectedProvince] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedCityArea, setSelectedCityArea] = useState('');
  const [provinceName, setProvinceName] = useState('');
  const [cityName, setCityName] = useState('');
  const [cityAreaName, setCityAreaName] = useState('');
  const [loadingLocations, setLoadingLocations] = useState({
    provinces: false,
    cities: false,
    cityAreas: false
  });

  // Check authentication on component mount and load ad data if editing
  useEffect(() => {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    
    if (!token || !user) {
      // Redirect to login if not authenticated
      navigate('/login');
      return;
    }
    
    // Fetch provinces of Pakistan directly on mount
    fetchProvinces();
    
    // If editing, load the advertisement data
    if (isEditMode && editId) {
      loadAdvertisement(editId);
    }
  }, [navigate, isEditMode, editId]);
  
  // Load advertisement data for editing
  const loadAdvertisement = async (adId) => {
    setLoadingAd(true);
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`http://localhost:5000/api/advertisements/${adId}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const ad = response.data;
      
      // Pre-fill form fields
      setTitle(ad.title || '');
      setPrice(ad.price || '');
      setDescription(ad.description || '');
      setFeatures(ad.features ? ad.features.join(', ') : '');
      setEndDate(ad.endDate ? new Date(ad.endDate).toISOString().split('T')[0] : '');
      setCategory(ad.category || '');
      setType(ad.type || '');
      setExistingImages(ad.images || []);
      
      // Pre-fill location fields if they exist
      // Load provinces first
      await fetchProvinces();
      if (ad.provinceId) {
        setSelectedProvince(ad.provinceId);
        setProvinceName(ad.province || '');
        await fetchCities(ad.provinceId);
      }
      if (ad.cityId) {
        setSelectedCity(ad.cityId);
        setCityName(ad.city || '');
        await fetchCityAreas(ad.cityId);
      }
      if (ad.cityAreaId) {
        setSelectedCityArea(ad.cityAreaId);
        setCityAreaName(ad.cityArea || '');
      }
    } catch (err) {
      setError('Failed to load advertisement data');
      console.error('Error loading advertisement:', err);
    } finally {
      setLoadingAd(false);
    }
  };

  // Fetch provinces of Pakistan directly
  const fetchProvinces = async () => {
    try {
      setLoadingLocations(prev => ({ ...prev, provinces: true }));
      const response = await axios.get('http://localhost:5000/api/locations/provinces');
      console.log('Provinces loaded:', response.data);
      setProvinces(response.data);
      // Reset dependent selections
      setSelectedProvince('');
      setSelectedCity('');
      setSelectedCityArea('');
      setCities([]);
      setCityAreas([]);
      if (response.data.length === 0) {
        setLocationError('No provinces found. Please ensure the backend server has initialized location data.');
      } else {
        setLocationError(''); // Clear error on success
      }
    } catch (err) {
      console.error('Error fetching provinces:', err);
      setLocationError(`Failed to load provinces: ${err.response?.data?.error || err.message}. Please check if the backend server is running.`);
    } finally {
      setLoadingLocations(prev => ({ ...prev, provinces: false }));
    }
  };

  // Fetch cities when province is selected
  const fetchCities = async (provinceId) => {
    if (!provinceId) {
      setCities([]);
      setCityAreas([]);
      return;
    }
    try {
      setLoadingLocations(prev => ({ ...prev, cities: true }));
      const response = await axios.get(`http://localhost:5000/api/locations/cities/${provinceId}`);
      console.log('Cities loaded:', response.data);
      setCities(response.data);
      // Reset dependent selections
      setSelectedCity('');
      setSelectedCityArea('');
      setCityAreas([]);
    } catch (err) {
      console.error('Error fetching cities:', err);
      setLocationError(`Failed to load cities: ${err.response?.data?.error || err.message}`);
    } finally {
      setLoadingLocations(prev => ({ ...prev, cities: false }));
    }
  };

  // Fetch city areas when city is selected
  const fetchCityAreas = async (cityId) => {
    if (!cityId) {
      setCityAreas([]);
      return;
    }
    try {
      setLoadingLocations(prev => ({ ...prev, cityAreas: true }));
      const response = await axios.get(`http://localhost:5000/api/locations/city-areas/${cityId}`);
      console.log('City areas loaded:', response.data);
      setCityAreas(response.data);
      setSelectedCityArea('');
    } catch (err) {
      console.error('Error fetching city areas:', err);
      setLocationError(`Failed to load city areas: ${err.response?.data?.error || err.message}`);
    } finally {
      setLoadingLocations(prev => ({ ...prev, cityAreas: false }));
    }
  };

  // Handle province selection
  const handleProvinceChange = (e) => {
    const provinceId = e.target.value;
    const province = provinces.find(p => p._id === provinceId);
    setSelectedProvince(provinceId);
    setProvinceName(province ? province.name : '');
    fetchCities(provinceId);
  };

  // Handle city selection
  const handleCityChange = (e) => {
    const cityId = e.target.value;
    const city = cities.find(c => c._id === cityId);
    setSelectedCity(cityId);
    setCityName(city ? city.name : '');
    fetchCityAreas(cityId);
  };

  // Handle city area selection
  const handleCityAreaChange = (e) => {
    const cityAreaId = e.target.value;
    const cityArea = cityAreas.find(ca => ca._id === cityAreaId);
    setSelectedCityArea(cityAreaId);
    setCityAreaName(cityArea ? cityArea.name : '');
  };

  const handleFileChange = (e) => {
    setImages(Array.from(e.target.files));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccessMsg('');
    
    // Validate location fields
    if (!selectedProvince || !selectedCity || !selectedCityArea) {
      setError('Please select all location fields (Province, City, and City Area).');
      setLoading(false);
      return;
    }
    
    try {
      const token = localStorage.getItem('token');
      const user = localStorage.getItem('user');
      
      if (!token || !user) {
        setError('You must be logged in to post an advertisement.');
        setLoading(false);
        navigate('/login');
        return;
      }

      const formData = new FormData();
      formData.append('title', title);
      formData.append('price', price);
      formData.append('description', description);
      formData.append('features', features);
      formData.append('endDate', endDate);
      formData.append('category', category);
      formData.append('type', type);
      // Location fields
      formData.append('country', 'Pakistan'); // Always Pakistan
      formData.append('province', provinceName);
      formData.append('city', cityName);
      formData.append('cityArea', cityAreaName);
      formData.append('countryId', ''); // Not needed since we're only using Pakistan
      formData.append('provinceId', selectedProvince);
      formData.append('cityId', selectedCity);
      formData.append('cityAreaId', selectedCityArea);
      // Don't send postedBy - backend will use authenticated user ID from token
      images.forEach((img) => formData.append('images', img));
      
      if (isEditMode) {
        // Update existing advertisement
        await axios.put(`http://localhost:5000/api/advertisements/${editId}`, formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
            'Authorization': `Bearer ${token}`
          }
        });
        setSuccessMsg('Advertisement updated successfully!');
        setTimeout(() => navigate('/profile'), 2000);
      } else {
        // Create new advertisement
        await axios.post('http://localhost:5000/api/advertisements', formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
            'Authorization': `Bearer ${token}`
          }
        });
        setSuccessMsg('Advertisement posted successfully!');
        // Reset all form fields
        setTitle(''); setPrice(''); setDescription(''); setFeatures(''); setEndDate(''); setCategory(''); setType(''); setImages([]);
        setSelectedProvince(''); setSelectedCity(''); setSelectedCityArea('');
        setProvinceName(''); setCityName(''); setCityAreaName('');
        setCities([]); setCityAreas([]);
      }
    } catch (err) {
      if (err.response?.status === 401) {
        setError('Session expired. Please login again.');
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setTimeout(() => navigate('/login'), 2000);
      } else {
        setError(err.response?.data?.message || err.response?.data?.error || (isEditMode ? 'Failed to update advertisement' : 'Failed to post advertisement'));
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Modal show={showModal} onHide={() => {
        setShowModal(false);
        if (isEditMode) navigate('/profile');
      }} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{isEditMode ? 'Edit Advertisement' : 'Post New Advertisement'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {loadingAd && (
            <div className="text-center mb-3">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="mt-2">Loading advertisement data...</p>
            </div>
          )}
          <Form onSubmit={handleSubmit} encType="multipart/form-data">
            <Form.Group className="mb-3">
              <Form.Label>Car Name</Form.Label>
              <Form.Control type="text" placeholder="e.g., Toyota Corolla" value={title} onChange={e => setTitle(e.target.value)} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Price (Rs.)</Form.Label>
              <Form.Control type="number" placeholder="e.g., 2500000" value={price} onChange={e => setPrice(e.target.value)} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control as="textarea" rows={3} placeholder="Describe the car features, condition, etc." value={description} onChange={e => setDescription(e.target.value)} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Features (comma separated)</Form.Label>
              <Form.Control type="text" placeholder="e.g., Air Conditioning, Power Steering, Sunroof" value={features} onChange={e => setFeatures(e.target.value)} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>End Date</Form.Label>
              <Form.Control type="date" value={endDate} onChange={e => setEndDate(e.target.value)} />
            </Form.Group>
            
            {/* Location Fields - Sequential Dropdowns */}
            <h5 className="mb-3">Location</h5>
            {locationError && (
              <div className="alert alert-warning mb-3" role="alert">
                {locationError}
              </div>
            )}
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Province *</Form.Label>
                  <Form.Select 
                    value={selectedProvince} 
                    onChange={handleProvinceChange} 
                    required
                    disabled={loadingLocations.provinces}
                  >
                    <option value="">{loadingLocations.provinces ? 'Loading...' : provinces.length === 0 ? 'No provinces found' : 'Select Province'}</option>
                    {provinces.map(province => (
                      <option key={province._id} value={province._id}>{province.name}</option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>City *</Form.Label>
                  <Form.Select 
                    value={selectedCity} 
                    onChange={handleCityChange} 
                    required
                    disabled={!selectedProvince || loadingLocations.cities}
                  >
                    <option value="">{loadingLocations.cities ? 'Loading...' : cities.length === 0 && selectedProvince ? 'No cities found' : 'Select City'}</option>
                    {cities.map(city => (
                      <option key={city._id} value={city._id}>{city.name}</option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>City Area *</Form.Label>
                  <Form.Select 
                    value={selectedCityArea} 
                    onChange={handleCityAreaChange} 
                    required
                    disabled={!selectedCity || loadingLocations.cityAreas}
                  >
                    <option value="">{loadingLocations.cityAreas ? 'Loading...' : cityAreas.length === 0 && selectedCity ? 'No city areas found' : 'Select City Area'}</option>
                    {cityAreas.map(cityArea => (
                      <option key={cityArea._id} value={cityArea._id}>{cityArea.name}</option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Category</Form.Label>
                  <Form.Select value={category} onChange={e => setCategory(e.target.value)} required>
                    <option value="">Select Category</option>
                    <option>SUV</option>
                    <option>Sedan</option>
                    <option>Crossover</option>
                    <option>Hatchback</option>
                    <option>Wagon</option>
                    <option>Sports</option>
                    <option>Hybrid</option>
                    <option>Convertible</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Type</Form.Label>
                  <Form.Select value={type} onChange={e => setType(e.target.value)}>
                    <option value="">Select Type</option>
                    <option value="FWD">FWD</option>
                    <option value="RWD">RWD</option>
                    <option value="AWD">AWD</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Car Images</Form.Label>
                  <Form.Control type="file" multiple onChange={handleFileChange} />
                  {isEditMode && existingImages.length > 0 && (
                    <div className="mt-2">
                      <small className="text-muted">Current images:</small>
                      <div className="d-flex flex-wrap gap-2 mt-1">
                        {existingImages.map((img, idx) => (
                          <img 
                            key={idx} 
                            src={`http://localhost:5000/uploads/${img}`} 
                            alt={`Current ${idx + 1}`}
                            style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '4px' }}
                          />
                        ))}
                      </div>
                      <small className="text-muted d-block mt-1">Upload new images to replace existing ones</small>
                    </div>
                  )}
                </Form.Group>
              </Col>
            </Row>
            {error && (<div className="text-danger mb-3">{error}</div>)}
            {successMsg && (<div className="text-success mb-3">{successMsg}</div>)}
            <Button variant="success" className="w-100" type="submit" disabled={loading || loadingAd}>
              {loading ? (isEditMode ? 'Updating...' : 'Posting...') : (isEditMode ? 'Update Advertisement' : 'Post Advertisement')}
            </Button>
          </Form>
        </Modal.Body>
      </Modal>

      <Container className="my-5">
        <Row className="justify-content-center">
          <Col md={8}>
            <Card>
              <Card.Body>
                <h2 className="text-center mb-4">Post New Advertisement</h2>
                <Form>
                  {/* Same form as above */}
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default PostAdvertisement;