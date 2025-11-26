const mongoose = require('mongoose');

const qualifyingSchema = new mongoose.Schema(
  {
    qualifyId: {
      type: Number,
      required: true,
      unique: true,
      index: true,
    },
    raceId: {
      type: Number,
      required: true,
      ref: 'Race',
      index: true,
    },
    driverId: {
      type: Number,
      required: true,
      ref: 'Driver',
      index: true,
    },
    constructorId: {
      type: Number,
      required: true,
      ref: 'Constructor',
      index: true,
    },
    number: {
      type: Number,
      required: true,
    },
    position: {
      type: Number,
      index: true,
    },
    q1: {
      type: String,
    },
    q2: {
      type: String,
    },
    q3: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

// Compound indexes
qualifyingSchema.index({ raceId: 1, position: 1 });
qualifyingSchema.index({ raceId: 1, driverId: 1 }, { unique: true });
qualifyingSchema.index({ driverId: 1, raceId: 1 });

const Qualifying = mongoose.model('Qualifying', qualifyingSchema);

module.exports = Qualifying;
