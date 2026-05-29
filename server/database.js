const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

const dbPath = path.resolve(__dirname, 'nammora.db');
const db = new sqlite3.Database(dbPath);

const initDb = () => {
  db.serialize(() => {
    // Create Users Table
    db.run(`CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL
    )`);

    // Create Products Table
    db.run(`CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      store TEXT NOT NULL,
      weight TEXT NOT NULL,
      price REAL NOT NULL,
      originalPrice REAL,
      rating REAL,
      reviews INTEGER,
      images TEXT,
      description TEXT
    )`);

    // Create Orders Table
    db.run(`CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userId INTEGER NOT NULL,
      total REAL NOT NULL,
      status TEXT DEFAULT 'Confirmed',
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(userId) REFERENCES users(id)
    )`);

    // Create Order Items Table
    db.run(`CREATE TABLE IF NOT EXISTS order_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      orderId INTEGER NOT NULL,
      productId INTEGER NOT NULL,
      quantity INTEGER NOT NULL,
      price REAL NOT NULL,
      FOREIGN KEY(orderId) REFERENCES orders(id),
      FOREIGN KEY(productId) REFERENCES products(id)
    )`);

    // Seed Products if empty
    db.get("SELECT COUNT(*) as count FROM products", (err, row) => {
      if (row && row.count === 0) {
        const products = [
          {
            name: 'Premium Filter Coffee Powder',
            category: 'Beverages',
            store: 'Nammora Local',
            weight: '500 gm',
            price: 350,
            originalPrice: 400,
            rating: 4.8,
            reviews: 124,
            images: JSON.stringify([
              'https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&q=80&w=600',
              'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=600',
            ]),
            description: 'Authentic South Indian filter coffee blend with 80% coffee and 20% chicory. Roasted to perfection for that perfect morning cup.'
          },
          {
            name: 'Handcrafted Clay Teapot',
            category: 'Home & Kitchen',
            store: 'Artisan Crafts',
            weight: '1 Unit',
            price: 899,
            originalPrice: 1200,
            rating: 4.9,
            reviews: 56,
            images: JSON.stringify([
              'https://images.unsplash.com/photo-1577717903612-42998a442dc8?auto=format&fit=crop&q=80&w=600'
            ]),
            description: 'Beautifully handcrafted terracotta teapot by local artisans. Adds an earthy flavor to your daily tea.'
          },
          {
            name: 'Organic Turmeric Powder',
            category: 'Spices',
            store: 'Nammora Organics',
            weight: '250 gm',
            price: 180,
            originalPrice: 220,
            rating: 4.7,
            reviews: 312,
            images: JSON.stringify([
              'https://images.unsplash.com/photo-1615485925600-97237c4fc1ec?auto=format&fit=crop&q=80&w=600'
            ]),
            description: 'High curcumin organic turmeric powder sourced directly from Salem farms. No added colors.'
          },
          {
            name: 'Brass Kuthu Vilakku (Oil Lamp)',
            category: 'Home Decor',
            store: 'Heritage Metals',
            weight: '1.2 kg',
            price: 2450,
            originalPrice: 2800,
            rating: 5.0,
            reviews: 89,
            images: JSON.stringify([
              'https://images.unsplash.com/photo-1605333145455-ce7117e33552?auto=format&fit=crop&q=80&w=600'
            ]),
            description: 'Traditional heavy brass oil lamp (Diya) perfect for pooja rooms and festive decor.'
          },
          {
            name: 'Roasted Cashews (Salted)',
            category: 'Snacks',
            store: 'Nammora Premium',
            weight: '500 gm',
            price: 650,
            originalPrice: 800,
            rating: 4.6,
            reviews: 420,
            images: JSON.stringify([
              'https://images.unsplash.com/photo-1599824647313-08ea6e8647cc?auto=format&fit=crop&q=80&w=600'
            ]),
            description: 'Premium grade W320 cashews, perfectly roasted and lightly salted. Healthy snacking option.'
          },
          {
            name: 'Cold Pressed Coconut Oil',
            category: 'Cooking Essentials',
            store: 'Nammora Organics',
            weight: '1 Liter',
            price: 450,
            originalPrice: 500,
            rating: 4.8,
            reviews: 156,
            images: JSON.stringify([
              'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=600'
            ]),
            description: '100% pure, unrefined, and cold-pressed coconut oil extracted from fresh coconuts.'
          }
        ];

        const stmt = db.prepare(`INSERT INTO products (name, category, store, weight, price, originalPrice, rating, reviews, images, description) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);
        products.forEach(p => {
          stmt.run(p.name, p.category, p.store, p.weight, p.price, p.originalPrice, p.rating, p.reviews, p.images, p.description);
        });
        stmt.finalize();
        console.log("Database seeded with products.");
      }
    });
  });
};

initDb();

module.exports = db;
