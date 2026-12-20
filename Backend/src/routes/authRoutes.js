const { Router } = require('express');
const authController = require('../controllers/authController');
const authRoutes = Router();
const authMiddleware = require('../middlewares/authMiddleware');



/**
 * @route POST /api/auth/register
 * @desc Register a new user
 * @access Public
 */

authRoutes.post('/register', authController.registerUserController);

/**
 * @route POST /api/auth/login
 * @desc Login a user
 * @access Public
 */
authRoutes.post('/login', authController.loginUserController);



/**
 * @route GET /api/auth/logout
 * @desc clear the token from the cookie and blacklist it
 * @access Public
 */
authRoutes.get('/logout', authController.logoutUserController);


/**
 * @route GET /api/auth/get-me
 * @desc Get the logged in user's information
 * @access Private
 */ 

authRoutes.get('/get-me',authMiddleware.authUser,authController.getMeController);




module.exports = authRoutes;
