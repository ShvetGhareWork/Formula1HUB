const mongoose = require('mongoose');

const lapTimeSchema = new mongoose.Schema(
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
    lap: {
      type: Number,
      required: true,
      index: true,
    },
    position: {
      type: Number,
      required: true,
    },
    time: {
      type: String,
      required: true,
    },
    milliseconds: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Compound indexes for efficient queries
lapTimeSchema.index({ raceId: 1, lap: 1 });
lapTimeSchema.index({ raceId: 1, driverId: 1, lap: 1 }, { unique: true });
lapTimeSchema.index({ driverId: 1, raceId: 1 });
lapTimeSchema.index({ milliseconds: 1 });

const LapTime = mongoose.model('LapTime', lapTimeSchema);

module.exports = LapTime;
