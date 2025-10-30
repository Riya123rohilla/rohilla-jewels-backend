const Product = require('../models/Product');
const { fetchJewelryImages } = require('../utils/unsplashAPI');

// @desc    Get all products with filters
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res) => {
  try {
    const { category, material, minPrice, maxPrice, search, featured } = req.query;

    let query = {};

    if (category) {
      query.category = category;
    }

    if (material) {
      query.material = material;
    }

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    if (featured === 'true') {
      query.featured = true;
    }

    const products = await Product.find(query).sort({ createdAt: -1 });

    res.json({
      success: true,
      count: products.length,
      data: products
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single product
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('reviews.user', 'name');

    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new product
// @route   POST /api/products
// @access  Private/Admin
const createProduct = async (req, res) => {
  try {
    const product = new Product({
      name: req.body.name || 'Sample Product',
      description: req.body.description || 'Sample description',
      price: req.body.price || 0,
      images: req.body.images || [],
      category: req.body.category || 'Rings',
      material: req.body.material || 'Gold',
      stock: req.body.stock || 0,
      customization: req.body.customization || {}
    });

    // Fetch image from Unsplash if not provided
    if (product.images.length === 0) {
      const images = await fetchJewelryImages(product.category.toLowerCase(), 1);
      product.images = images;
    }

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update product
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      product.name = req.body.name || product.name;
      product.description = req.body.description || product.description;
      product.price = req.body.price || product.price;
      product.images = req.body.images || product.images;
      product.category = req.body.category || product.category;
      product.material = req.body.material || product.material;
      product.stock = req.body.stock ?? product.stock;
      product.featured = req.body.featured ?? product.featured;
      product.discount = req.body.discount ?? product.discount;
      product.customization = req.body.customization || product.customization;

      const updatedProduct = await product.save();
      res.json(updatedProduct);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete product
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      await product.deleteOne();
      res.json({ message: 'Product removed' });
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create product review
// @route   POST /api/products/:id/reviews
// @access  Private
const createProductReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;

    const product = await Product.findById(req.params.id);

    if (product) {
      const alreadyReviewed = product.reviews.find(
        r => r.user.toString() === req.user._id.toString()
      );

      if (alreadyReviewed) {
        return res.status(400).json({ message: 'Product already reviewed' });
      }

      const review = {
        name: req.user.name,
        rating: Number(rating),
        comment,
        user: req.user._id
      };

      product.reviews.push(review);
      product.updateRating();

      await product.save();
      res.status(201).json({ message: 'Review added' });
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Fetch additional images for a product from Unsplash
// @route   GET /api/products/:id/images
// @access  Public
const getProductImages = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // If product already has images array with multiple images, return them
    if (product.images && product.images.length > 1) {
      return res.json({
        success: true,
        images: product.images,
        source: 'database'
      });
    }

    // Fetch new images from Unsplash based on product category
    const { fetchImagesByCategory } = require('../utils/unsplashAPI');
    const images = await fetchImagesByCategory(product.category, 5);

    res.json({
      success: true,
      images: images,
      source: 'unsplash-api',
      category: product.category
    });
  } catch (error) {
    console.error('Error fetching product images:', error);
    
    // Return fallback images even on error
    const { getRandomFallbackImages } = require('../utils/unsplashAPI');
    res.status(200).json({ 
      success: true,
      message: 'Using fallback images',
      images: getRandomFallbackImages(5),
      source: 'fallback'
    });
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  createProductReview,
  getProductImages
};
