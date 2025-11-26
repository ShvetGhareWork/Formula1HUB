const Joi = require('joi');

/**
 * Validation middleware factory
 * @param {object} schema - Joi validation schema
 * @param {string} property - Request property to validate (body, query, params)
 */
const validate = (schema, property = 'body') => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req[property], {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      const errors = error.details.map(detail => ({
        field: detail.path.join('.'),
        message: detail.message,
      }));

      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors,
      });
    }

    // Replace request property with validated value
    req[property] = value;
    next();
  };
};

// Common validation schemas
const schemas = {
  // Pagination
  pagination: Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(20),
    sort: Joi.string(),
    order: Joi.string().valid('asc', 'desc').default('asc'),
    search: Joi.string().allow('').optional(),
  }),

  // ID parameter
  id: Joi.object({
    id: Joi.alternatives().try(
      Joi.number().integer().positive(),
      Joi.string().pattern(/^[0-9]+$/)
    ).required(),
  }),

  // Year parameter
  year: Joi.object({
    year: Joi.number().integer().min(1950).max(2030).required(),
  }),

  // Search query
  search: Joi.object({
    q: Joi.string().min(2).max(100).required(),
    type: Joi.string().valid('driver', 'constructor', 'race', 'circuit'),
    limit: Joi.number().integer().min(1).max(50).default(10),
  }),

  // Auth - Register
  register: Joi.object({
    name: Joi.string().min(2).max(100).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).max(100).required(),
  }),

  // Auth - Login
  login: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
  }),
};

module.exports = {
  validate,
  schemas,
};
