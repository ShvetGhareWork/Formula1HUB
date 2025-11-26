const mongoose = require('mongoose');

const pitStopSchema = new mongoose.Schema(
  {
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
    stop: {
      type: Number,
      required: true,
    },
    lap: {
      type: Number,
      required: true,
    },
    time: {
      type: String,
      required: true,
    },
    duration: {
      type: String,
    },
    milliseconds: {
      type: Number,
    },
  },
  {
    timestamps: true,
  }
);

// Compound indexes
pitStopSchema.index({ raceId: 1, driverId: 1, stop: 1 }, { unique: true });
pitStopSchema.index({ raceId: 1, lap: 1 });
pitStopSchema.index({ driverId: 1, raceId: 1 });
pitStopSchema.index({ milliseconds: 1 });

const PitStop = mongoose.model('PitStop', pitStopSchema);

module.exports = PitStop;
