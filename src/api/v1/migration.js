import express from 'express';
import { MigrationService } from '../../services/MigrationService.js';
import { authenticate } from '../../middleware/auth.js';
import { logger } from '../../utils/logger.js';

const router = express.Router();

/**
 * @swagger
 * /api/v1/migration/start:
 *   post:
 *     summary: Start FoxPro migration process
 *     tags: [Migration]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               assessmentId:
 *                 type: string
 *                 example: "assess_123456789"
 *               targetPlatform:
 *                 type: object
 *                 properties:
 *                   type:
 *                     type: string
 *                     enum: [web, enterprise, mobile]
 *                   framework:
 *                     type: string
 *                     example: "react"
 *                   database:
 *                     type: string
 *                     example: "postgresql"
 *               migrationOptions:
 *                 type: object
 *                 properties:
 *                   preserveData:
 *                     type: boolean
 *                     default: true
 *                   convertForms:
 *                     type: boolean
 *                     default: true
 *                   convertReports:
 *                     type: boolean  
 *                     default: true
 *                   includeBusinessLogic:
 *                     type: boolean
 *                     default: false
 *     responses:
 *       202:
 *         description: Migration started successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 migrationId:
 *                   type: string
 *                   example: "migrate_987654321"
 *                 status:
 *                   type: string
 *                   example: "initiated"
 *                 estimatedCompletion:
 *                   type: string
 *                   format: date-time
 */
router.post('/start', 
  authenticate,
  async (req, res) => {
    try {
      const { assessmentId, targetPlatform, migrationOptions } = req.body;
      
      logger.info(`Starting migration for assessment: ${assessmentId}`);
      
      const migrationService = new MigrationService();
      const migration = await migrationService.initiateMigration({
        assessmentId,
        targetPlatform,
        migrationOptions,
        userId: req.user.id,
      });
      
      res.status(202).json({
        success: true,
        data: migration,
        message: 'Migration initiated successfully',
      });
    } catch (error) {
      logger.error('Migration initiation failed:', error);
      res.status(500).json({
        success: false,
        error: 'Migration initiation failed',
        message: error.message,
      });
    }
  }
);

/**
 * @swagger
 * /api/v1/migration/{migrationId}/status:
 *   get:
 *     summary: Get migration progress status
 *     tags: [Migration]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: migrationId
 *         required: true
 *         schema:
 *           type: string
 *         description: Migration ID
 *     responses:
 *       200:
 *         description: Migration status retrieved successfully
 */
router.get('/:migrationId/status', 
  authenticate,
  async (req, res) => {
    try {
      const { migrationId } = req.params;
      
      const migrationService = new MigrationService();
      const status = await migrationService.getStatus(migrationId, req.user.id);
      
      res.json({
        success: true,
        data: status,
      });
    } catch (error) {
      logger.error('Failed to retrieve migration status:', error);
      res.status(404).json({
        success: false,
        error: 'Migration not found',
      });
    }
  }
);

/**
 * @swagger
 * /api/v1/migration/{migrationId}/pause:
 *   post:
 *     summary: Pause running migration
 *     tags: [Migration]
 *     security:
 *       - bearerAuth: []
 */
router.post('/:migrationId/pause', 
  authenticate,
  async (req, res) => {
    try {
      const { migrationId } = req.params;
      
      const migrationService = new MigrationService();
      await migrationService.pauseMigration(migrationId, req.user.id);
      
      res.json({
        success: true,
        message: 'Migration paused successfully',
      });
    } catch (error) {
      logger.error('Failed to pause migration:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to pause migration',
      });
    }
  }
);

/**
 * @swagger
 * /api/v1/migration/{migrationId}/resume:
 *   post:
 *     summary: Resume paused migration
 *     tags: [Migration]
 *     security:
 *       - bearerAuth: []
 */
router.post('/:migrationId/resume', 
  authenticate,
  async (req, res) => {
    try {
      const { migrationId } = req.params;
      
      const migrationService = new MigrationService();
      await migrationService.resumeMigration(migrationId, req.user.id);
      
      res.json({
        success: true,
        message: 'Migration resumed successfully',
      });
    } catch (error) {
      logger.error('Failed to resume migration:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to resume migration',
      });
    }
  }
);

/**
 * @swagger
 * /api/v1/migration/{migrationId}/rollback:
 *   post:
 *     summary: Rollback migration to previous state
 *     tags: [Migration]
 *     security:
 *       - bearerAuth: []
 */
router.post('/:migrationId/rollback', 
  authenticate,
  async (req, res) => {
    try {
      const { migrationId } = req.params;
      const { checkpointId } = req.body;
      
      const migrationService = new MigrationService();
      await migrationService.rollback(migrationId, checkpointId, req.user.id);
      
      res.json({
        success: true,
        message: 'Migration rolled back successfully',
      });
    } catch (error) {
      logger.error('Migration rollback failed:', error);
      res.status(500).json({
        success: false,
        error: 'Migration rollback failed',
      });
    }
  }
);

export default router;