const path = require('path');
const envPath = path.resolve(__dirname, '../../../../.env');
console.log('Loading .env from:', envPath);
const result = require('dotenv').config({ path: envPath });
if (result.error) {
  console.error('Error loading .env:', result.error);
}
console.log('MONGO_URI:', process.env.MONGO_URI);
const mongoose = require('mongoose');
const logger = require('../config/logger');
const User = require('../models/User');
const Driver = require('../models/Driver');
const Constructor = require('../models/Constructor');
const Circuit = require('../models/Circuit');

const seedData = {
  users: [
    {
      name: 'Admin User',
      email: process.env.ADMIN_EMAIL || 'admin@f1hub.com',
      password: process.env.ADMIN_PASSWORD || 'Admin@123456',
      role: 'admin',
    },
  ],
  drivers: [
    {
      driverId: 1,
      driverRef: 'hamilton',
      number: 44,
      code: 'HAM',
      forename: 'Lewis',
      surname: 'Hamilton',
      dob: new Date('1985-01-07'),
      nationality: 'British',
      url: 'http://en.wikipedia.org/wiki/Lewis_Hamilton',
      active: true,
      stats: {
        totalRaces: 310,
        totalWins: 103,
        totalPodiums: 191,
        totalPoles: 103,
        totalPoints: 4405.5,
        totalChampionships: 7,
      },
    },
    {
      driverId: 2,
      driverRef: 'verstappen',
      number: 33,
      code: 'VER',
      forename: 'Max',
      surname: 'Verstappen',
      dob: new Date('1997-09-30'),
      nationality: 'Dutch',
      url: 'http://en.wikipedia.org/wiki/Max_Verstappen',
      active: true,
      stats: {
        totalRaces: 180,
        totalWins: 54,
        totalPodiums: 97,
        totalPoles: 30,
        totalPoints: 2586.5,
        totalChampionships: 3,
      },
    },
    {
      driverId: 3,
      driverRef: 'leclerc',
      number: 16,
      code: 'LEC',
      forename: 'Charles',
      surname: 'Leclerc',
      dob: new Date('1997-10-16'),
      nationality: 'Monegasque',
      url: 'http://en.wikipedia.org/wiki/Charles_Leclerc',
      active: true,
      stats: {
        totalRaces: 120,
        totalWins: 5,
        totalPodiums: 25,
        totalPoles: 20,
        totalPoints: 1050,
        totalChampionships: 0,
      },
    },
  ],
  constructors: [
    {
      constructorId: 1,
      constructorRef: 'mercedes',
      name: 'Mercedes',
      nationality: 'German',
      url: 'http://en.wikipedia.org/wiki/Mercedes-Benz_in_Formula_One',
      active: true,
      primaryColor: '#00D2BE',
      secondaryColor: '#000000',
      stats: {
        totalRaces: 250,
        totalWins: 125,
        totalPodiums: 280,
        totalChampionships: 8,
      },
    },
    {
      constructorId: 2,
      constructorRef: 'red_bull',
      name: 'Red Bull',
      nationality: 'Austrian',
      url: 'http://en.wikipedia.org/wiki/Red_Bull_Racing',
      active: true,
      primaryColor: '#0600EF',
      secondaryColor: '#DC0000',
      stats: {
        totalRaces: 350,
        totalWins: 100,
        totalPodiums: 230,
        totalChampionships: 6,
      },
    },
    {
      constructorId: 3,
      constructorRef: 'ferrari',
      name: 'Ferrari',
      nationality: 'Italian',
      url: 'http://en.wikipedia.org/wiki/Scuderia_Ferrari',
      active: true,
      primaryColor: '#DC0000',
      secondaryColor: '#FFFFFF',
      stats: {
        totalRaces: 1050,
        totalWins: 243,
        totalPodiums: 800,
        totalChampionships: 16,
      },
    },
  ],
  circuits: [
    {
      circuitId: 1,
      circuitRef: 'monaco',
      name: 'Circuit de Monaco',
      locality: 'Monte-Carlo',
      country: 'Monaco',
      lat: 43.7347,
      lng: 7.42056,
      location: {
        type: 'Point',
        coordinates: [7.42056, 43.7347], // [lng, lat]
      },
      url: 'http://en.wikipedia.org/wiki/Circuit_de_Monaco',
      length: 3.337,
      turns: 19,
      firstGrandPrix: 1950,
    },
    {
      circuitId: 2,
      circuitRef: 'silverstone',
      name: 'Silverstone Circuit',
      locality: 'Silverstone',
      country: 'UK',
      lat: 52.0786,
      lng: -1.01694,
      location: {
        type: 'Point',
        coordinates: [-1.01694, 52.0786], // [lng, lat]
      },
      url: 'http://en.wikipedia.org/wiki/Silverstone_Circuit',
      length: 5.891,
      turns: 18,
      firstGrandPrix: 1950,
    },
    {
      circuitId: 3,
      circuitRef: 'monza',
      name: 'Autodromo Nazionale di Monza',
      locality: 'Monza',
      country: 'Italy',
      lat: 45.6156,
      lng: 9.28111,
      location: {
        type: 'Point',
        coordinates: [9.28111, 45.6156], // [lng, lat]
      },
      url: 'http://en.wikipedia.org/wiki/Autodromo_Nazionale_Monza',
      length: 5.793,
      turns: 11,
      firstGrandPrix: 1950,
    },
  ],
};

const seed = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    logger.info('Connected to MongoDB');

    // Clear existing data (optional - comment out in production)
    await User.deleteMany({ email: { $in: seedData.users.map(u => u.email) } });
    logger.info('Cleared existing seed users');

    // Seed users
    for (const userData of seedData.users) {
      const existingUser = await User.findOne({ email: userData.email });
      if (!existingUser) {
        await User.create(userData);
        logger.info(`Created user: ${userData.email}`);
      } else {
        logger.info(`User already exists: ${userData.email}`);
      }
    }

    // Seed drivers
    for (const driverData of seedData.drivers) {
      await Driver.findOneAndUpdate(
        { driverId: driverData.driverId },
        driverData,
        { upsert: true, new: true }
      );
      logger.info(`Upserted driver: ${driverData.forename} ${driverData.surname}`);
    }

    // Seed constructors
    for (const constructorData of seedData.constructors) {
      await Constructor.findOneAndUpdate(
        { constructorId: constructorData.constructorId },
        constructorData,
        { upsert: true, new: true }
      );
      logger.info(`Upserted constructor: ${constructorData.name}`);
    }

    // Seed circuits
    for (const circuitData of seedData.circuits) {
      await Circuit.findOneAndUpdate(
        { circuitId: circuitData.circuitId },
        circuitData,
        { upsert: true, new: true }
      );
      logger.info(`Upserted circuit: ${circuitData.name}`);
    }

    logger.info('✅ Seed completed successfully');
    process.exit(0);
  } catch (error) {
    console.error('Seed error details:', error);
    logger.error('Seed error:', error);
    process.exit(1);
  }
};

seed();
