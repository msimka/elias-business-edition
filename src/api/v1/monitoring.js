import express from 'express';
import { MonitoringService } from '../../services/MonitoringService.js';
import { authenticate } from '../../middleware/auth.js';

const router = express.Router();

/**
 * @swagger
 * /api/v1/monitoring/metrics:
 *   get:
 *     summary: Get system performance metrics
 *     tags: [Monitoring]
 *     security:
 *       - bearerAuth: []
 */
router.get('/metrics', authenticate, async (req, res) => {
  try {
    const monitoring = new MonitoringService();
    const metrics = await monitoring.getSystemMetrics();
    res.json({ success: true, data: metrics });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * @swagger
 * /api/v1/monitoring/health:
 *   get:
 *     summary: Get service health status
 *     tags: [Monitoring]
 */
router.get('/health', async (req, res) => {
  try {
    const monitoring = new MonitoringService();
    const health = await monitoring.getHealthStatus();
    res.json({ success: true, data: health });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;