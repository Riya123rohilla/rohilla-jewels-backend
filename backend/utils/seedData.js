const Product = require('../models/Product');
const { fetchJewelryImages } = require('./unsplashAPI');

const seedProducts = async () => {
  try {
    const count = await Product.countDocuments();
    if (count > 0) {
      console.log('✅ Products already seeded');
      return;
    }

    const demoProducts = [
      {
        name: 'Eternal Rose Gold Ring',
        description: 'Exquisite rose gold ring with diamond accents, perfect for special moments.',
        price: 45000,
        category: 'Rings',
        material: 'Gold',
        stock: 15,
        rating: 4.8,
        reviews: []
      },
      {
        name: 'Royal Emerald Necklace',
        description: 'Stunning emerald necklace set in platinum, a true statement piece.',
        price: 125000,
        category: 'Necklaces',
        material: 'Platinum',
        stock: 8,
        rating: 4.9,
        reviews: []
      },
      {
        name: 'Diamond Stud Earrings',
        description: 'Classic diamond studs in white gold, timeless elegance.',
        price: 38000,
        category: 'Earrings',
        material: 'Gold',
        stock: 25,
        rating: 4.7,
        reviews: []
      },
      {
        name: 'Sapphire Charm Bracelet',
        description: 'Delicate silver bracelet adorned with sapphire charms.',
        price: 28000,
        category: 'Bracelets',
        material: 'Silver',
        stock: 20,
        rating: 4.6,
        reviews: []
      },
      {
        name: 'Vintage Pearl Necklace',
        description: 'Elegant pearl necklace with gold clasp, vintage inspired.',
        price: 55000,
        category: 'Necklaces',
        material: 'Gold',
        stock: 12,
        rating: 4.8,
        reviews: []
      },
      {
        name: 'Platinum Band Ring',
        description: 'Minimalist platinum band, perfect for everyday elegance.',
        price: 32000,
        category: 'Rings',
        material: 'Platinum',
        stock: 30,
        rating: 4.5,
        reviews: []
      },
      {
        name: 'Ruby Drop Earrings',
        description: 'Glamorous ruby earrings in rose gold setting.',
        price: 68000,
        category: 'Earrings',
        material: 'Gold',
        stock: 10,
        rating: 4.9,
        reviews: []
      },
      {
        name: 'Gold Chain Bracelet',
        description: 'Classic gold chain bracelet with secure clasp.',
        price: 22000,
        category: 'Bracelets',
        material: 'Gold',
        stock: 35,
        rating: 4.4,
        reviews: []
      },
      {
        name: 'Diamond Halo Ring',
        description: 'Breathtaking diamond ring with halo setting in white gold.',
        price: 95000,
        category: 'Rings',
        material: 'Gold',
        stock: 7,
        rating: 5.0,
        reviews: []
      },
      {
        name: 'Gemstone Cocktail Ring',
        description: 'Bold cocktail ring featuring mixed gemstones in silver.',
        price: 42000,
        category: 'Rings',
        material: 'Silver',
        stock: 18,
        rating: 4.7,
        reviews: []
      }
    ];

    // Try to fetch images from Unsplash
    for (let product of demoProducts) {
      try {
        const images = await fetchJewelryImages(product.category.toLowerCase(), 1);
        product.images = images;
      } catch (error) {
        product.images = [`https://via.placeholder.com/600x600?text=${product.name.replace(' ', '+')}`];
      }
    }

    await Product.insertMany(demoProducts);
    console.log('✨ Demo products seeded successfully!');
  } catch (error) {
    console.error('Error seeding products:', error.message);
  }
};

module.exports = seedProducts;
