const express = require('express');
const router = express.Router();
const Advertisement = require('../models/Advertisement');
const Category = require('../models/Category');
const multer = require('multer');
const path = require('path');
const auth = require('../middleware/auth');

// Set up multer disk storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname.replace(/\s+/g, '-'));
  },
});
const upload = multer({ storage });

// Get all advertisements, with optional filters (keyword, category, cityArea)
router.get('/', async (req, res) => {
  try {
    const { keyword, category, cityArea } = req.query;
    let filter = {};
    
    // Filter by category (case-insensitive)
    if (category) {
      filter.category = new RegExp(`^${category}$`, 'i');
    }
    
    // Filter by cityArea (case-insensitive)
    if (cityArea) {
      filter.cityArea = new RegExp(`^${cityArea}$`, 'i');
    }
    
    // Filter by keyword - search in title, description, and features
    if (keyword && keyword.trim()) {
      const keywordRegex = new RegExp(keyword.trim(), 'i');
      filter.$or = [
        { title: keywordRegex },
        { description: keywordRegex },
        { features: keywordRegex } // Matches any element in the features array
      ];
    }
    
    const advertisements = await Advertisement.find(filter).populate('postedBy', 'name email phone');
    res.json(advertisements);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get latest advertisements (must be before /:id route)
router.get('/latest', async (req, res) => {
  try {
    const advertisements = await Advertisement.find()
      .sort({ createdAt: -1 })
      .limit(4)
      .populate('postedBy', 'name email phone');
    res.json(advertisements);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get advertisements by category name (case-insensitive) - must be before /:id route
router.get('/category/:categoryName', async (req, res) => {
  try {
    const { categoryName } = req.params;
    const ads = await Advertisement.find({
      category: new RegExp(`^${categoryName}$`, 'i')
    }).populate('postedBy', 'name email phone');
    res.json(ads);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get user's own advertisements (protected route - must be before /:id route)
router.get('/my-ads', auth, async (req, res) => {
  try {
    const ads = await Advertisement.find({ postedBy: req.userId })
      .sort({ createdAt: -1 })
      .populate('postedBy', 'name email phone');
    res.json(ads);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update advertisement (protected route - only owner can update)
router.put('/:id', auth, upload.array('images', 8), async (req, res) => {
  try {
    const ad = await Advertisement.findById(req.params.id);
    
    if (!ad) {
      return res.status(404).json({ message: 'Advertisement not found' });
    }
    
    // Check if the authenticated user is the owner
    if (ad.postedBy.toString() !== req.userId.toString()) {
      return res.status(403).json({ message: 'You are not authorized to update this advertisement' });
    }
    
    const {
      title, description, price, category, type, country, province, city, cityArea,
      countryId, provinceId, cityId, cityAreaId, features, endDate
    } = req.body;
    
    // Handle features
    const featuresArr = features ? features.split(',').map(f => f.trim()) : [];
    
    // Handle images - if new images are uploaded, use them; otherwise keep existing
    let imageFiles = ad.images || [];
    if (req.files && req.files.length > 0) {
      imageFiles = req.files.map(f => f.filename);
    }
    
    // Update category count if category changed
    if (category && category !== ad.category) {
      // Decrement old category
      await Category.findOneAndUpdate(
        { name: ad.category },
        { $inc: { carCount: -1 } }
      );
      // Increment new category
      await Category.findOneAndUpdate(
        { name: category },
        { $inc: { carCount: 1 } }
      );
    }
    
    // Update the advertisement
    ad.title = title || ad.title;
    ad.description = description || ad.description;
    ad.price = price || ad.price;
    ad.category = category || ad.category;
    if (type !== undefined) ad.type = type || null;
    ad.country = country || ad.country || '';
    ad.province = province || ad.province || '';
    ad.city = city || ad.city || '';
    ad.cityArea = cityArea || ad.cityArea;
    ad.countryId = countryId || ad.countryId || null;
    ad.provinceId = provinceId || ad.provinceId || null;
    ad.cityId = cityId || ad.cityId || null;
    ad.cityAreaId = cityAreaId || ad.cityAreaId || null;
    ad.features = featuresArr.length > 0 ? featuresArr : ad.features;
    ad.images = imageFiles;
    if (endDate) ad.endDate = endDate;
    
    await ad.save();
    
    res.json(ad);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete advertisement (protected route - only owner can delete)
router.delete('/:id', auth, async (req, res) => {
  try {
    const ad = await Advertisement.findById(req.params.id);
    
    if (!ad) {
      return res.status(404).json({ message: 'Advertisement not found' });
    }
    
    // Check if the authenticated user is the owner
    if (ad.postedBy.toString() !== req.userId.toString()) {
      return res.status(403).json({ message: 'You are not authorized to delete this advertisement' });
    }
    
    // Decrement category count
    await Category.findOneAndUpdate(
      { name: ad.category },
      { $inc: { carCount: -1 } }
    );
    
    // Delete the advertisement
    await Advertisement.findByIdAndDelete(req.params.id);
    
    res.json({ message: 'Advertisement deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get advertisement by ID (must be last to catch all other routes)
router.get('/:id', async (req, res) => {
  try {
    const ad = await Advertisement.findById(req.params.id).populate('postedBy', 'name email phone');
    if (!ad) return res.status(404).json({ message: 'Advertisement not found' });
    res.json(ad);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create new advertisement with images (protected route - requires authentication)
router.post('/', auth, upload.array('images', 8), async (req, res) => {
  try {
    // req.body fields come as strings (from form-data)
    const {
      title, description, price, category, type, country, province, city, cityArea,
      countryId, provinceId, cityId, cityAreaId, features, endDate
    } = req.body;
    // features string -> array
    const featuresArr = features ? features.split(',').map(f => f.trim()) : [];
    // Grab file urls/paths
    const imageFiles = req.files ? req.files.map(f => f.filename) : [];

    // Use userId from authenticated token instead of req.body.postedBy
    const advertisement = new Advertisement({
      title,
      description,
      price,
      category,
      type: type || null,
      country: country || '',
      province: province || '',
      city: city || '',
      cityArea: cityArea || '',
      countryId: countryId || null,
      provinceId: provinceId || null,
      cityId: cityId || null,
      cityAreaId: cityAreaId || null,
      features: featuresArr,
      images: imageFiles,
      postedBy: req.userId, // Use authenticated user ID
      endDate: endDate || null
    });
    await advertisement.save();
    // Update category count
    await Category.findOneAndUpdate(
      { name: category },
      { $inc: { carCount: 1 } }
    );
    res.status(201).json(advertisement);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;