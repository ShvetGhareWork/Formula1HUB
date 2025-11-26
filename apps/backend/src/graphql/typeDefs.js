const { gql } = require('graphql-tag');

const typeDefs = gql`
  type Query {
    # Drivers
    driver(id: Int!): Driver
    drivers(page: Int, limit: Int, nationality: String): DriverConnection
    
    # Constructors
    constructor(id: Int!): Constructor
    constructors(page: Int, limit: Int): ConstructorConnection
    
    # Races
    race(id: Int!): Race
    racesBySeason(year: Int!): [Race]
    
    # Seasons
    season(year: Int!): Season
    seasons: [SeasonSummary]
    
    # Leaderboard
    leaderboard(season: Int, type: LeaderboardType!): [LeaderboardEntry]
    
    # Search
    search(query: String!, type: SearchType, limit: Int): SearchResults
    
    # Current user
    me: User
  }

  type Mutation {
    # Auth
    login(email: String!, password: String!): AuthPayload
    register(name: String!, email: String!, password: String!): AuthPayload
    refreshToken(refreshToken: String!): TokenPayload
  }

  # Types
  type Driver {
    driverId: Int!
    driverRef: String!
    number: Int
    code: String
    forename: String!
    surname: String!
    fullName: String
    dob: String
    nationality: String!
    url: String
    careerStart: Int
    careerEnd: Int
    stats: DriverStats
    imageUrl: String
    bio: String
    active: Boolean
  }

  type DriverStats {
    totalRaces: Int
    totalWins: Int
    totalPodiums: Int
    totalPoles: Int
    totalPoints: Float
    totalChampionships: Int
    totalFastestLaps: Int
    avgFinishPosition: Float
    dnfCount: Int
  }

  type Constructor {
    constructorId: Int!
    constructorRef: String!
    name: String!
    nationality: String!
    url: String
    careerStart: Int
    careerEnd: Int
    stats: ConstructorStats
    logoUrl: String
    primaryColor: String
    secondaryColor: String
    active: Boolean
  }

  type ConstructorStats {
    totalRaces: Int
    totalWins: Int
    totalPodiums: Int
    totalPoles: Int
    totalPoints: Float
    totalChampionships: Int
    totalFastestLaps: Int
  }

  type Circuit {
    circuitId: Int!
    circuitRef: String!
    name: String!
    location: String!
    country: String!
    lat: Float
    lng: Float
    alt: Float
    url: String
    length: Float
    turns: Int
    lapRecord: LapRecord
    imageUrl: String
    mapUrl: String
    firstGrandPrix: Int
    numberOfTimesHeld: Int
  }

  type LapRecord {
    time: String
    driver: String
    year: Int
  }

  type Race {
    raceId: Int!
    year: Int!
    round: Int!
    name: String!
    date: String!
    time: String
    url: String
    circuit: Circuit
    results: [Result]
    summary: RaceSummary
  }

  type RaceSummary {
    winner: RaceWinner
    fastestLap: FastestLap
    polePosition: PolePosition
    totalLaps: Int
    status: String
  }

  type RaceWinner {
    driverId: Int
    name: String
  }

  type FastestLap {
    driverId: Int
    name: String
    time: String
  }

  type PolePosition {
    driverId: Int
    name: String
  }

  type Result {
    resultId: Int!
    raceId: Int!
    driver: Driver
    constructor: Constructor
    number: Int
    grid: Int!
    position: Int
    positionText: String
    points: Float
    laps: Int!
    time: String
    fastestLap: Int
    fastestLapTime: String
    fastestLapSpeed: Float
    status: String
  }

  type Season {
    year: Int!
    races: [Race]
    driverStandings: [DriverStanding]
    constructorStandings: [ConstructorStanding]
  }

  type SeasonSummary {
    year: Int!
    races: Int!
  }

  type DriverStanding {
    position: Int!
    driver: Driver
    points: Float!
    wins: Int!
  }

  type ConstructorStanding {
    position: Int!
    constructor: Constructor
    points: Float!
    wins: Int!
  }

  type User {
    id: ID!
    name: String!
    email: String!
    role: String!
    avatar: String
    favoriteDrivers: [Driver]
    favoriteConstructors: [Constructor]
  }

  # Connections (for pagination)
  type DriverConnection {
    drivers: [Driver]
    pagination: Pagination
  }

  type ConstructorConnection {
    constructors: [Constructor]
    pagination: Pagination
  }

  type Pagination {
    page: Int!
    limit: Int!
    total: Int!
    pages: Int!
  }

  # Leaderboard
  type LeaderboardEntry {
    position: Int!
    driverId: Int
    constructorId: Int
    name: String!
    points: Float!
    wins: Int!
  }

  enum LeaderboardType {
    DRIVER
    CONSTRUCTOR
  }

  # Search
  type SearchResults {
    drivers: [Driver]
    constructors: [Constructor]
    races: [Race]
    circuits: [Circuit]
  }

  enum SearchType {
    DRIVER
    CONSTRUCTOR
    RACE
    CIRCUIT
  }

  # Auth
  type AuthPayload {
    user: User!
    accessToken: String!
    refreshToken: String!
  }

  type TokenPayload {
    accessToken: String!
  }
`;

module.exports = typeDefs;
