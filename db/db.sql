CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,  -- Unikt id för varje produkt
  title TEXT NOT NULL,                   -- Titel på produkten
  img TEXT NOT NULL,                     -- Bildens URL
  link TEXT NOT NULL,                    -- Länk till produktens detaljsida
  badge TEXT,                            -- Badge (exempel: 'Nyhet')
  showOnHomepage BOOLEAN DEFAULT TRUE    -- Om produkten ska visas på startsidan (TRUE/FALSE)
);

INSERT INTO products (title, img, link, badge, showOnHomepage) VALUES
('Svarta stövlar', '/images/kaboompics_valentines-vogue-a-chic-and-aesthetic-photo-collection-for-romantic-inspiration-34649 (2).jpg', 'svarta-stovlar', 'Nyhet', 1),
('Vita stövlar', '/images/7c7a2befec49dd2b7fe1ce05dcbe71095e5e8200.jpg', 'vita-stovlar', NULL, 1),
('Solglasögon', '/images/6d57dcd3af174a00e14bf045c72875a041a5573e.jpg', 'solglasogon', 'Rea', 1),
('Läder Byxa', '/images/photo-1726736686748-f0e156d9f839.avif', 'lader-byxa', 'Nyhet', 1);


