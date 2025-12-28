const mongoose = require('mongoose');

// Country Schema
const countrySchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  code: { type: String, required: true, unique: true }
}, { timestamps: true });

// Province Schema
const provinceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  country: { type: mongoose.Schema.Types.ObjectId, ref: 'Country', required: true }
}, { timestamps: true });

// City Schema
const citySchema = new mongoose.Schema({
  name: { type: String, required: true },
  province: { type: mongoose.Schema.Types.ObjectId, ref: 'Province', required: true }
}, { timestamps: true });

// CityArea Schema
const cityAreaSchema = new mongoose.Schema({
  name: { type: String, required: true },
  city: { type: mongoose.Schema.Types.ObjectId, ref: 'City', required: true }
}, { timestamps: true });

// Create compound indexes for uniqueness
provinceSchema.index({ name: 1, country: 1 }, { unique: true });
citySchema.index({ name: 1, province: 1 }, { unique: true });
cityAreaSchema.index({ name: 1, city: 1 }, { unique: true });

// Check if models already exist, if so use them, otherwise create new ones
const Country = mongoose.models.Country || mongoose.model('Country', countrySchema);
const Province = mongoose.models.Province || mongoose.model('Province', provinceSchema);
const City = mongoose.models.City || mongoose.model('City', citySchema);
const CityArea = mongoose.models.CityArea || mongoose.model('CityArea', cityAreaSchema);

module.exports = {
  Country,
  Province,
  City,
  CityArea
};

