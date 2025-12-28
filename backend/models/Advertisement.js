const mongoose = require('mongoose');

const advertisementSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, required: true },
  type: { type: String, enum: ['FWD', 'RWD', 'AWD'], required: false }, // Drive type
  // New hierarchical location fields
  country: { type: String },
  province: { type: String },
  city: { type: String },
  cityArea: { type: String, required: true }, // Keep for backward compatibility and as final selection
  // Location references (optional, for future use)
  countryId: { type: mongoose.Schema.Types.ObjectId, ref: 'Country' },
  provinceId: { type: mongoose.Schema.Types.ObjectId, ref: 'Province' },
  cityId: { type: mongoose.Schema.Types.ObjectId, ref: 'City' },
  cityAreaId: { type: mongoose.Schema.Types.ObjectId, ref: 'CityArea' },
  features: [{ type: String }],
  images: [{ type: String }],
  postedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  endDate: { type: Date }
}, { timestamps: true });

module.exports = mongoose.model('Advertisement', advertisementSchema);