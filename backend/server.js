const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// Import routes
const advertisementRoutes = require('./routes/advertisements');
const categoryRoutes = require('./routes/categories');
const userRoutes = require('./routes/users');
const locationRoutes = require('./routes/locations');
const contactRoutes = require('./routes/contact'); // <-- added contact route

// Import models for initialization
const Category = require('./models/Category');
const Advertisement = require('./models/Advertisement');
const { Country, Province, City, CityArea } = require('./models/Location');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// Routes
app.use('/api/advertisements', advertisementRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/users', userRoutes);
app.use('/api/locations', locationRoutes);
app.use('/api/contact', contactRoutes); // <-- mounted contact route

// Basic route
app.get('/', (req, res) => {
  res.json({ 
    message: 'PakClassified API is working!',
    endpoints: {
      categories: '/api/categories',
      advertisements: '/api/advertisements',
      users: '/api/users',
      sampleData: '/api/sample-ads (POST)',
      contact: '/api/contact (POST)'
    }
  });
});

// Temporary route to add sample advertisements (remove in production)
app.post('/api/sample-ads', async (req, res) => {
  try {
    // Clear existing advertisements first
    await Advertisement.deleteMany({});
    
    const sampleAds = [
      {
        title: 'Ford Mustang Convertible',
        description: 'The Ford Mustang Convertible is a classic American muscle car that offers a blend of power, style, and open-air freedom. With its bold design and powerful engine options, the Mustang Convertible delivers an exhilarating driving experience.',
        price: 4500000,
        category: 'Convertible',
        cityArea: 'Gulberg',
        features: ['5.0L V8 engine', 'Convertible top', 'Leather seats', '12-inch digital cluster'],
        images: ['mustang.jpg'],
        postedBy: new mongoose.Types.ObjectId() // Temporary user ID
      },
      {
        title: 'Toyota Corolla Altis',
        description: 'Reliable and fuel-efficient sedan perfect for city driving with excellent resale value. Well maintained with complete service history.',
        price: 2800000,
        category: 'Sedan',
        cityArea: 'DHA',
        features: ['1.8L Engine', 'Air Conditioning', 'Power Steering', 'Touchscreen Display'],
        images: ['corolla.jpg'],
        postedBy: new mongoose.Types.ObjectId()
      },
      {
        title: 'Honda Civic RS',
        description: 'Sporty and stylish sedan with advanced features and excellent performance. Loaded with modern technology and safety features.',
        price: 5200000,
        category: 'Sedan',
        cityArea: 'Bahria Town',
        features: ['1.5L Turbo', 'Sunroof', 'LED Headlights', 'Lane Assist'],
        images: ['civic.jpg'],
        postedBy: new mongoose.Types.ObjectId()
      },
      {
        title: 'Toyota Land Cruiser',
        description: 'Luxurious SUV with powerful performance and premium comfort features. Perfect for both city and off-road driving.',
        price: 12500000,
        category: 'SUV',
        cityArea: 'Clifton',
        features: ['4.5L V8', '4WD', 'Leather Interior', 'Advanced Safety'],
        images: ['landcruiser.jpg'],
        postedBy: new mongoose.Types.ObjectId()
      },
      {
        title: 'Mercedes-Benz C-Class',
        description: 'Elegant and sophisticated luxury sedan with premium features and superior driving dynamics.',
        price: 8500000,
        category: 'Sedan',
        cityArea: 'Defence',
        features: ['2.0L Turbo', 'Panoramic Sunroof', 'MBUX System', 'Premium Sound'],
        images: ['mercedes.jpg'],
        postedBy: new mongoose.Types.ObjectId()
      },
      {
        title: 'BMW X5',
        description: 'Luxury SUV combining sporty performance with premium comfort and advanced technology.',
        price: 11500000,
        category: 'SUV',
        cityArea: 'Gulshan',
        features: ['3.0L I6', 'xDrive AWD', 'Heated Seats', 'Head-up Display'],
        images: ['bmw.jpg'],
        postedBy: new mongoose.Types.ObjectId()
      }
    ];

    await Advertisement.insertMany(sampleAds);
    res.json({ 
      message: 'Sample advertisements added successfully', 
      count: sampleAds.length,
      ads: sampleAds 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Database connection with initialization
mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/pakclassified')
  .then(() => {
    console.log('✅ MongoDB Connected Successfully');
    initializeDatabase();
  })
  .catch(err => {
    console.log('❌ MongoDB Connection Error:', err);
  });

// Initialize database with sample data
async function initializeDatabase() {
  try {
    // Check if categories already exist
    const categoryCount = await Category.countDocuments();
    if (categoryCount === 0) {
      console.log('📝 Adding sample categories to database...');
      
      const categories = [
        { name: 'SUV', carCount: 11 },
        { name: 'Sedan', carCount: 14 },
        { name: 'Crossover', carCount: 14 },
        { name: 'Hatchback', carCount: 10 },
        { name: 'Wagon', carCount: 12 },
        { name: 'Sports', carCount: 1 },
        { name: 'Hybrid', carCount: 12 },
        { name: 'Convertible', carCount: 11 }
      ];
      
      await Category.insertMany(categories);
      console.log('✅ Sample categories added successfully');
    }

    // Initialize locations (Pakistan)
    await initializeLocations();

    console.log('📊 Database initialized and ready');
  } catch (error) {
    console.log('❌ Error initializing database:', error);
  }
}

// Initialize location data for Pakistan
async function initializeLocations() {
  try {
    // Check if countries already exist
    const countryCount = await Country.countDocuments();
    if (countryCount === 0) {
      console.log('📝 Adding location data to database...');
      
      // Create Pakistan
      const pakistan = await Country.create({ name: 'Pakistan', code: 'PK' });
      
      // Create Provinces
      const punjab = await Province.create({ name: 'Punjab', country: pakistan._id });
      const sindh = await Province.create({ name: 'Sindh', country: pakistan._id });
      const kpk = await Province.create({ name: 'Khyber Pakhtunkhwa', country: pakistan._id });
      const balochistan = await Province.create({ name: 'Balochistan', country: pakistan._id });
      const gilgit = await Province.create({ name: 'Gilgit-Baltistan', country: pakistan._id });
      const ajk = await Province.create({ name: 'Azad Jammu and Kashmir', country: pakistan._id });
      
      // Create Cities in Punjab
      const lahore = await City.create({ name: 'Lahore', province: punjab._id });
      const rawalpindi = await City.create({ name: 'Rawalpindi', province: punjab._id });
      const faisalabad = await City.create({ name: 'Faisalabad', province: punjab._id });
      const multan = await City.create({ name: 'Multan', province: punjab._id });
      const gujranwala = await City.create({ name: 'Gujranwala', province: punjab._id });
      
      // Create Cities in Sindh
      const karachi = await City.create({ name: 'Karachi', province: sindh._id });
      const hyderabad = await City.create({ name: 'Hyderabad', province: sindh._id });
      
      // Create Cities in KPK
      const peshawar = await City.create({ name: 'Peshawar', province: kpk._id });
      const abbottabad = await City.create({ name: 'Abbottabad', province: kpk._id });
      
      // Create Cities in Balochistan
      const quetta = await City.create({ name: 'Quetta', province: balochistan._id });
      
      // Create Cities in Gilgit-Baltistan
      const gilgitCity = await City.create({ name: 'Gilgit', province: gilgit._id });
      
      // Create City Areas for Lahore
      await CityArea.insertMany([
        { name: 'Gulberg', city: lahore._id },
        { name: 'DHA', city: lahore._id },
        { name: 'Bahria Town', city: lahore._id },
        { name: 'Model Town', city: lahore._id },
        { name: 'Johar Town', city: lahore._id },
        { name: 'Ferozepur Road', city: lahore._id }
      ]);
      
      // Create City Areas for Karachi
      await CityArea.insertMany([
        { name: 'Clifton', city: karachi._id },
        { name: 'Defence', city: karachi._id },
        { name: 'Gulshan', city: karachi._id },
        { name: 'DHA', city: karachi._id },
        { name: 'PECHS', city: karachi._id },
        { name: 'Korangi', city: karachi._id }
      ]);
      
      // Create City Areas for Islamabad
      const islamabad = await City.create({ name: 'Islamabad', province: punjab._id });
      await CityArea.insertMany([
        { name: 'F-7', city: islamabad._id },
        { name: 'F-8', city: islamabad._id },
        { name: 'G-11', city: islamabad._id },
        { name: 'I-8', city: islamabad._id },
        { name: 'Blue Area', city: islamabad._id }
      ]);
      
      // Create City Areas for Rawalpindi
      await CityArea.insertMany([
        { name: 'Cantt', city: rawalpindi._id },
        { name: 'Saddar', city: rawalpindi._id },
        { name: 'Chaklala', city: rawalpindi._id }
      ]);
      
      console.log('✅ Location data added successfully');
    }
  } catch (error) {
    console.log('❌ Error initializing locations:', error);
  }
}

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📍 API Base URL: http://localhost:${PORT}`);
  console.log(`📚 Available endpoints:`);
  console.log(`   - http://localhost:${PORT}/api/categories`);
  console.log(`   - http://localhost:${PORT}/api/advertisements`);
  console.log(`   - http://localhost:${PORT}/api/users`);
  console.log(`   - http://localhost:${PORT}/api/sample-ads (POST - Add sample data)`);
  console.log(`   - http://localhost:${PORT}/api/contact (POST - Send contact email)`);
});
