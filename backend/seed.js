const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Hackathon = require('./models/hackathon.model');
const User = require('./models/user.model');

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB for seeding...');

    // 1. Create or Find an Organizer
    let organizer = await User.findOne({ email: 'admin@hackhearth.com' });
    if (!organizer) {
      organizer = await User.create({
        name: 'Admin Organizer',
        email: 'admin@hackhearth.com',
        password: 'password123',
        role: 'Organizer'
      });
      console.log('Created new organizer.');
    } else {
      console.log('Using existing organizer.');
    }

    // 2. Create Sample Hackathons (using the collection name 'Hack' from the model)
    await Hackathon.deleteMany({}); // Clear old hackathons if any
    await Hackathon.create([
      {
        title: 'Global AI Challenge 2026',
        description: 'Build the future of Generative AI in this 48-hour sprint.',
        deadline: new Date('2026-06-01'),
        organizerId: organizer._id
      },
      {
        title: 'FinTech Revolution',
        description: 'Decentralized finance solutions for the next billion users.',
        deadline: new Date('2026-07-15'),
        organizerId: organizer._id
      }
    ]);

    console.log('Seed data (Hack collection) inserted successfully!');
    process.exit();
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
