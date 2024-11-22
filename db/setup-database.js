// Använd better-sqlite3
const Database = require('better-sqlite3');

// Öppna en anslutning till databasen
const db = new Database('./freakyfashion.db');

// Skapa tabellen och fyll den med produkter
db.transaction(() => {
  // Ta bort tabellen om den redan finns
  db.prepare('DROP TABLE IF EXISTS products').run();

  // Skapa en ny tabell
  db.prepare(`
    CREATE TABLE products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      img TEXT NOT NULL,
      link TEXT NOT NULL,
      badge TEXT,
      showOnHomepage INTEGER NOT NULL
    )
  `).run();

  // Förbered ett SQL-insert statement
  const stmt = db.prepare(`
    INSERT INTO products (title, img, link, badge, showOnHomepage)
    VALUES (?, ?, ?, ?, ?)
  `);

  // Din array av produkter
  const products = [
    {
      title: "Svarta stövlar",
      img: "/images/kaboompics_valentines-vogue-a-chic-and-aesthetic-photo-collection-for-romantic-inspiration-34649 (2).jpg",
      link: "svarta-stovlar",
      badge: "Nyhet",
      showOnHomepage: true
    },
    {
      title: "Vita stövlar",
      img: "/images/7c7a2befec49dd2b7fe1ce05dcbe71095e5e8200.jpg",
      link: "vita-stovlar",
      showOnHomepage: true
    },
    {
      title: "Solglasögon",
      img: "/images/6d57dcd3af174a00e14bf045c72875a041a5573e.jpg",
      link: "solglasogon",
      showOnHomepage: true
    },
    {
      title: "Läder byxa",
      img: "/images/photo-1726736686748-f0e156d9f839.avif",
      link: "lader-byxa",
      showOnHomepage: true
    },
    {
      title: "Kostym-set blå",
      img: "/images/photo-1726491703868-c74b074ffdcd.avif",
      link: "kostym-set-bla",
      showOnHomepage: true
    },
    {
      title: "Stickad tröja",
      img: "/images/photo-1725958019641-4c03ceb5d2db.avif",
      link: "stickad-troja",
      showOnHomepage: true
    },
    {
      title: "Kortärmad skjorta",
      img: "/images/photo-1601134290518-1c8d7f4dd11f.avif",
      link: "kortarmad-skjorta",
      showOnHomepage: true
    },
    {
      title: "Byxa svart",
      img: "/images/photo-1697660000848-c729329efaa7.avif",
      link: "byxa-svart",
      showOnHomepage: true
    },
    {
      title: "Bruna boots",
      img: "https://placehold.co/600x400",
      link: "bruna-boots",
      showOnHomepage: false
    },
    {
      title: "Rosa boots",
      img: "https://placehold.co/600x400",
      link: "rosa-boots",
      showOnHomepage: false
    },
    {
      title: "Beiga boots",
      img: "https://placehold.co/600x400",
      link: "beiga-boots",
      showOnHomepage: false
    }
  ];

  // Lägg till varje produkt i databasen
  products.forEach(product => {
    stmt.run(
      product.title,
      product.img,
      product.link,
      product.badge || null,
      product.showOnHomepage ? 1 : 0
    );
  });
})();

// Stäng anslutningen till databasen
db.close();
console.log('Produkter inlagda och anslutning till databasen stängd!');
