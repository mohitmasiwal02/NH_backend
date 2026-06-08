const router = require('express').Router();
const { authenticate, requireAdmin } = require('../../middleware/auth.middleware');
const {
  createPackage,
  getPackages,
  getPackageById,
  updatePackage,
  updateStatus,
} = require('../../controllers/admin/packages.controller');
const { createPackageRules, updatePackageRules } = require('../../validators/package.validator');

router.use(authenticate, requireAdmin);

// POST   /api/admin/packages
router.post('/', createPackageRules, createPackage);

// GET    /api/admin/packages          ?status=ACTIVE|INACTIVE&page=1&limit=10
router.get('/', getPackages);

// GET    /api/admin/packages/:id
router.get('/:id', getPackageById);

// PUT    /api/admin/packages/:id
router.put('/:id', updatePackageRules, updatePackage);

// PATCH  /api/admin/packages/:id/status
router.patch('/:id/status', updateStatus);

module.exports = router;
