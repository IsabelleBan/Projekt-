// index.js
const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { db, addProduct, getProducts, getFormProducts, generateSlug } = require('../db/db');

// Configure multer for file upload
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'public/uploads/') // Ensure this directory exists
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname)) // Unique filename
  }
});

const upload = multer({ storage: storage });

// Homepage route
router.get('/', (req, res) => {
  try {
    const homepageProducts = getProducts().filter(p => p.showOnHomepage === 1);
    res.render('index', { products: homepageProducts });
  } catch (err) {
    console.error('Database error:', err);
    res.status(500).send('Database error');
  }
});

// Admin route
router.get('/admin/products', (req, res) => {
  try {
    const products = getFormProducts();
    res.render('admin-products', { products });
  } catch (err) {
    console.error('Database error:', err);
    res.status(500).send('Database error');
  }
});

// New product form route
router.get('/admin/products/new', (req, res) => {
  res.render('admin-products-new'); // Render the new product form (new.ejs)
});

// API route for adding a new product
router.post('/api/products', upload.single('image'), (req, res) => {
  try {
    const { name, description, brand, sku, price, showOnHomepage } = req.body;
    
    // Check if an image was uploaded
    const imagePath = req.file ? `/uploads/${req.file.filename}` : null;

    // Prepare product data
    const productData = {
      name,
      description,
      brand,
      sku,
      price: parseFloat(price),
      image: imagePath,
      showOnHomepage: showOnHomepage ? 1 : 0, // Ensure it's a number
      slug: generateSlug(name) // Generate slug from name
    };

    // Add product to database
    const result = addProduct(productData);

    res.status(201).json({ 
      message: 'Product created successfully', 
      productId: result.lastInsertRowid 
    });
  } catch (error) {
    console.error('Error creating product:', error);
    res.status(500).json({ 
      error: 'Failed to create product',
      details: error.message 
    });
  }
});

// API route for homepage products (limit to 8)
router.get('/api/homepage-products', (req, res) => {
  try {
    const products = db.prepare('SELECT * FROM products WHERE showOnHomepage = 1 LIMIT 8').all();
    res.json(products);
  } catch (err) {
    console.error('Database error:', err);
    res.status(500).json({ error: 'Failed to retrieve homepage products' });
  }
});

// Add this route for form products
router.get('/api/form-products', (req, res) => {
  try {
    const products = getFormProducts();
    res.json(products);
  } catch (err) {
    console.error('Database error:', err);
    res.status(500).json({ error: 'Failed to retrieve form products' });
  }
});

router.get('/product-details/:slug', (req, res) => {
  const slug = req.params.slug;

  try {
    // Hämta produkten med matchande slug
    const product = db.prepare('SELECT * FROM products WHERE slug = ?').get(slug);

    if (!product) {
      res.status(404).send('Product not found');
      return;
    }

    // Hämta tre liknande produkter (exkludera nuvarande produkt)
    const similarProducts = db.prepare(`
      SELECT * 
      FROM products 
      WHERE showOnHomepage = 0 AND id != ? 
      LIMIT 3
    `).all(product.id);

    // Rendera produktsidan med produkten och liknande produkter
    res.render('product-details', { product, similarProducts });
  } catch (err) {
    console.error('Unexpected error:', err);
    res.status(500).send('Server error');
  }
});


module.exports = router;








