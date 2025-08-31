import dotenv from 'dotenv';

dotenv.config();

export const config = {
  // Server configuration
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  
  // Database configuration
  database: {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    name: process.env.DB_NAME || 'foxpro_migration',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'password',
    ssl: process.env.DB_SSL === 'true',
  },
  
  // Redis configuration
  redis: {
    host: process.env.REDIS_HOST || 'localhost',
    port: process.env.REDIS_PORT || 6379,
    password: process.env.REDIS_PASSWORD || '',
  },
  
  // Security configuration
  security: {
    jwtSecret: process.env.JWT_SECRET || 'your-super-secret-jwt-key',
    jwtExpiresIn: process.env.JWT_EXPIRES_IN || '24h',
    bcryptRounds: parseInt(process.env.BCRYPT_ROUNDS) || 12,
    encryptionKey: process.env.ENCRYPTION_KEY || 'your-32-char-encryption-key-here',
  },
  
  // Rate limiting
  rateLimiting: {
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // requests per window
  },
  
  // CORS settings
  allowedOrigins: process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:3000'],
  
  // Migration settings
  migration: {
    maxFileSize: process.env.MAX_FILE_SIZE || '100mb',
    supportedFormats: ['dbf', 'fpt', 'cdx', 'prg'],
    backupRetentionDays: parseInt(process.env.BACKUP_RETENTION_DAYS) || 30,
  },
  
  // Target platform configurations
  targets: {
    web: {
      frameworks: ['react', 'vue', 'angular'],
      backends: ['node', 'python', 'java'],
      databases: ['postgresql', 'mysql', 'mongodb'],
    },
    enterprise: {
      platforms: ['dotnet', 'java-spring', 'salesforce'],
    },
    mobile: {
      frameworks: ['react-native', 'flutter', 'xamarin'],
    },
  },
  
  // Logging configuration
  logging: {
    level: process.env.LOG_LEVEL || 'info',
    format: process.env.LOG_FORMAT || 'json',
  },
};