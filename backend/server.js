require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const connectDB = require('./config/db');
const seedProducts = require('./utils/seedData');

// Import routes
const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');
const cartRoutes = require('./routes/cartRoutes');
const galleryRoutes = require('./routes/gallery');
const pexelsRoutes = require('./routes/pexels');

// Color console output
require('colors');

const app = express();

// Connect to MongoDB
connectDB();

// Seed products on startup
seedProducts();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Welcome route
app.get('/', (req, res) => {
  res.json({
    message: '✨ Welcome to Rohilla Jewels API - Shine Beyond Time',
    version: '1.0.0',
    endpoints: {
      users: '/api/users',
      products: '/api/products',
      orders: '/api/orders',
      cart: '/api/cart',
      gallery: '/api/gallery',
      pexels: '/api/pexels'
    }
  });
});

// API Routes
app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/gallery', galleryRoutes);
app.use('/api/pexels', pexelsRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode).json({
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`💎 Rohilla Jewels Server running on port ${PORT}`.yellow.bold);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`.cyan);
});

module.exports = app;
