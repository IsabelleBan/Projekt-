const db = require('better-sqlite3')('freakyfashion.db'); // Ingen ./db/ här

try {
  const rows = db.prepare('SELECT * FROM products').all();
  console.log(rows);
} catch (err) {
  console.error('Database error:', err);
}
