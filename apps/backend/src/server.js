const path = require('path');
if (!process.env.MONGO_URI) {
  require('dotenv').config({ path: path.resolve(__dirname, '../../../.env') });
}
const express = require('express');
const { ApolloServer } = require('@apollo/server');
const { expressMiddleware } = require('@apollo/server/express4');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const bodyParser = require('body-parser');

const connectDB = require('./config/database');
const logger = require('./config/logger');
const { typeDefs, resolvers } = require('./graphql');
const { authMiddleware } = require('./middleware/auth');
const rateLimiter = require('./middleware/rateLimiter');

// Import routes
const authRoutes = require('./routes/auth');
const seasonRoutes = require('./routes/seasons');
const raceRoutes = require('./routes/races');
const driverRoutes = require('./routes/drivers');
const constructorRoutes = require('./routes/constructors');
const searchRoutes = require('./routes/search');
const adminRoutes = require('./routes/admin');
const healthRoutes = require('./routes/health');
const dashboardRoutes = require('./routes/dashboard');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to database
connectDB();

// Security middleware
app.use(helmet({
  contentSecurityPolicy: process.env.NODE_ENV === 'production',
  crossOriginEmbedderPolicy: false,
}));

// CORS configuration
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true,
}));

// Compression
app.use(compression());

// Logging
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined', {
    stream: { write: message => logger.info(message.trim()) }
  }));
}

// Body parsing
app.use(bodyParser.json({ limit: '10mb' }));
app.use(bodyParser.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());

// Rate limiting
app.use('/api/', rateLimiter);

// Health check (before other routes)
app.use('/api/health', healthRoutes);

// REST API Routes
app.use('/api/auth', authRoutes);
app.use('/api/seasons', seasonRoutes);
app.use('/api/races', raceRoutes);
app.use('/api/drivers', driverRoutes);
app.use('/api/drivers', require('./routes/driverStats'));
app.use('/api/constructors', constructorRoutes);
app.use('/api/constructors', require('./routes/constructorStats'));
app.use('/api/circuits', require('./routes/circuits'));
app.use('/api/circuits', require('./routes/circuitAnalytics'));
app.use('/api/search', searchRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/records', require('./routes/records'));

// Swagger API Documentation
if (process.env.NODE_ENV !== 'production') {
  const swaggerUi = require('swagger-ui-express');
  const swaggerSpec = require('./config/swagger');
  app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}

// Initialize Apollo Server
const startApolloServer = async () => {
  const apolloServer = new ApolloServer({
    typeDefs,
    resolvers,
    introspection: process.env.GRAPHQL_INTROSPECTION !== 'false',
    formatError: (error) => {
      logger.error('GraphQL Error:', error);
      return error;
    },
  });

  await apolloServer.start();

  // GraphQL endpoint with auth middleware
  app.use(
    '/graphql',
    expressMiddleware(apolloServer, {
      context: async ({ req, res }) => {
        // Extract user from JWT if present
        const token = req.headers.authorization?.replace('Bearer ', '');
        let user = null;
        
        if (token) {
          try {
            const jwt = require('jsonwebtoken');
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            user = decoded;
          } catch (err) {
            // Invalid token, user remains null
          }
        }

        return { user, req, res };
      },
    })
  );

  logger.info('GraphQL server started at /graphql');
};

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

// Global error handler
app.use((err, req, res, next) => {
  logger.error('Unhandled error:', err);
  
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
});

// Start server
const startServer = async () => {
  try {
    await startApolloServer();
    
    app.listen(PORT, () => {
      logger.info(`🚀 Server running on port ${PORT}`);
      logger.info(`🏎️  F1Hub Backend API ready`);
      logger.info(`📊 GraphQL Playground: http://localhost:${PORT}/graphql`);
      logger.info(`📚 API Docs: http://localhost:${PORT}/api/docs`);
      logger.info(`🌍 Environment: ${process.env.NODE_ENV}`);
    });
  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

// Graceful shutdown
process.on('SIGTERM', () => {
  logger.info('SIGTERM signal received: closing HTTP server');
  process.exit(0);
});

process.on('SIGINT', () => {
  logger.info('SIGINT signal received: closing HTTP server');
  process.exit(0);
});

module.exports = app;
