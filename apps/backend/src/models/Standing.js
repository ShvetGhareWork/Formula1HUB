const mongoose = require('mongoose');

const standingSchema = new mongoose.Schema(
  {
    year: {
      type: Number,
      required: true,
      index: true,
    },
    type: {
      type: String,
      enum: ['driver', 'constructor'],
      required: true,
      index: true,
    },
    // Driver standings
    driverStandings: [
      {
        position: Number,
        driverId: {
          type: Number,
          ref: 'Driver',
        },
        points: Number,
        wins: Number,
      },
    ],
    // Constructor standings
    constructorStandings: [
      {
        position: Number,
        constructorId: {
          type: Number,
          ref: 'Constructor',
        },
        points: Number,
        wins: Number,
      },
    ],
  },
  {
    timestamps: true,
  }
);

// Compound unique index
standingSchema.index({ year: 1, type: 1 }, { unique: true });

const Standing = mongoose.model('Standing', standingSchema);

module.exports = Standing;
