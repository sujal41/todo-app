const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');
const { authLimiter } = require('../middleware/rateLimiter');


// Rate-limited auth routes
router.post('/register', authLimiter, register);
router.post('/login', authLimiter, login);


module.exports = router;