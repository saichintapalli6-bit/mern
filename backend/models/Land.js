// models/Land.js
const mongoose = require('mongoose');

const landSchema = new mongoose.Schema({
  landId: { type: String, required: true, unique: true, trim: true },
  location: { type: String, required: true, trim: true },
  ownerName: { type: String, required: true, trim: true },
  area: { type: Number, required: true, min: 1 },
  price: { type: Number, required: true, min: 0 },
  status: { type: String, enum: ['Available', 'Sold', 'Under Negotiation'], default: 'Available' },
  description: { type: String, trim: true },
  latitude: Number,
  longitude: Number,
  contact: {
    email: { type: String, match: /^\S+@\S+\.\S+$/ },
    phone: String
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

landSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Land', landSchema);
