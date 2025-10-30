const axios = require('axios');

// High-quality fallback jewelry images from Unsplash (40+ images)
const FALLBACK_IMAGES = [
  'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80', // Diamond ring
  'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&q=80', // Gold necklace
  'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&q=80', // Bracelet
  'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&q=80', // Pearl earrings
  'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600&q=80', // Ruby ring
  'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80', // Silver jewelry
  'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=600&q=80', // Gold ring
  'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=600&q=80', // Diamond earrings
  'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?w=600&q=80', // Luxury diamond
  'https://images.unsplash.com/photo-1611652022419-a9419f74343a?w=600&q=80', // Platinum ring
  'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=600&q=80', // Rose gold
  'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=600&q=80', // Pearl necklace
  'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=600&q=80', // Layered gold
  'https://images.unsplash.com/photo-1596944946730-e7b6ad1b096d?w=600&q=80', // Hoop earrings
  'https://images.unsplash.com/photo-1630019852942-f89202989a59?w=600&q=80', // Chandelier earrings
  'https://images.unsplash.com/photo-1590858725746-2e4e8b8e8f8e?w=600&q=80', // Dangle jewelry
  'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=600&q=80', // Link bracelet
  'https://images.unsplash.com/photo-1588444650700-dc1c25c6e56e?w=600&q=80', // Engagement ring
  'https://images.unsplash.com/photo-1608042314453-ae338d80c427?w=600&q=80', // Luxury watch
  'https://images.unsplash.com/photo-1622434641406-a158123450f9?w=600&q=80', // Gold jewelry set
  'https://images.unsplash.com/photo-1634712282287-14ed57b9cc89?w=600&q=80', // Diamond necklace
  'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&q=80', // Pearl set
  'https://images.unsplash.com/photo-1590858725761-8e7c4c6e8e8e?w=600&q=80', // Bracelet set
  'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=600&q=80', // Ring collection
  'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&q=80', // Earring set
  'https://images.unsplash.com/photo-1612205334154-ccaf8736ed96?w=600&q=80', // Gold bangles
  'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80', // Solitaire
  'https://images.unsplash.com/photo-1610552050890-fe99536c2615?w=600&q=80', // Vintage ring
  'https://images.unsplash.com/photo-1551122089-4e3e72477c95?w=600&q=80', // Silver necklace
  'https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=600&q=80', // Gold chain
  'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=600&q=80', // Gemstone ring
  'https://images.unsplash.com/photo-1587560699334-cc4ff634909a?w=600&q=80', // Pearl bracelet
  'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&q=80', // Crystal jewelry
  'https://images.unsplash.com/photo-1543508282-7619e82506c5?w=600&q=80', // Wedding rings
  'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&q=80', // Luxury collection
  'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?w=600&q=80', // Diamond set
  'https://images.unsplash.com/photo-1611652022419-a9419f74343a?w=600&q=80', // Premium jewelry
  'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=600&q=80', // Elegant pieces
  'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=600&q=80', // Modern jewelry
  'https://images.unsplash.com/photo-1596944946730-e7b6ad1b096d?w=600&q=80'  // Contemporary design
];

// Fetch jewelry images from Unsplash
const fetchJewelryImages = async (query = 'luxury jewelry', count = 5) => {
  try {
    // Check if Unsplash API key is configured
    if (!process.env.UNSPLASH_ACCESS_KEY) {
      console.warn('⚠️  UNSPLASH_ACCESS_KEY not configured. Using fallback images.');
      return getRandomFallbackImages(count);
    }

    const response = await axios.get('https://api.unsplash.com/photos/random', {
      params: {
        query: query,
        count: count,
        orientation: 'square',
        content_filter: 'high' // Only high-quality images
      },
      headers: {
        Authorization: `Client-ID ${process.env.UNSPLASH_ACCESS_KEY}`
      },
      timeout: 5000 // 5 second timeout
    });

    if (Array.isArray(response.data)) {
      return response.data.map(img => img.urls.regular);
    }
    return [response.data.urls.regular];
  } catch (error) {
    if (error.response) {
      console.error('Unsplash API Error:', error.response.status, error.response.data);
    } else if (error.request) {
      console.error('Unsplash API Request Error: No response received');
    } else {
      console.error('Unsplash API Error:', error.message);
    }
    
    // Return fallback images if API fails
    return getRandomFallbackImages(count);
  }
};

// Fetch jewelry images with full metadata for gallery
const fetchGalleryImages = async (query = 'gold jewelry', count = 12) => {
  try {
    // Check if Unsplash API key is configured
    if (!process.env.UNSPLASH_ACCESS_KEY) {
      console.warn('⚠️  UNSPLASH_ACCESS_KEY not configured. Using fallback images.');
      return generateFallbackGalleryItems(count);
    }

    const response = await axios.get('https://api.unsplash.com/photos/random', {
      params: {
        query: query,
        count: count,
        orientation: 'square',
        content_filter: 'high'
      },
      headers: {
        Authorization: `Client-ID ${process.env.UNSPLASH_ACCESS_KEY}`
      },
      timeout: 10000 // 10 second timeout for gallery
    });

    const images = Array.isArray(response.data) ? response.data : [response.data];
    
    // Generate product data for each image
    return images.map((img, index) => ({
      id: img.id || `gallery-${Date.now()}-${index}`,
      url: img.urls.regular,
      name: generateProductName(query, index),
      price: generatePrice(query),
      description: generateDescription(query, index),
      photographer: img.user?.name || 'Unknown',
      photographerUrl: img.user?.links?.html || 'https://unsplash.com'
    }));
  } catch (error) {
    console.error('Unsplash Gallery API Error:', error.message);
    return generateFallbackGalleryItems(count);
  }
};

// Generate product names based on query
const generateProductName = (query, index) => {
  const goldNames = [
    'Classic Gold Ring',
    'Golden Harmony Necklace',
    'Luxury Gold Bracelet',
    'Gold Drop Earrings',
    'Vintage Gold Band',
    'Gold Statement Piece',
    'Royal Gold Pendant',
    'Elegant Gold Chain',
    'Gold Bangle Set',
    'Golden Crown Ring',
    'Gold Filigree Necklace',
    'Antique Gold Brooch'
  ];

  const diamondNames = [
    'Diamond Solitaire Ring',
    'Diamond Tennis Bracelet',
    'Diamond Stud Earrings',
    'Diamond Pendant Necklace',
    'Brilliant Cut Diamond Ring',
    'Diamond Halo Engagement',
    'Diamond Eternity Band',
    'Diamond Drop Earrings',
    'Princess Diamond Ring',
    'Diamond Cluster Necklace',
    'Diamond Wedding Set',
    'Luxury Diamond Collection'
  ];

  const luxuryNames = [
    'Luxury Statement Ring',
    'Premium Jewelry Collection',
    'Exquisite Pearl Necklace',
    'Designer Bracelet Set',
    'Haute Couture Earrings',
    'Signature Jewelry Piece',
    'Exclusive Ring Collection',
    'Luxury Pendant Suite',
    'Premium Gold Set',
    'Elite Jewelry Collection',
    'Prestige Diamond Ring',
    'High-End Jewelry Box'
  ];

  if (query.includes('gold')) {
    return goldNames[index % goldNames.length];
  } else if (query.includes('diamond')) {
    return diamondNames[index % diamondNames.length];
  } else {
    return luxuryNames[index % luxuryNames.length];
  }
};

// Generate realistic prices based on query
const generatePrice = (query) => {
  if (query.includes('diamond')) {
    return Math.floor(Math.random() * 2000) + 500; // $500-$2500
  } else if (query.includes('gold')) {
    return Math.floor(Math.random() * 1500) + 300; // $300-$1800
  } else {
    return Math.floor(Math.random() * 1200) + 200; // $200-$1400
  }
};

// Generate descriptions
const generateDescription = (query, index) => {
  const descriptions = [
    'Exquisite craftsmanship with premium materials',
    'Timeless elegance for every occasion',
    'Handcrafted luxury jewelry piece',
    'Modern design meets classic beauty',
    'Statement piece for discerning collectors',
    'Sophisticated style with exceptional quality',
    'Perfect gift for special moments',
    'Elegant design with superior finish',
    'Luxury meets contemporary fashion',
    'Artisan crafted with attention to detail',
    'Premium quality meets stunning design',
    'Signature piece from exclusive collection'
  ];

  return descriptions[index % descriptions.length];
};

// Generate fallback gallery items
const generateFallbackGalleryItems = (count) => {
  const names = [
    'Diamond Elegance Ring',
    'Golden Harmony Necklace',
    'Luxury Bracelet Collection',
    'Pearl Drop Earrings',
    'Ruby Gemstone Ring',
    'Silver Statement Piece',
    'Classic Gold Band',
    'Diamond Stud Earrings',
    'Platinum Ring Set',
    'Rose Gold Pendant',
    'Emerald Bracelet',
    'Vintage Jewelry Box',
    'Sapphire Necklace',
    'Gold Link Bracelet',
    'Crystal Chandelier Earrings',
    'Wedding Band Collection',
    'Luxury Watch Set',
    'Pearl Strand Necklace',
    'Gemstone Ring Collection',
    'Diamond Tennis Bracelet',
    'Gold Hoop Earrings',
    'Platinum Engagement Ring',
    'Silver Chain Necklace',
    'Rose Gold Bangle',
    'Diamond Solitaire',
    'Gold Pendant Set',
    'Pearl Stud Earrings',
    'Luxury Jewelry Box',
    'Crystal Ring Set',
    'Gold Charm Bracelet'
  ];

  // Shuffle fallback images for randomization on each call
  const shuffledImages = [...FALLBACK_IMAGES].sort(() => 0.5 - Math.random());
  const shuffledNames = [...names].sort(() => 0.5 - Math.random());
  
  return shuffledImages.slice(0, Math.min(count, shuffledImages.length)).map((url, index) => ({
    id: `fallback-${Date.now()}-${Math.floor(Math.random() * 10000)}-${index}`,
    url,
    name: shuffledNames[index % shuffledNames.length],
    price: Math.floor(Math.random() * 900) + 100,
    description: 'Premium quality jewelry with exquisite craftsmanship',
    photographer: 'Unsplash',
    photographerUrl: 'https://unsplash.com'
  }));
};

// Get random fallback images
const getRandomFallbackImages = (count) => {
  const shuffled = [...FALLBACK_IMAGES].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, Math.min(count, FALLBACK_IMAGES.length));
};

// Fetch images by category
const fetchImagesByCategory = async (category, count = 5) => {
  const categoryQueries = {
    'Rings': 'luxury ring jewelry',
    'Necklaces': 'luxury necklace jewelry',
    'Earrings': 'luxury earrings jewelry',
    'Bracelets': 'luxury bracelet jewelry',
    'Pendant': 'luxury pendant jewelry'
  };

  const query = categoryQueries[category] || 'luxury jewelry';
  return fetchJewelryImages(query, count);
};

module.exports = { 
  fetchJewelryImages,
  fetchImagesByCategory,
  getRandomFallbackImages,
  fetchGalleryImages
};
