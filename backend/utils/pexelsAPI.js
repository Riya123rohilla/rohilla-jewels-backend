const axios = require('axios');

// High-quality fallback jewelry images from Pexels
const PEXELS_FALLBACK_IMAGES = [
  'https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/1490908/pexels-photo-1490908.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/1191531/pexels-photo-1191531.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/1232931/pexels-photo-1232931.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/1356598/pexels-photo-1356598.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/1458768/pexels-photo-1458768.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/265906/pexels-photo-265906.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/1395306/pexels-photo-1395306.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/1460838/pexels-photo-1460838.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/1413420/pexels-photo-1413420.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/1927384/pexels-photo-1927384.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/1472783/pexels-photo-1472783.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/1395964/pexels-photo-1395964.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/1416838/pexels-photo-1416838.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/1121123/pexels-photo-1121123.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/1191536/pexels-photo-1191536.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/1601773/pexels-photo-1601773.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/1437537/pexels-photo-1437537.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=600'
];

// Fetch jewelry images from Pexels API
const fetchPexelsImages = async (query = 'jewelry', count = 5) => {
  try {
    // Check if Pexels API key is configured
    if (!process.env.PEXELS_API_KEY) {
      console.warn('⚠️  PEXELS_API_KEY not configured. Using fallback images.');
      return getRandomPexelsFallbackImages(count);
    }

    const response = await axios.get('https://api.pexels.com/v1/search', {
      params: {
        query: query,
        per_page: count,
        orientation: 'square'
      },
      headers: {
        Authorization: process.env.PEXELS_API_KEY
      },
      timeout: 5000 // 5 second timeout
    });

    if (response.data.photos && response.data.photos.length > 0) {
      return response.data.photos.map(photo => ({
        url: photo.src.medium,
        photographer: photo.photographer,
        photographerUrl: photo.photographer_url
      }));
    }
    
    return getRandomPexelsFallbackImages(count);
  } catch (error) {
    if (error.response) {
      console.error('Pexels API Error:', error.response.status, error.response.data);
    } else if (error.request) {
      console.error('Pexels API Request Error: No response received');
    } else {
      console.error('Pexels API Error:', error.message);
    }
    
    // Return fallback images if API fails
    return getRandomPexelsFallbackImages(count);
  }
};

// Get random fallback images from Pexels
const getRandomPexelsFallbackImages = (count) => {
  const shuffled = [...PEXELS_FALLBACK_IMAGES].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, Math.min(count, PEXELS_FALLBACK_IMAGES.length)).map(url => ({
    url,
    photographer: 'Pexels',
    photographerUrl: 'https://pexels.com'
  }));
};

// Fetch images by jewelry category
const fetchPexelsImagesByCategory = async (category, count = 5) => {
  const categoryQueries = {
    'Rings': 'gold ring jewelry',
    'Necklaces': 'gold necklace jewelry',
    'Earrings': 'earrings jewelry',
    'Bracelets': 'bracelet jewelry',
    'Pendant': 'pendant jewelry'
  };

  const query = categoryQueries[category] || 'jewelry';
  return fetchPexelsImages(query, count);
};

// Fetch images for cart items with full details
const fetchPexelsCartImages = async (category, count = 8) => {
  try {
    if (!process.env.PEXELS_API_KEY) {
      console.warn('⚠️  PEXELS_API_KEY not configured. Using fallback images.');
      return getRandomPexelsFallbackImages(count);
    }

    const categoryQuery = {
      'Rings': 'diamond ring',
      'Necklaces': 'gold necklace',
      'Earrings': 'diamond earrings',
      'Bracelets': 'gold bracelet',
      'default': 'luxury jewelry'
    };

    const query = categoryQuery[category] || categoryQuery['default'];

    const response = await axios.get('https://api.pexels.com/v1/search', {
      params: {
        query: query,
        per_page: count,
        orientation: 'square'
      },
      headers: {
        Authorization: process.env.PEXELS_API_KEY
      },
      timeout: 5000
    });

    if (response.data.photos && response.data.photos.length > 0) {
      return response.data.photos.map(photo => ({
        url: photo.src.medium,
        thumbnail: photo.src.small,
        photographer: photo.photographer,
        photographerUrl: photo.photographer_url
      }));
    }

    return getRandomPexelsFallbackImages(count);
  } catch (error) {
    console.error('Pexels Cart Images Error:', error.message);
    return getRandomPexelsFallbackImages(count);
  }
};

module.exports = {
  fetchPexelsImages,
  fetchPexelsImagesByCategory,
  fetchPexelsCartImages,
  getRandomPexelsFallbackImages
};
