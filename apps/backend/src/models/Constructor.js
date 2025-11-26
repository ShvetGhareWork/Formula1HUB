const mongoose = require('mongoose');

const constructorSchema = new mongoose.Schema(
  {
    constructorId: {
      type: Number,
      required: true,
      unique: true,
      index: true,
    },
    constructorRef: {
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
    nationality: {
      type: String,
      required: true,
    },
    url: {
      type: String,
    },
    // Career info
    careerStart: {
      type: Number,
    },
    careerEnd: {
      type: Number,
    },
    // Aggregated stats
    stats: {
      totalRaces: { type: Number, default: 0 },
      totalWins: { type: Number, default: 0 },
      totalPodiums: { type: Number, default: 0 },
      totalPoles: { type: Number, default: 0 },
      totalPoints: { type: Number, default: 0 },
      totalChampionships: { type: Number, default: 0 },
      totalFastestLaps: { type: Number, default: 0 },
    },
    // Metadata
    logoUrl: String,
    primaryColor: String,
    secondaryColor: String,
    active: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Indexes
constructorSchema.index({ name: 1 });
constructorSchema.index({ nationality: 1 });
constructorSchema.index({ 'stats.totalWins': -1 });
constructorSchema.index({ 'stats.totalChampionships': -1 });

// Methods
constructorSchema.methods.updateStats = async function () {
  const Result = mongoose.model('Result');
  const Qualifying = mongoose.model('Qualifying');

  const results = await Result.find({ constructorId: this.constructorId });
  
  this.stats.totalRaces = results.length;
  this.stats.totalWins = results.filter(r => r.position === 1).length;
  this.stats.totalPodiums = results.filter(r => r.position <= 3).length;
  this.stats.totalPoints = results.reduce((sum, r) => sum + (r.points || 0), 0);
  
  const qualifyings = await Qualifying.find({ constructorId: this.constructorId });
  this.stats.totalPoles = qualifyings.filter(q => q.position === 1).length;
  
  await this.save();
};

const Constructor = mongoose.model('Constructor', constructorSchema);

module.exports = Constructor;
