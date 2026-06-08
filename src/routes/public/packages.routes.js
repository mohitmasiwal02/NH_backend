const router = require('express').Router();
const {
  getActivePackages,
  getActivePackageById,
} = require('../../controllers/public/packages.controller');

// GET /api/public/packages          ?page=1&limit=10
router.get('/', getActivePackages);

// GET /api/public/packages/:id
router.get('/:id', getActivePackageById);

module.exports = router;
