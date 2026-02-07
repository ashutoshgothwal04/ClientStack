const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

dotenv.config({ path: '../.env' });

const User = require('../models/User');
const Property = require('../models/Property');
const Booking = require('../models/Booking');

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    // Clear existing data
    await User.deleteMany({});
    await Property.deleteMany({});
    await Booking.deleteMany({});

    // Create users
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@propease.com',
      password: 'password123',
      role: 'admin',
      isVerified: true,
      address: { city: 'Delhi', state: 'Delhi' },
    });

    const owner = await User.create({
      name: 'Property Owner',
      email: 'owner1@propease.com',
      password: 'password123',
      role: 'owner',
      isVerified: true,
      address: { city: 'Mumbai', state: 'Maharashtra' },
    });

    const user = await User.create({
      name: 'John Doe',
      email: 'user@propease.com',
      password: 'password123',
      role: 'user',
      isVerified: true,
      address: { city: 'Bangalore', state: 'Karnataka' },
    });

    // Create properties
    const properties = await Property.create([
      {
        title: 'Modern 2BHK Apartment in Bangalore',
        description: 'Spacious 2 bedroom apartment with modern amenities in the heart of Bangalore. Perfect for families.',
        owner: owner._id,
        propertyType: 'apartment',
        price: 50000,
        location: {
          address: '123 Tech Park Road',
          city: 'Bangalore',
          state: 'Karnataka',
          zipCode: '560034',
          coordinates: { latitude: 12.9352, longitude: 77.6245 },
        },
        bedrooms: 2,
        bathrooms: 2,
        squareFeet: 1200,
        amenities: ['WiFi', 'AC', 'Parking', 'Gym', 'Swimming Pool'],
        images: [
          { url: '/modern-apartment-living-room.png' },
          { url: '/spacious-bedroom-with-double-bed.jpg' },
        ],
        availabilityStatus: 'available',
        rating: 4.5,
      },
      {
        title: 'Luxury Villa in Delhi NCR',
        description: 'Premium 3BHK villa with private garden and swimming pool. Gated community.',
        owner: owner._id,
        propertyType: 'villa',
        price: 80000,
        location: {
          address: '456 Green Valley Estate',
          city: 'Delhi',
          state: 'Delhi',
          zipCode: '110085',
          coordinates: { latitude: 28.4595, longitude: 77.1188 },
        },
        bedrooms: 3,
        bathrooms: 3,
        squareFeet: 2500,
        amenities: ['Private Garden', 'Swimming Pool', 'Garage', 'Security', 'Lawn'],
        images: [
          { url: '/luxury-villa-exterior.png' },
          { url: '/swimming-pool-with-garden.jpg' },
        ],
        availabilityStatus: 'available',
        rating: 4.8,
      },
      {
        title: 'Cozy Room in Mumbai City Center',
        description: 'Single furnished room with attached bathroom. Walking distance to metro station.',
        owner: owner._id,
        propertyType: 'room',
        price: 25000,
        location: {
          address: '789 Central Avenue',
          city: 'Mumbai',
          state: 'Maharashtra',
          zipCode: '400001',
          coordinates: { latitude: 19.0751, longitude: 72.8772 },
        },
        bedrooms: 1,
        bathrooms: 1,
        squareFeet: 400,
        amenities: ['WiFi', 'AC', 'Attached Bathroom', 'Furnished'],
        images: [
          { url: '/cozy-furnished-room.jpg' },
        ],
        availabilityStatus: 'available',
        rating: 4.2,
      },
    ]);

    console.log('Database seeded successfully!');
    console.log('Admin Account: admin@propease.com / password123');
    console.log('Owner Account: owner1@propease.com / password123');
    console.log('User Account: user@propease.com / password123');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
