const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  price: { type: Number, required: true },
  originalPrice: Number,
  category: String,
  image: String,
  rating: { type: Number, default: 0 },
  reviews: Number,
  inStock: { type: Boolean, default: true },
  quantity: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

productSchema.index({ name: 'text', description: 'text', category: 'text' });

module.exports = mongoose.model('Product', productSchema);
