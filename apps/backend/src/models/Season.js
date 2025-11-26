const mongoose = require('mongoose');

const seasonSchema = new mongoose.Schema(
  {
    year: {
      type: Number,
      required: true,
      unique: true,
      index: true,
    },
    url: {
      type: String,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Virtual for races in this season
seasonSchema.virtual('races', {
  ref: 'Race',
  localField: 'year',
  foreignField: 'year',
});

const Season = mongoose.model('Season', seasonSchema);

module.exports = Season;
