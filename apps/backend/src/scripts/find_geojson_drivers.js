const path = require('path');
const envPath = path.resolve(__dirname, '../../../../.env');
require('dotenv').config({ path: envPath });
const mongoose = require('mongoose');
const Driver = require('../models/Driver');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');
  } catch (err) {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  }
};

const findGeoJSONDrivers = async () => {
  await connectDB();

  try {
    // Get all drivers
    const drivers = await Driver.find({}).lean();
    console.log(`Scanning ${drivers.length} drivers from MongoDB...`);

    let foundCount = 0;

    for (const driver of drivers) {
      // Check all fields recursively
      const checkObject = (obj, path = '', driverId) => {
        if (!obj || typeof obj !== 'object') return;
        
        if (obj.type && obj.coordinates && Array.isArray(obj.coordinates)) {
          console.log(`\n[Driver ID ${driverId}] Found GeoJSON at "${path}":`);
          console.log(JSON.stringify(obj, null, 2));
          foundCount++;
        }

        for (const key in obj) {
          if (Object.prototype.hasOwnProperty.call(obj, key)) {
            const value = obj[key];
            const newPath = path ? `${path}.${key}` : key;
            
            if (typeof value === 'object' && value !== null) {
              checkObject(value, newPath, driverId);
            }
          }
        }
      };

      checkObject(driver, '', driver.driverId);
    }

    if (foundCount === 0) {
      console.log('\nNo GeoJSON objects found in any driver records.');
    } else {
      console.log(`\nTotal drivers with GeoJSON: ${foundCount}`);
    }

  } catch (error) {
    console.error('Error:', error);
  } finally {
    await mongoose.disconnect();
    process.exit();
  }
};

findGeoJSONDrivers();
