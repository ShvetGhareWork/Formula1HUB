const mongoose = require('mongoose');

const circuitSchema = new mongoose.Schema(
  {
    circuitId: {
      type: Number,
      required: true,
      unique: true,
      index: true,
    },
    circuitRef: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
      index: 'text',
    },
    locality: {
      type: String,
      required: true,
    },
    country: {
      type: String,
      required: true,
      index: true,
    },
    location: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point',
      },
      coordinates: {
        type: [Number],
        required: true,
      },
    },
    lat: {
      type: Number,
    },
    lng: {
      type: Number,
    },
    alt: {
      type: Number,
    },
    url: {
      type: String,
    },
    // Circuit details
    length: {
      type: Number, // in kilometers
    },
    turns: {
      type: Number,
    },
    lapRecord: {
      time: String,
      driver: String,
      year: Number,
    },
    // Metadata
    imageUrl: String,
    mapUrl: String,
    firstGrandPrix: Number,
    numberOfTimesHeld: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Indexes
// circuitSchema.index({ country: 1 });
circuitSchema.index({ location: '2dsphere' });

// Geospatial index for location queries
circuitSchema.index({ lat: 1, lng: 1 });

const Circuit = mongoose.model('Circuit', circuitSchema);

module.exports = Circuit;
