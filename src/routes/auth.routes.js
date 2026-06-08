const router = require('express').Router();
const { login, refresh, logout } = require('../controllers/auth.controller');
const { loginRules } = require('../validators/auth.validator');

// POST /api/auth/login
router.post('/login', loginRules, login);

// POST /api/auth/refresh
router.post('/refresh', refresh);

// POST /api/auth/logout
router.post('/logout', logout);

module.exports = router;
