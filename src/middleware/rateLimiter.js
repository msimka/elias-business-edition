import { RateLimiterMemory } from 'rate-limiter-flexible';
import { config } from '../config/index.js';

const rateLimiter = new RateLimiterMemory({
  points: config.rateLimiting.max,
  duration: config.rateLimiting.windowMs / 1000,
});

export const createRateLimiter = () => {
  return async (req, res, next) => {
    try {
      const key = req.ip || req.connection.remoteAddress;
      await rateLimiter.consume(key);
      next();
    } catch (rejRes) {
      const secs = Math.round(rejRes.msBeforeNext / 1000) || 1;
      res.set('Retry-After', String(secs));
      res.status(429).json({
        success: false,
        error: 'Too many requests',
        retryAfter: secs,
      });
    }
  };
};