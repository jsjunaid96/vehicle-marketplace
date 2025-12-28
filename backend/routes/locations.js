const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const { Country, Province, City, CityArea } = require('../models/Location');

// Test endpoint
router.get('/test', (req, res) => {
  res.json({ message: 'Location routes are working!', timestamp: new Date() });
});

// Get all countries
router.get('/countries', async (req, res) => {
  try {
    const countries = await Country.find().sort({ name: 1 });
    console.log(`Found ${countries.length} countries`);
    res.json(countries);
  } catch (error) {
    console.error('Error fetching countries:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get all provinces of Pakistan (direct endpoint)
router.get('/provinces', async (req, res) => {
  try {
    const pakistan = await Country.findOne({ name: 'Pakistan' });
    if (!pakistan) {
      return res.status(404).json({ error: 'Pakistan not found in database' });
    }
    const provinces = await Province.find({ country: pakistan._id }).sort({ name: 1 });
    console.log(`Found ${provinces.length} provinces for Pakistan`);
    res.json(provinces);
  } catch (error) {
    console.error('Error fetching provinces:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get provinces by country
router.get('/provinces/:countryId', async (req, res) => {
  try {
    const countryId = req.params.countryId;
    
    // Validate ObjectId format
    if (!mongoose.Types.ObjectId.isValid(countryId)) {
      return res.status(400).json({ error: 'Invalid country ID format' });
    }
    
    const provinces = await Province.find({ country: countryId }).sort({ name: 1 });
    console.log(`Found ${provinces.length} provinces for country ${countryId}`);
    res.json(provinces);
  } catch (error) {
    console.error('Error fetching provinces:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get cities by province
router.get('/cities/:provinceId', async (req, res) => {
  try {
    const provinceId = req.params.provinceId;
    
    // Validate ObjectId format
    if (!mongoose.Types.ObjectId.isValid(provinceId)) {
      return res.status(400).json({ error: 'Invalid province ID format' });
    }
    
    const cities = await City.find({ province: provinceId }).sort({ name: 1 });
    console.log(`Found ${cities.length} cities for province ${provinceId}`);
    res.json(cities);
  } catch (error) {
    console.error('Error fetching cities:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get city areas by city
router.get('/city-areas/:cityId', async (req, res) => {
  try {
    const cityId = req.params.cityId;
    
    // Validate ObjectId format
    if (!mongoose.Types.ObjectId.isValid(cityId)) {
      return res.status(400).json({ error: 'Invalid city ID format' });
    }
    
    const cityAreas = await CityArea.find({ city: cityId }).sort({ name: 1 });
    console.log(`Found ${cityAreas.length} city areas for city ${cityId}`);
    res.json(cityAreas);
  } catch (error) {
    console.error('Error fetching city areas:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

