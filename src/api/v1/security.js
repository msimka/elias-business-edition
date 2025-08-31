import express from 'express';
import { SecurityService } from '../../services/SecurityService.js';
import { authenticate } from '../../middleware/auth.js';

const router = express.Router();

/**
 * @swagger
 * /api/v1/security/encrypt:
 *   post:
 *     summary: Encrypt sensitive data
 *     tags: [Security]
 *     security:
 *       - bearerAuth: []
 */
router.post('/encrypt', authenticate, async (req, res) => {
  try {
    const { data } = req.body;
    const security = new SecurityService();
    const encrypted = await security.encrypt(data);
    res.json({ success: true, data: { encrypted } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * @swagger
 * /api/v1/security/audit-log:
 *   get:
 *     summary: Get audit trail for user actions
 *     tags: [Security]
 *     security:
 *       - bearerAuth: []
 */
router.get('/audit-log', authenticate, async (req, res) => {
  try {
    const security = new SecurityService();
    const logs = await security.getAuditLog(req.user.id);
    res.json({ success: true, data: logs });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;