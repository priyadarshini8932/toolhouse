require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

const img = (t) => `https://placehold.co/800x800/1A1A1A/FFB800?text=${encodeURIComponent(t)}`;
const data = [
  { name: 'Cordless Drill 18V', category: 'Power Tools', price: 2499, oldPrice: 3999, rating: 4.8, stock: 25, badge: 'Bestseller', description: '18V brushless drill driver with two batteries, 21 torque settings and an LED work light.' },
  { name: 'Angle Grinder 100mm', category: 'Power Tools', price: 1799, oldPrice: 2699, rating: 4.6, stock: 30, description: '850W grinder with side handle and a guard for cutting and polishing metal.' },
  { name: 'Jigsaw 550W', category: 'Power Tools', price: 1999, oldPrice: 2999, rating: 4.5, stock: 20, description: 'Variable-speed jigsaw with tool-free blade change and dust blower.' },
  { name: 'Spanner Set 12 pc', category: 'Hand Tools', price: 999, oldPrice: 1799, rating: 4.9, stock: 40, badge: 'Top rated', description: 'Chrome vanadium combination spanners from 6 to 22 mm in a roll pouch.' },
  { name: 'Ratchet Screwdriver Kit 32-in-1', category: 'Hand Tools', price: 499, oldPrice: 999, rating: 4.7, stock: 60, badge: 'Bestseller', description: 'Magnetic bits and a quick-change ratchet handle for electronics and household repairs.' },
  { name: 'Claw Hammer 500g', category: 'Hand Tools', price: 349, oldPrice: 599, rating: 4.5, stock: 50, description: 'Forged steel head with a shock-absorbing fibreglass handle.' },
  { name: 'Laser Distance Meter 40m', category: 'Measuring', price: 1299, oldPrice: 1999, rating: 4.6, stock: 18, badge: 'New', description: 'Measures distance, area and volume with a backlit display.' },
  { name: 'Digital Vernier Caliper', category: 'Measuring', price: 799, oldPrice: 1299, rating: 4.7, stock: 35, description: 'Stainless steel 150 mm caliper reading to 0.01 mm, mm and inch switch.' },
  { name: 'Safety Gloves and Goggles Combo', category: 'Safety', price: 299, oldPrice: 549, rating: 4.4, stock: 80, description: 'Cut-resistant gloves with anti-fog, scratch-resistant safety goggles.' },
  { name: 'Hard Hat with Visor', category: 'Safety', price: 449, oldPrice: 799, rating: 4.3, stock: 45, description: 'Adjustable ratchet hard hat with a flip-up face visor.' }
].map(p => ({ ...p, image: img(p.name) }));

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await Product.deleteMany({});
  await Product.insertMany(data);
  console.log(`Seeded ${data.length} products`);
  process.exit(0);
})();
