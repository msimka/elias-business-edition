import Joi from 'joi';

const assessmentSchema = Joi.object({
  projectName: Joi.string().min(3).max(100).required(),
  targetPlatform: Joi.string().valid('web', 'enterprise', 'mobile').required(),
  description: Joi.string().max(500).optional(),
});

const migrationSchema = Joi.object({
  assessmentId: Joi.string().required(),
  targetPlatform: Joi.object({
    type: Joi.string().valid('web', 'enterprise', 'mobile').required(),
    framework: Joi.string().required(),
    database: Joi.string().required(),
  }).required(),
  migrationOptions: Joi.object({
    preserveData: Joi.boolean().default(true),
    convertForms: Joi.boolean().default(true),
    convertReports: Joi.boolean().default(true),
    includeBusinessLogic: Joi.boolean().default(false),
  }).optional(),
});

export const validateAssessmentRequest = (req, res, next) => {
  const { error } = assessmentSchema.validate(req.body);
  if (error) {
    return res.status(400).json({
      success: false,
      error: 'Validation failed',
      details: error.details.map(d => d.message),
    });
  }
  next();
};

export const validateMigrationRequest = (req, res, next) => {
  const { error } = migrationSchema.validate(req.body);
  if (error) {
    return res.status(400).json({
      success: false,
      error: 'Validation failed', 
      details: error.details.map(d => d.message),
    });
  }
  next();
};