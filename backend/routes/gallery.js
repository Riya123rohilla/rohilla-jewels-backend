const express = require('express');
const router = express.Router();
const { fetchGalleryImages } = require('../utils/unsplashAPI');

// @route   GET /api/gallery/images
// @desc    Fetch jewelry images from Unsplash API for gallery display
// @access  Public
router.get('/images', async (req, res) => {
  try {
    const { query = 'gold jewelry', count = 12 } = req.query;
    
    // Validate count parameter
    const imageCount = Math.min(Math.max(parseInt(count) || 12, 1), 30);
    
    console.log(`📸 Fetching ${imageCount} images for query: "${query}"`);
    
    // Fetch images from Unsplash API
    const images = await fetchGalleryImages(query, imageCount);
    
    res.json({
      success: true,
      count: images.length,
      query: query,
      images: images
    });
  } catch (error) {
    console.error('Gallery API Error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching gallery images',
      error: error.message
    });
  }
});

// @route   GET /api/gallery/queries
// @desc    Get available search queries for jewelry
// @access  Public
router.get('/queries', (req, res) => {
  res.json({
    success: true,
    queries: [
      { value: 'gold jewelry', label: 'Gold Jewelry', description: 'Luxurious gold pieces' },
      { value: 'diamond jewelry', label: 'Diamond Jewelry', description: 'Stunning diamond collections' },
      { value: 'luxury jewelry', label: 'Luxury Collection', description: 'Premium luxury items' },
      { value: 'silver jewelry', label: 'Silver Jewelry', description: 'Elegant silver designs' },
      { value: 'pearl jewelry', label: 'Pearl Jewelry', description: 'Classic pearl pieces' },
      { value: 'gemstone jewelry', label: 'Gemstone Jewelry', description: 'Colorful gemstone collections' }
    ]
  });
});

module.exports = router;
