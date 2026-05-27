const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// Get all products (with search and filtering)
router.get('/', async (req, res) => {
  try {
    const { search, category, minPrice, maxPrice, inStock, sortBy } = req.query;
    
    let query = {};
    
    // Search by text index
    if (search) {
      query.$text = { $search: search };
    }
    
    // Filter by category
    if (category && category !== 'Wishlist') {
      const cat = category.toLowerCase();
      if (cat === 'mobiles') {
        query.category = { $regex: /^(mobiles|mobile accessories)$/i };
      } else if (cat === 'electronics') {
        query.category = { $regex: /^(electronics|wearables|home entertainment)$/i };
      } else {
        query.category = { $regex: new RegExp(`^${category}$`, 'i') };
      }
    }
    
    // Filter by price range
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    
    // Filter by stock
    if (inStock === 'true') {
      query.inStock = true;
    }
    
    // Build the query
    let mongooseQuery = Product.find(query);
    
    // Sorting
    if (sortBy === 'low-high') {
      mongooseQuery = mongooseQuery.sort({ price: 1 });
    } else if (sortBy === 'high-low') {
      mongooseQuery = mongooseQuery.sort({ price: -1 });
    } else if (sortBy === 'rating') {
      mongooseQuery = mongooseQuery.sort({ rating: -1 });
    } else if (search) {
      mongooseQuery = Product.find(query, { score: { $meta: 'textScore' } }).sort({ score: { $meta: 'textScore' } });
    }
    
    const products = await mongooseQuery;
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// Get single product
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create product (admin only)
router.post('/', async (req, res) => {
  const product = new Product(req.body);
  try {
    const newProduct = await product.save();
    res.status(201).json(newProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
