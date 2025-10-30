const express = require('express');
const router = express.Router();
const { fetchPexelsCartImages } = require('../utils/pexelsAPI');

// @route   GET /api/pexels/cart-images
// @desc    Fetch jewelry images from Pexels for cart items
// @access  Public
router.get('/cart-images', async (req, res) => {
  try {
    const { category = 'default', count = 8 } = req.query;
    
    const imageCount = Math.min(Math.max(parseInt(count) || 8, 1), 20);
    
    console.log(`📸 Fetching ${imageCount} Pexels images for category: "${category}"`);
    
    const images = await fetchPexelsCartImages(category, imageCount);
    
    res.json({
      success: true,
      count: images.length,
      category: category,
      source: 'Pexels',
      images: images
    });
  } catch (error) {
    console.error('Pexels Cart Images API Error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching cart images from Pexels',
      error: error.message
    });
  }
});

// @route   GET /api/pexels/categories
// @desc    Get available jewelry categories
// @access  Public
router.get('/categories', (req, res) => {
  res.json({
    success: true,
    categories: [
      { value: 'Rings', label: 'Rings', query: 'diamond ring' },
      { value: 'Necklaces', label: 'Necklaces', query: 'gold necklace' },
      { value: 'Earrings', label: 'Earrings', query: 'diamond earrings' },
      { value: 'Bracelets', label: 'Bracelets', query: 'gold bracelet' },
      { value: 'default', label: 'Mixed Jewelry', query: 'luxury jewelry' }
    ]
  });
});

module.exports = router;
