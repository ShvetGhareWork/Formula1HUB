const mongoose = require('mongoose');

const raceSchema = new mongoose.Schema(
  {
    raceId: {
      type: Number,
      required: true,
      unique: true,
      index: true,
    },
    year: {
      type: Number,
      required: true,
      index: true,
    },
    round: {
      type: Number,
      required: true,
    },
    circuitId: {
      type: Number,
      required: true,
      ref: 'Circuit',
    },
    name: {
      type: String,
      required: true,
      index: 'text',
    },
    date: {
      type: Date,
      required: true,
      index: true,
    },
    time: {
      type: String,
    },
    url: {
      type: String,
    },
    // Practice sessions
    fp1_date: Date,
    fp1_time: String,
    fp2_date: Date,
    fp2_time: String,
    fp3_date: Date,
    fp3_time: String,
    // Qualifying
    quali_date: Date,
    quali_time: String,
    // Sprint (if applicable)
    sprint_date: Date,
    sprint_time: String,
    // Race summary
    summary: {
      winner: {
        driverId: Number,
        name: String,
      },
      fastestLap: {
        driverId: Number,
        name: String,
        time: String,
      },
      polePosition: {
        driverId: Number,
        name: String,
      },
      totalLaps: Number,
      status: {
        type: String,
        enum: ['scheduled', 'completed', 'cancelled', 'postponed'],
        default: 'scheduled',
      },
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Compound indexes
raceSchema.index({ year: 1, round: 1 }, { unique: true });
raceSchema.index({ circuitId: 1, year: 1 });
raceSchema.index({ date: -1 });

// Virtual populate for circuit details
raceSchema.virtual('circuit', {
  ref: 'Circuit',
  localField: 'circuitId',
  foreignField: 'circuitId',
  justOne: true,
});

// Virtual populate for results
raceSchema.virtual('results', {
  ref: 'Result',
  localField: 'raceId',
  foreignField: 'raceId',
});

const Race = mongoose.model('Race', raceSchema);

module.exports = Race;
