const Joi = require('joi');

// Validation schemas
const schemas = {
  // User registration validation
  register: Joi.object({
    username: Joi.string().min(3).max(30).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
    phone: Joi.string().pattern(/^[0-9]{10}$/).required(),
    state: Joi.string().required()
  }),

  // User login validation
  login: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
  }),

  // Update profile validation
  updateProfile: Joi.object({
    username: Joi.string().min(3).max(30),
    phone: Joi.string().pattern(/^[0-9]{10}$/),
    state: Joi.string()
  }),

  // Create order validation
  createOrder: Joi.object({
    serviceId: Joi.string().required(),
    notes: Joi.string().allow('').optional()
  }),

  // Update order validation
  updateOrder: Joi.object({
    status: Joi.string().valid('pending', 'in_progress', 'completed', 'rejected'),
    notes: Joi.string().allow('')
  })
};

// Validation middleware
const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schemas[schema].validate(req.body, {
      abortEarly: false,
      stripUnknown: true
    });

    if (error) {
      const errors = error.details.map(detail => detail.message);
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors
      });
    }

    next();
  };
};

module.exports = { validate, schemas };
