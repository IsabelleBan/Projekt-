const Database = require('better-sqlite3');
const db = new Database('./db/freakyfashion.db', { verbose: console.log });

// Skapa tabeller om de inte redan finns
const createTable = () => {
  db.prepare(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      price REAL NOT NULL,
      img TEXT,  -- Uppdaterat till 'img' istället för 'imageUrl'
      brand TEXT,
      slug TEXT NOT NULL,
      showOnHomepage INTEGER DEFAULT 0,
      link TEXT,  -- Lägger till 'link' för produktens URL
      badge TEXT   -- Badge om det behövs
    )
  `).run();

  db.prepare(`
    CREATE TABLE IF NOT EXISTS products_form_data (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      price REAL NOT NULL,
      img TEXT,  -- Uppdaterat till 'img' istället för 'imageUrl'
      brand TEXT,
      sku TEXT NOT NULL,
      slug TEXT NOT NULL,
      showOnHomepage INTEGER DEFAULT 0
    )
  `).run();
};

// Kör funktionen för att skapa tabeller
createTable();

// Funktion för att hämta produkter från "products"-tabellen
const getProducts = () => {
  const stmt = db.prepare("SELECT * FROM products");
  return stmt.all();
};

// Funktion för att hämta produkter från "products_form_data"-tabellen
const getFormProducts = () => {
  const stmt = db.prepare("SELECT * FROM products_form_data");
  return stmt.all();
};

// Funktion för att generera en URL-vänlig slug
const generateSlug = (name) => {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[åäö]/g, match => ({ 'å': 'a', 'ä': 'a', 'ö': 'o' }[match]))
    .replace(/ /g, '-')
    .replace(/[^\w\-]/g, '');
};

const addProduct = (product) => {
  console.log('Received product data:', JSON.stringify(product, null, 2));

  // Validera obligatoriska fält
  if (!product.name && !product.title) {
    throw new Error('Product name is required');
  }

  // Använd name eller title, prioritera name
  const productName = product.name || product.title;

  // Generera slug om det inte finns
  const slug = product.slug || generateSlug(productName);

  // Kontrollera om produkten ska visas på startsidan
  const showOnHomepage = product.showOnHomepage === 1 ? 1 : 0;

  try {
    // Lägg till i "products_form_data"-tabellen (formulärdata)
    const stmtFormData = db.prepare(`
      INSERT INTO products_form_data 
      (name, description, price, img, brand, sku, slug, showOnHomepage)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    stmtFormData.run(
      productName,
      product.description,
      product.price,
      product.image || product.img || null,
      product.brand,
      product.sku,
      slug,
      product.showOnHomepage  // Använd showOnHomepage här
    );

    // Om showOnHomepage är true, lägg till i "products"-tabellen för att visa på hemsidan
    if (showOnHomepage === 1) {
      console.log('Adding to products table:', productName);
      const stmtProducts = db.prepare(`
        INSERT INTO products 
        (title, description, price, img, brand, slug, showOnHomepage, link)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `);

      stmtProducts.run(
        productName,
        product.description,
        product.price,
        product.image || product.img || null,  // img
        product.brand,
        slug,
        showOnHomepage,  // showOnHomepage
        `/products/${slug}`  // Generera link för produktkortet
      );
    }

    return 'Product added successfully!';
  } catch (error) {
    console.error('Error inserting product:', error);
    throw error;
  }
};

// Exportera databasinstansen och funktioner
module.exports = { 
  db,                // Exportera själva databasinstansen
  getProducts,       // Exportera funktion för att hämta produkter från "products"
  getFormProducts,   // Exportera funktion för att hämta produkter från "products_form_data"
  addProduct,        // Exportera funktion för att lägga till en produkt
  generateSlug       // Exportera funktion för att generera en slug
};











