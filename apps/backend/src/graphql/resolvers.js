const jwt = require('jsonwebtoken');
const {
  Driver,
  Constructor,
  Circuit,
  Race,
  Result,
  Standing,
  User,
} = require('../models');

const resolvers = {
  Query: {
    // Drivers
    driver: async (_, { id }) => {
      return await Driver.findOne({ driverId: id });
    },

    drivers: async (_, { page = 1, limit = 20, nationality }) => {
      const query = nationality ? { nationality } : {};
      const skip = (page - 1) * limit;

      const [drivers, total] = await Promise.all([
        Driver.find(query).skip(skip).limit(limit).lean(),
        Driver.countDocuments(query),
      ]);

      return {
        drivers,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      };
    },

    // Constructors
    constructor: async (_, { id }) => {
      return await Constructor.findOne({ constructorId: id });
    },

    constructors: async (_, { page = 1, limit = 20 }) => {
      const skip = (page - 1) * limit;

      const [constructors, total] = await Promise.all([
        Constructor.find().skip(skip).limit(limit).lean(),
        Constructor.countDocuments(),
      ]);

      return {
        constructors,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      };
    },

    // Races
    race: async (_, { id }) => {
      return await Race.findOne({ raceId: id }).populate('circuit');
    },

    racesBySeason: async (_, { year }) => {
      return await Race.find({ year }).sort({ round: 1 }).populate('circuit');
    },

    // Seasons
    season: async (_, { year }) => {
      const races = await Race.find({ year }).sort({ round: 1 }).populate('circuit');

      const [driverStandings, constructorStandings] = await Promise.all([
        Standing.findOne({ year, type: 'driver' }),
        Standing.findOne({ year, type: 'constructor' }),
      ]);

      return {
        year,
        races,
        driverStandings: driverStandings?.driverStandings || [],
        constructorStandings: constructorStandings?.constructorStandings || [],
      };
    },

    seasons: async () => {
      const seasons = await Race.aggregate([
        {
          $group: {
            _id: '$year',
            races: { $sum: 1 },
          },
        },
        { $sort: { _id: -1 } },
        {
          $project: {
            year: '$_id',
            races: 1,
            _id: 0,
          },
        },
      ]);

      return seasons;
    },

    // Leaderboard
    leaderboard: async (_, { season, type }) => {
      const standing = await Standing.findOne({
        year: season,
        type: type.toLowerCase(),
      });

      if (!standing) return [];

      if (type === 'DRIVER') {
        return standing.driverStandings.map((s) => ({
          position: s.position,
          driverId: s.driverId,
          name: s.driverId?.toString(),
          points: s.points,
          wins: s.wins,
        }));
      } else {
        return standing.constructorStandings.map((s) => ({
          position: s.position,
          constructorId: s.constructorId,
          name: s.constructorId?.toString(),
          points: s.points,
          wins: s.wins,
        }));
      }
    },

    // Search
    search: async (_, { query, type, limit = 10 }) => {
      const searchRegex = new RegExp(query, 'i');
      const results = {};

      if (!type || type === 'DRIVER') {
        results.drivers = await Driver.find({
          $or: [
            { forename: searchRegex },
            { surname: searchRegex },
            { fullName: searchRegex },
          ],
        }).limit(limit);
      }

      if (!type || type === 'CONSTRUCTOR') {
        results.constructors = await Constructor.find({
          name: searchRegex,
        }).limit(limit);
      }

      if (!type || type === 'RACE') {
        results.races = await Race.find({
          name: searchRegex,
        })
          .limit(limit)
          .populate('circuit');
      }

      if (!type || type === 'CIRCUIT') {
        results.circuits = await Circuit.find({
          $or: [{ name: searchRegex }, { location: searchRegex }, { country: searchRegex }],
        }).limit(limit);
      }

      return results;
    },

    // Current user
    me: async (_, __, { user }) => {
      if (!user) return null;
      return await User.findById(user.id)
        .populate('favoriteDrivers')
        .populate('favoriteConstructors');
    },
  },

  Mutation: {
    // Login
    login: async (_, { email, password }) => {
      const user = await User.findOne({ email }).select('+password');

      if (!user || !user.active) {
        throw new Error('Invalid credentials');
      }

      const isMatch = await user.comparePassword(password);
      if (!isMatch) {
        throw new Error('Invalid credentials');
      }

      const accessToken = jwt.sign(
        { id: user._id, email: user.email, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRE || '15m' }
      );

      const refreshToken = jwt.sign(
        { id: user._id },
        process.env.JWT_REFRESH_SECRET,
        { expiresIn: process.env.JWT_REFRESH_EXPIRE || '7d' }
      );

      user.refreshToken = refreshToken;
      user.lastLogin = new Date();
      await user.save();

      return {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
        accessToken,
        refreshToken,
      };
    },

    // Register
    register: async (_, { name, email, password }) => {
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        throw new Error('User already exists');
      }

      const user = await User.create({ name, email, password });

      const accessToken = jwt.sign(
        { id: user._id, email: user.email, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRE || '15m' }
      );

      const refreshToken = jwt.sign(
        { id: user._id },
        process.env.JWT_REFRESH_SECRET,
        { expiresIn: process.env.JWT_REFRESH_EXPIRE || '7d' }
      );

      user.refreshToken = refreshToken;
      await user.save();

      return {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
        accessToken,
        refreshToken,
      };
    },

    // Refresh token
    refreshToken: async (_, { refreshToken }) => {
      const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
      const user = await User.findById(decoded.id).select('+refreshToken');

      if (!user || user.refreshToken !== refreshToken) {
        throw new Error('Invalid refresh token');
      }

      const accessToken = jwt.sign(
        { id: user._id, email: user.email, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRE || '15m' }
      );

      return { accessToken };
    },
  },

  // Field resolvers
  Race: {
    circuit: async (race) => {
      if (race.circuit) return race.circuit;
      return await Circuit.findOne({ circuitId: race.circuitId });
    },
    results: async (race) => {
      return await Result.find({ raceId: race.raceId })
        .sort({ position: 1 })
        .populate('driver')
        .populate('constructorEntity');
    },
  },

  Result: {
    driver: async (result) => {
      if (result.driver) return result.driver;
      return await Driver.findOne({ driverId: result.driverId });
    },
    constructor: async (result) => {
      // Check for populated virtual (renamed to constructorEntity to avoid collision)
      if (result.constructorEntity) return result.constructorEntity;
      return await Constructor.findOne({ constructorId: result.constructorId });
    },
  },

  DriverStanding: {
    driver: async (standing) => {
      return await Driver.findOne({ driverId: standing.driverId });
    },
  },

  ConstructorStanding: {
    constructor: async (standing) => {
      return await Constructor.findOne({ constructorId: standing.constructorId });
    },
  },

  User: {
    favoriteDrivers: async (user) => {
      if (user.favoriteDrivers && user.favoriteDrivers.length > 0) {
        return await Driver.find({ driverId: { $in: user.favoriteDrivers } });
      }
      return [];
    },
    favoriteConstructors: async (user) => {
      if (user.favoriteConstructors && user.favoriteConstructors.length > 0) {
        return await Constructor.find({ constructorId: { $in: user.favoriteConstructors } });
      }
      return [];
    },
  },
};

module.exports = resolvers;
