import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import swaggerJSDoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import { createRateLimiter } from './middleware/rateLimiter.js';
import { logger } from './utils/logger.js';
import { config } from './config/index.js';

// Import API routes
import assessmentRoutes from './api/v1/assessment.js';
import migrationRoutes from './api/v1/migration.js';
import monitoringRoutes from './api/v1/monitoring.js';
import securityRoutes from './api/v1/security.js';
import targetRoutes from './api/v1/targets.js';

const app = express();

// Security middleware
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
}));

app.use(cors({
  origin: config.allowedOrigins,
  credentials: true,
}));

app.use(compression());
app.use(createRateLimiter());

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Swagger documentation
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'FoxPro Migration API',
      version: '1.0.0',
      description: 'Tank-hardened API for FoxPro database migration',
    },
    servers: [
      {
        url: `http://localhost:${config.port}`,
        description: 'Development server',
      },
    ],
  },
  apis: ['./src/api/v1/*.js'],
};

const specs = swaggerJSDoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy',
    timestamp: new Date().toISOString(),
    version: process.env.npm_package_version,
  });
});

// API routes
app.use('/api/v1/assessment', assessmentRoutes);
app.use('/api/v1/migration', migrationRoutes);
app.use('/api/v1/monitoring', monitoringRoutes);
app.use('/api/v1/security', securityRoutes);
app.use('/api/v1/targets', targetRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  logger.error('Unhandled error:', err);
  res.status(500).json({
    error: 'Internal server error',
    requestId: req.id,
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Route not found',
    path: req.originalUrl,
  });
});

const PORT = config.port || 3000;

app.listen(PORT, () => {
  logger.info(`FoxPro Migration API server running on port ${PORT}`);
  logger.info(`API documentation available at http://localhost:${PORT}/api-docs`);
});

export default app;