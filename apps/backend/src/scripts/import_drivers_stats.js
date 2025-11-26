const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load env vars
const envPath = path.resolve(__dirname, '../../../../.env');
dotenv.config({ path: envPath });

const Driver = require('../models/Driver');
const logger = require('../config/logger');

const CSV_PATH = path.resolve(__dirname, '../../../../etl/input/dataset4-drivers-stats/F1DriversDataset.csv');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');
  } catch (err) {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  }
};

const parseCSV = (filePath) => {
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n').filter(line => line.trim());
  const headers = lines[0].split(',').map(h => h.trim());
  
  return lines.slice(1).map(line => {
    // Handle quoted values if any (simple split for now, assuming no commas in values)
    // Better regex for CSV splitting: /,(?=(?:(?:[^"]*"){2})*[^"]*$)/
    const values = line.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/).map(v => v.trim().replace(/^"|"$/g, ''));
    
    const row = {};
    headers.forEach((header, index) => {
      row[header] = values[index];
    });
    return row;
  });
};

const importData = async () => {
  await connectDB();

  try {
    console.log(`Reading CSV from ${CSV_PATH}...`);
    const rows = parseCSV(CSV_PATH);
    console.log(`Found ${rows.length} drivers.`);

    let imported = 0;
    let updated = 0;

    for (const row of rows) {
      if (!row.Driver) continue;

      // Parse name
      const nameParts = row.Driver.split(' ').filter(p => p.trim());
      let forename, surname;
      
      if (nameParts.length === 0) {
        console.warn(`Skipping row with empty name: ${JSON.stringify(row)}`);
        continue;
      } else if (nameParts.length === 1) {
        forename = nameParts[0];
        surname = '-'; // Placeholder to satisfy required field
      } else {
        surname = nameParts.pop();
        forename = nameParts.join(' ');
      }
      
      const driverRef = row.Driver.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');

     const driverData = {
  driverRef: driverRef || "-",
  forename: forename || "-",
  surname: surname || "-",
  nationality: row.Nationality || "-",
  number: row.Number && !isNaN(parseInt(row.Number)) ? parseInt(row.Number) : null,
  code: row.Code || null,
  dob: row.DOB ? new Date(row.DOB) : null,
  url: row.Driver
    ? `https://en.wikipedia.org/wiki/${row.Driver.replace(/\s+/g, '_')}`
    : "-",
  active: row.Years_Active
    ? row.Years_Active.includes('2024')
    : false,
  
  // CSV/driver fields
  seasons: row.Seasons || "-",
  championships: parseInt(row.Championships) || 0,
  raceEntries: parseInt(row.Race_Entries) || 0,
  raceStarts: parseInt(row.Race_Starts) || 0,
  polePositions: parseInt(row.Pole_Positions) || 0,
  raceWins: parseInt(row.Race_Wins) || 0,
  podiums: parseInt(row.Podiums) || 0,
  fastestLaps: parseInt(row.Fastest_Laps) || 0,
  points: parseFloat(row.Points) || 0,
  isActive: row.Active || "-",                       // string from CSV
  championshipYears: row["Championship Years"] || "-", 
  decade: row.Decade || "-",
  poleRate: row.Pole_Rate || "-",
  startRate: row.Start_Rate || "-",
  winRate: row.Win_Rate || "-",
  podiumRate: row.Podium_Rate || "-",
  fastestLapRate: row.FastestLap_Rate || "-",
  pointsPerEntry: row.Points_Per_Entry || "-",
  yearsActive: row.Years_Active || "-",
  champion: row.Champion || "-",
  
  // optional stats object for numeric aggregations
  stats: {
    totalRaces: parseInt(row.Race_Entries) || 0,
    totalWins: parseInt(row.Race_Wins) || 0,
    totalPodiums: parseInt(row.Podiums) || 0,
    totalPoles: parseInt(row.Pole_Positions) || 0,
    totalPoints: parseFloat(row.Points) || 0,
    totalChampionships: parseInt(row.Championships) || 0,
    totalFastestLaps: parseInt(row.Fastest_Laps) || 0,
  },
};


      // Generate a unique ID if not exists (using hash or random for now, or finding max)
      // Since we don't have driverId in CSV, we need to be careful.
      // We'll try to find by driverRef first.
      
      let driver = await Driver.findOne({ driverRef });
      
      if (driver) {
        // Update
        Object.assign(driver, driverData);
        await driver.save();
        updated++;
      } else {
        // Create new
        // Find max driverId
        const lastDriver = await Driver.findOne().sort('-driverId');
        const nextId = (lastDriver?.driverId || 0) + 1;
        
        driverData.driverId = nextId;
        await Driver.create(driverData);
        imported++;
      }
      
      if ((imported + updated) % 50 === 0) {
        console.log(`Processed ${imported + updated} drivers...`);
      }
    }

    console.log('Import completed!');
    console.log(`New: ${imported}`);
    console.log(`Updated: ${updated}`);

  } catch (error) {
    console.error('Import failed:', error);
  } finally {
    await mongoose.disconnect();
    process.exit();
  }
};

importData();
