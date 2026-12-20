const { Router } = require('express');
const authController = require('../controllers/authController');
const authRoutes = Router();


/**
 * @route POST /api/auth/register
 * @desc Register a new user
 * @access Public
 */

authRoutes.post('/register', authController.registerUsercontroller);

/**
 * @route POST /api/auth/login
 * @desc Login a user
 * @access Public
 */
authRoutes.post('/api/login', authController.loginUsercontroller);

module.exports = authRoutes;
