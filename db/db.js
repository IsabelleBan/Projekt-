// db.js
const Database = require('better-sqlite3');
const db = new Database('./db/freakyfashion.db', { verbose: console.log });

// Create tables if they don't exist
const createTable = () => {
  db.prepare(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      price REAL NOT NULL,
      imageUrl TEXT,
      brand TEXT,
      sku TEXT NOT NULL,
      slug TEXT NOT NULL,
      showOnHomepage INTEGER DEFAULT 0
    )
  `).run();

  db.prepare(`
    CREATE TABLE IF NOT EXISTS products_form_data (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      price REAL NOT NULL,
      imageUrl TEXT,
      brand TEXT,
      sku TEXT NOT NULL,
      slug TEXT NOT NULL
    )
  `).run();
};

// Run the create table function
createTable();

// Get all products from 'products' table
const getProducts = () => {
  const stmt = db.prepare("SELECT * FROM products");
  return stmt.all();
};

// Get all products from 'products_form_data' table
const getFormProducts = () => {
  const stmt = db.prepare("SELECT * FROM products_form_data");
  return stmt.all();
};

// Generate a URL-friendly slug
const generateSlug = (name) => {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[åäö]/g, match => ({ 'å': 'a', 'ä': 'a', 'ö': 'o' }[match]))
    .replace(/ /g, '-')
    .replace(/[^\w\-]/g, '');
};

// Add a new product
const addProduct = (product) => {
  console.log('Received product data:', JSON.stringify(product, null, 2));

  // Validate required fields
  if (!product.name && !product.title) {
    throw new Error('Product name is required');
  }

  // Use name or title, prioritize name
  const productName = product.name || product.title;
  
  // Generate slug if not provided
  const slug = product.slug || generateSlug(productName);

  try {
    // Insert data into 'products_form_data' table
    const stmt = db.prepare(`
      INSERT INTO products_form_data 
      (name, description, price, imageUrl, brand, sku, slug)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    const result = stmt.run(
      productName,
      product.description,
      product.price,
      product.image || product.imageUrl || null,
      product.brand,
      product.sku,
      slug
    );

    // Insert into 'products' table if showOnHomepage is true
    if (product.showOnHomepage) {
      const stmtProducts = db.prepare(`
        INSERT INTO products 
        (title, description, price, imageUrl, brand, sku, slug, showOnHomepage)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `);

      stmtProducts.run(
        productName,
        product.description,
        product.price,
        product.image || product.imageUrl || null,
        product.brand,
        product.sku,
        slug,
        1
      );
    }

    return result;
  } catch (error) {
    console.error('Error inserting product:', error);
    throw error;
  }
};

// Export functions
module.exports = { 
  getProducts, 
  getFormProducts, 
  addProduct,
  generateSlug 
};








