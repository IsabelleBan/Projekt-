// index.js
const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { db, addProduct, getProducts, getFormProducts, generateSlug } = require('../db/db');

// Multer configuration for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    // Destination for uploaded files
    cb(null, path.join(__dirname, '../public/uploads'));
  },
  filename: function (req, file, cb) {
    // Unique filename with timestamp
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage }); // Multer instance

// Homepage route
router.get('/', (req, res) => {
  try {
    // Hämta produkter från både "products" och "products_form_data"-tabellerna
    const homepageProducts = [
      ...getProducts().filter(p => p.showOnHomepage === 1),      // Hämta från "products"-tabellen
        // Hämta från "products_form_data"-tabellen
    ];

    // Rendera startsidan och skicka med alla produkter som ska visas på startsidan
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
    const { name, description, brand, sku, price } = req.body;
    
    // Här sätts showOnHomepage alltid till 1 för att visa produkten på startsidan
    const showHomepage = 1;  // Alla produkter ska visas på startsidan

    // Kontrollera om en bild har laddats upp
    const imagePath = req.file ? `/uploads/${req.file.filename}` : null;

    // Förbered produktdata
    const productData = {
      name,
      description,
      brand,
      sku,
      price: parseFloat(price),
      image: imagePath,
      showOnHomepage: showHomepage,  // Alltid visa produkten på startsidan
      slug: generateSlug(name) // Generera slug från produktens namn
    };

    // Lägg till produkten i databasen
    const result = addProduct(productData);

    res.status(201).json({ 
      message: 'Produkt skapad och visas på startsidan!',
      productId: result.lastInsertRowid 
    });
  } catch (error) {
    console.error('Fel vid skapandet av produkt:', error);
    res.status(500).json({ 
      error: 'Det gick inte att skapa produkten',
      details: error.message 
    });
  }
});


// API route for homepage products (limit to 8)
router.get('/api/homepage-products', (req, res) => {
  try {
    const products = db.prepare('SELECT * FROM products WHERE showOnHomepage = 1').all();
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








