const { body } = require('express-validator');

const createPackageRules = [
  body('title').notEmpty().withMessage('Title is required').isString().trim(),
  body('description').notEmpty().withMessage('Description is required').isString().trim(),
  body('person').notEmpty().withMessage('Person count is required').isInt({ min: 1 }).toInt(),
  body('allowedPhotos')
    .notEmpty()
    .withMessage('Allowed photos count is required')
    .isInt({ min: 0 })
    .toInt(),
];

const updatePackageRules = [
  body('title').optional().isString().trim().notEmpty().withMessage('Title cannot be empty'),
  body('description')
    .optional()
    .isString()
    .trim()
    .notEmpty()
    .withMessage('Description cannot be empty'),
  body('person').optional().isInt({ min: 1 }).toInt().withMessage('Person must be a positive integer'),
  body('allowedPhotos')
    .optional()
    .isInt({ min: 0 })
    .toInt()
    .withMessage('Allowed photos must be a non-negative integer'),
  body('status')
    .optional()
    .isIn(['ACTIVE', 'INACTIVE', 'active', 'inactive'])
    .withMessage('Status must be ACTIVE or INACTIVE'),
];

module.exports = { createPackageRules, updatePackageRules };
