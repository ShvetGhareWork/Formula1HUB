const mongoose = require('mongoose');

const resultSchema = new mongoose.Schema(
  {
    resultId: {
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
    },
    grid: {
      type: Number,
      required: true,
    },
    position: {
      type: Number,
      index: true,
    },
    positionText: {
      type: String,
    },
    positionOrder: {
      type: Number,
      required: true,
    },
    points: {
      type: Number,
      default: 0,
    },
    laps: {
      type: Number,
      required: true,
    },
    time: {
      type: String,
    },
    milliseconds: {
      type: Number,
    },
    fastestLap: {
      type: Number,
    },
    rank: {
      type: Number,
    },
    fastestLapTime: {
      type: String,
    },
    fastestLapSpeed: {
      type: Number,
    },
    statusId: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Compound indexes
resultSchema.index({ raceId: 1, position: 1 });
resultSchema.index({ driverId: 1, raceId: 1 });
resultSchema.index({ constructorId: 1, raceId: 1 });
resultSchema.index({ raceId: 1, driverId: 1 }, { unique: true });

// Virtual populate
resultSchema.virtual('race', {
  ref: 'Race',
  localField: 'raceId',
  foreignField: 'raceId',
  justOne: true,
});

resultSchema.virtual('driver', {
  ref: 'Driver',
  localField: 'driverId',
  foreignField: 'driverId',
  justOne: true,
});

resultSchema.virtual('constructorEntity', {
  ref: 'Constructor',
  localField: 'constructorId',
  foreignField: 'constructorId',
  justOne: true,
});

const Result = mongoose.model('Result', resultSchema);

module.exports = Result;
