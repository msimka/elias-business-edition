import express from 'express';
import { TargetService } from '../../services/TargetService.js';
import { authenticate } from '../../middleware/auth.js';

const router = express.Router();

/**
 * @swagger
 * /api/v1/targets/platforms:
 *   get:
 *     summary: Get available target platforms
 *     tags: [Targets]
 */
router.get('/platforms', async (req, res) => {
  try {
    const target = new TargetService();
    const platforms = await target.getAvailablePlatforms();
    res.json({ success: true, data: platforms });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * @swagger
 * /api/v1/targets/validate:
 *   post:
 *     summary: Validate target platform configuration
 *     tags: [Targets]
 *     security:
 *       - bearerAuth: []
 */
router.post('/validate', authenticate, async (req, res) => {
  try {
    const { platform, configuration } = req.body;
    const target = new TargetService();
    const validation = await target.validateConfiguration(platform, configuration);
    res.json({ success: true, data: validation });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

export default router;