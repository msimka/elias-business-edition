import express from 'express';
import multer from 'multer';
import { AssessmentService } from '../../services/AssessmentService.js';
import { validateAssessmentRequest } from '../../middleware/validation.js';
import { authenticate } from '../../middleware/auth.js';
import { logger } from '../../utils/logger.js';

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

/**
 * @swagger
 * /api/v1/assessment/analyze:
 *   post:
 *     summary: Analyze FoxPro application structure
 *     tags: [Assessment]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               foxproFiles:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *               projectName:
 *                 type: string
 *                 example: "Legacy CRM System"
 *               targetPlatform:
 *                 type: string
 *                 enum: [web, enterprise, mobile]
 *                 example: "web"
 *     responses:
 *       200:
 *         description: Assessment completed successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 assessmentId:
 *                   type: string
 *                   example: "assess_123456789"
 *                 complexity:
 *                   type: string
 *                   enum: [low, medium, high]
 *                 estimatedHours:
 *                   type: number
 *                   example: 120
 *                 recommendations:
 *                   type: array
 *                   items:
 *                     type: string
 *                 riskFactors:
 *                   type: array
 *                   items:
 *                     type: object
 */
router.post('/analyze', 
  authenticate,
  upload.array('foxproFiles', 50),
  validateAssessmentRequest,
  async (req, res) => {
    try {
      const { projectName, targetPlatform } = req.body;
      const files = req.files;
      
      logger.info(`Starting assessment for project: ${projectName}`);
      
      const assessmentService = new AssessmentService();
      const result = await assessmentService.analyzeProject({
        projectName,
        targetPlatform,
        files,
        userId: req.user.id,
      });
      
      res.json({
        success: true,
        data: result,
      });
    } catch (error) {
      logger.error('Assessment failed:', error);
      res.status(500).json({
        success: false,
        error: 'Assessment failed',
        message: error.message,
      });
    }
  }
);

/**
 * @swagger
 * /api/v1/assessment/{assessmentId}/report:
 *   get:
 *     summary: Get detailed assessment report
 *     tags: [Assessment]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: assessmentId
 *         required: true
 *         schema:
 *           type: string
 *         description: Assessment ID
 *     responses:
 *       200:
 *         description: Assessment report retrieved successfully
 */
router.get('/:assessmentId/report', 
  authenticate,
  async (req, res) => {
    try {
      const { assessmentId } = req.params;
      
      const assessmentService = new AssessmentService();
      const report = await assessmentService.getReport(assessmentId, req.user.id);
      
      res.json({
        success: true,
        data: report,
      });
    } catch (error) {
      logger.error('Failed to retrieve assessment report:', error);
      res.status(404).json({
        success: false,
        error: 'Report not found',
      });
    }
  }
);

/**
 * @swagger
 * /api/v1/assessment/recommendations:
 *   post:
 *     summary: Get migration recommendations based on assessment
 *     tags: [Assessment]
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
 *               preferences:
 *                 type: object
 *                 properties:
 *                   budget:
 *                     type: string
 *                     enum: [low, medium, high]
 *                   timeline:
 *                     type: string
 *                     enum: [urgent, standard, flexible]
 *                   expertise:
 *                     type: array
 *                     items:
 *                       type: string
 *     responses:
 *       200:
 *         description: Recommendations generated successfully
 */
router.post('/recommendations', 
  authenticate,
  async (req, res) => {
    try {
      const { assessmentId, preferences } = req.body;
      
      const assessmentService = new AssessmentService();
      const recommendations = await assessmentService.generateRecommendations({
        assessmentId,
        preferences,
        userId: req.user.id,
      });
      
      res.json({
        success: true,
        data: recommendations,
      });
    } catch (error) {
      logger.error('Failed to generate recommendations:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to generate recommendations',
      });
    }
  }
);

export default router;