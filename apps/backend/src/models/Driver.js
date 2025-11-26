const mongoose = require('mongoose');

/**
 * @swagger
 * components:
 *   schemas:
 *     Driver:
 *       type: object
 *       properties:
 *         driverId:
 *           type: string
 *         driverRef:
 *           type: string
 *         number:
 *           type: number
 *         code:
 *           type: string
 *         forename:
 *           type: string
 *         surname:
 *           type: string
 *         dob:
 *           type: string
 *           format: date
 *         nationality:
 *           type: string
 */

const driverSchema = new mongoose.Schema(
  {
    driverId: {
      type: Number,
      required: true,
      unique: true,
      index: true,
    },
    driverRef: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    number: {
      type: Number,
      sparse: true,
    },
    code: {
      type: String,
      maxlength: 3,
      uppercase: true,
    },
    forename: {
      type: String,
      required: true,
    },
    surname: {
      type: String,
      required: true,
    },
    fullName: {
      type: String,
      index: 'text',
    },
    dob: {
      type: Date,
    },
    nationality: {
      type: String,
      required: true,
    },
    url: {
      type: String,
    },
    // Career statistics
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
      avgFinishPosition: { type: Number },
      dnfCount: { type: Number, default: 0 },
    },
    // Metadata
    imageUrl: String,
    bio: String,
    active: {
      type: Boolean,
      default: false,
    },
    // Extended stats from CSV
    seasons: String,
    championships: Number,
    raceEntries: Number,
    raceStarts: Number,
    polePositions: Number,
    raceWins: Number,
    podiums: Number,
    fastestLaps: Number,
    points: Number,
    isActive: String,
    championshipYears: String,
    decade: String,
    poleRate: String,
    startRate: String,
    winRate: String,
    podiumRate: String,
    fastestLapRate: String,
    pointsPerEntry: String,
    yearsActive: String,
    champion: String,
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Indexes
driverSchema.index({ surname: 1, forename: 1 });
driverSchema.index({ nationality: 1 });
driverSchema.index({ 'stats.totalWins': -1 });
driverSchema.index({ 'stats.totalChampionships': -1 });

// Virtual for full name
driverSchema.virtual('name').get(function () {
  return `${this.forename} ${this.surname}`;
});

// Pre-save middleware to set fullName
driverSchema.pre('save', function (next) {
  this.fullName = `${this.forename} ${this.surname}`;
  next();
});

// Methods
driverSchema.methods.updateStats = async function () {
  const Result = mongoose.model('Result');
  const Qualifying = mongoose.model('Qualifying');

  const results = await Result.find({ driverId: this.driverId });
  
  this.stats.totalRaces = results.length;
  this.stats.totalWins = results.filter(r => r.position === 1).length;
  this.stats.totalPodiums = results.filter(r => r.position <= 3).length;
  
  const qualifyings = await Qualifying.find({ driverId: this.driverId });
  this.stats.totalPoles = qualifyings.filter(q => q.position === 1).length;
  
  this.stats.totalPoints = results.reduce((sum, r) => sum + (r.points || 0), 0);
  
  const finishes = results.filter(r => r.position > 0);
  if (finishes.length > 0) {
    this.stats.avgFinishPosition = 
      finishes.reduce((sum, r) => sum + r.position, 0) / finishes.length;
  }
  
  this.stats.dnfCount = results.filter(r => !r.position || r.position === 0).length;
  
  await this.save();
};

const Driver = mongoose.model('Driver', driverSchema);

module.exports = Driver;
