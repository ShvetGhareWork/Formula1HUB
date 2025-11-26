const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const csv = require('csv-parse/sync');

// Load env vars
const envPath = path.resolve(__dirname, '../../../../.env');
dotenv.config({ path: envPath });

const Constructor = require('../models/Constructor');
const Season = require('../models/Season');
const Race = require('../models/Race');
const Circuit = require('../models/Circuit');
const logger = require('../config/logger');

const DATASET1_DIR = path.resolve(__dirname, '../../../../etl/input/dataset1-championship-1950-2020');
const DATASET2_DIR = path.resolve(__dirname, '../../../../etl/input/dataset2-race-data-1950-2017');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');
  } catch (err) {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  }
};

const readCSV = (filePath) => {
  const content = fs.readFileSync(filePath, 'utf-8');
  return csv.parse(content, {
    columns: true,
    skip_empty_lines: true,
    trim: true,
  });
};

const importConstructors = async () => {
  console.log('Importing Constructors...');
  const rows = readCSV(path.join(DATASET1_DIR, 'constructors.csv'));
  let count = 0;
  
  for (const row of rows) {
    await Constructor.findOneAndUpdate(
      { constructorId: parseInt(row.constructorId) },
      {
        constructorId: parseInt(row.constructorId),
        constructorRef: row.constructorRef,
        name: row.name,
        nationality: row.nationality,
        url: row.url,
      },
      { upsert: true, new: true }
    );
    count++;
    if (count % 50 === 0) process.stdout.write('.');
  }
  console.log(`\nImported ${count} constructors.`);
};

const importSeasons = async () => {
  console.log('Importing Seasons...');
  const rows = readCSV(path.join(DATASET1_DIR, 'seasons.csv'));
  let count = 0;

  for (const row of rows) {
    await Season.findOneAndUpdate(
      { year: parseInt(row.year) },
      {
        year: parseInt(row.year),
        url: row.url,
      },
      { upsert: true, new: true }
    );
    count++;
    if (count % 10 === 0) process.stdout.write('.');
  }
  console.log(`\nImported ${count} seasons.`);
};

const importCircuits = async () => {
  console.log('Importing Circuits (Dataset 2)...');
  const rows = readCSV(path.join(DATASET2_DIR, 'circuits.csv'));
  let count = 0;

  for (const row of rows) {
    await Circuit.findOneAndUpdate(
      { circuitId: parseInt(row.circuitId) },
      {
        circuitId: parseInt(row.circuitId),
        circuitRef: row.circuitRef,
        name: row.name,
        locality: row.location, // CSV 'location' is the city/locality
        country: row.country,
        lat: parseFloat(row.lat),
        lng: parseFloat(row.lng),
        location: {
          type: 'Point',
          coordinates: [parseFloat(row.lng), parseFloat(row.lat)], // GeoJSON is [lng, lat]
        },
        alt: row.alt ? parseInt(row.alt) : null,
        url: row.url,
      },
      { upsert: true, new: true }
    );
    count++;
    if (count % 10 === 0) process.stdout.write('.');
  }
  console.log(`\nImported ${count} circuits.`);
};

const importRaces = async () => {
  console.log('Importing Races...');
  const rows = readCSV(path.join(DATASET1_DIR, 'races.csv'));
  let count = 0;

  for (const row of rows) {
    const raceData = {
      raceId: parseInt(row.raceId),
      year: parseInt(row.year),
      round: parseInt(row.round),
      circuitId: parseInt(row.circuitId),
      name: row.name,
      date: new Date(row.date),
      time: row.time === '\\N' ? null : row.time,
      url: row.url,
    };

    // Handle optional fields if present in CSV
    if (row.fp1_date && row.fp1_date !== '\\N') raceData.fp1_date = new Date(row.fp1_date);
    if (row.fp1_time && row.fp1_time !== '\\N') raceData.fp1_time = row.fp1_time;
    if (row.fp2_date && row.fp2_date !== '\\N') raceData.fp2_date = new Date(row.fp2_date);
    if (row.fp2_time && row.fp2_time !== '\\N') raceData.fp2_time = row.fp2_time;
    if (row.fp3_date && row.fp3_date !== '\\N') raceData.fp3_date = new Date(row.fp3_date);
    if (row.fp3_time && row.fp3_time !== '\\N') raceData.fp3_time = row.fp3_time;
    if (row.quali_date && row.quali_date !== '\\N') raceData.quali_date = new Date(row.quali_date);
    if (row.quali_time && row.quali_time !== '\\N') raceData.quali_time = row.quali_time;
    if (row.sprint_date && row.sprint_date !== '\\N') raceData.sprint_date = new Date(row.sprint_date);
    if (row.sprint_time && row.sprint_time !== '\\N') raceData.sprint_time = row.sprint_time;

    await Race.findOneAndUpdate(
      { raceId: parseInt(row.raceId) },
      raceData,
      { upsert: true, new: true }
    );
    count++;
    if (count % 50 === 0) process.stdout.write('.');
  }
  console.log(`\nImported ${count} races.`);
};

const run = async () => {
  await connectDB();
  
  try {
    await importConstructors();
    await importSeasons();
    await importCircuits();
    await importRaces();
    console.log('All imports completed successfully!');
  } catch (err) {
    console.error('Import failed:', err);
  } finally {
    await mongoose.disconnect();
    process.exit();
  }
};

run();
