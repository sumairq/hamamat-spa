/**
 * Seed script — populates the database with default services and an admin user.
 * Run once: node src/seed.js
 */
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Service = require('./models/Service');

const services = [
  {
    name: 'Facial',
    description: 'Rejuvenating facial treatment tailored to your skin type, leaving you with a radiant glow and deeply cleansed pores.',
    duration: 60,
    price: 85,
    category: 'facial',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&q=80',
  },
  {
    name: 'Foot Spa',
    description: 'A deeply relaxing foot treatment using shea butter and essential oils to soothe tired muscles and restore balance.',
    duration: 45,
    price: 55,
    category: 'body',
    image: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=400&q=80',
  },
  {
    name: 'Group Packages',
    description: 'Perfect for celebrations and gatherings. A curated full-body spa day experience designed for groups of 2–8.',
    duration: 120,
    price: 220,
    category: 'package',
    image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=400&q=80',
  },
  {
    name: 'Make Shea Butter',
    description: 'A hands-on workshop where you learn to craft your own artisanal shea butter using traditional African techniques.',
    duration: 90,
    price: 70,
    category: 'other',
    image: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=400&q=80',
  },
  {
    name: 'Swedish Massage',
    description: 'A classic full-body massage using long gliding strokes and gentle kneading to relieve tension and improve circulation.',
    duration: 60,
    price: 95,
    category: 'massage',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400&q=80',
  },
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/hamamat');
  console.log('Connected to MongoDB');

  // Clear existing
  await Service.deleteMany({});
  await Service.insertMany(services);
  console.log(`Seeded ${services.length} services`);

  // Create admin user if it doesn't exist
  const existing = await User.findOne({ email: 'admin@hamamat.com' });
  if (!existing) {
    await User.create({
      name: 'Admin',
      email: 'admin@hamamat.com',
      password: 'admin123',
      role: 'admin',
    });
    console.log('Created admin user: admin@hamamat.com / admin123');
  } else {
    console.log('Admin user already exists');
  }

  await mongoose.disconnect();
  console.log('Done.');
}

seed().catch((err) => { console.error(err); process.exit(1); });
