const Queue = require('bull');
const logger = require('../config/logger');
const Driver = require('../models/Driver');
const Constructor = require('../models/Constructor');

// Create queue
const statsQueue = new Queue('stats-rebuild', process.env.BULL_REDIS_URL || 'redis://localhost:6379');

// Process jobs
statsQueue.process('rebuild-driver-stats', async (job) => {
  logger.info('Starting driver stats rebuild job');
  
  const drivers = await Driver.find();
  let count = 0;

  for (const driver of drivers) {
    await driver.updateStats();
    count++;
    job.progress((count / drivers.length) * 100);
  }

  logger.info(`Rebuilt stats for ${count} drivers`);
  return { driversUpdated: count };
});

statsQueue.process('rebuild-constructor-stats', async (job) => {
  logger.info('Starting constructor stats rebuild job');
  
  const constructors = await Constructor.find();
  let count = 0;

  for (const constructor of constructors) {
    await constructor.updateStats();
    count++;
    job.progress((count / constructors.length) * 100);
  }

  logger.info(`Rebuilt stats for ${count} constructors`);
  return { constructorsUpdated: count };
});

// Event listeners
statsQueue.on('completed', (job, result) => {
  logger.info(`Job ${job.id} completed:`, result);
});

statsQueue.on('failed', (job, err) => {
  logger.error(`Job ${job.id} failed:`, err);
});

// Schedule recurring jobs (runs daily at 2 AM)
if (process.env.ENABLE_BACKGROUND_JOBS === 'true') {
  statsQueue.add(
    'rebuild-driver-stats',
    {},
    {
      repeat: { cron: '0 2 * * *' },
      removeOnComplete: true,
      removeOnFail: false,
    }
  );

  statsQueue.add(
    'rebuild-constructor-stats',
    {},
    {
      repeat: { cron: '0 2 * * *' },
      removeOnComplete: true,
      removeOnFail: false,
    }
  );

  logger.info('Background jobs scheduled');
}

module.exports = statsQueue;
