// Test setup file
process.env.NODE_ENV = 'test';
process.env.MONGO_URI = 'mongodb://localhost:27017/f1hub_test';
process.env.REDIS_URL = 'redis://localhost:6379';
process.env.JWT_SECRET = 'test-secret';
process.env.JWT_REFRESH_SECRET = 'test-refresh-secret';

// Global test timeout
jest.setTimeout(10000);

// Cleanup after all tests
afterAll(async () => {
  // Close database connections
  const mongoose = require('mongoose');
  await mongoose.connection.close();
});
