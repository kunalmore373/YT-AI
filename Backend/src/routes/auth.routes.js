const { Router } = require('express');
const userModel = require('../models/user.model');
const authController = require('../controllers/auth.controller') ;
const authMiddleware = require('../middleware/auth.middleware') ;

const authRouter = Router() ; 

/**
 * @route POST /api/auth/register
 * @description Register a new user
 * @access Public
 */

authRouter.post ( '/register' , authController.registerController ) ;

/**
 * @route POST /api/auth/login
 * @description Login a user
 * @access Public
 */
authRouter.post ( '/login' , authController.loginController ) ;

/**
 * @route POST /api/auth/logout
 * @description Logout a user
 * @access Public
 */
authRouter.post ( '/logout' , authController.logoutController ) ;

/**
 * @route GET /api/auth/get-me
 * @description Get user profile
 * @access Private
 */
authRouter.get('/get-me', authMiddleware.authUser, authController.getMeController);

/**
 * @route GET /api/auth/current-user
 * @description Get user profile (alias for compatibility)
 * @access Private
 */
authRouter.get('/current-user', authMiddleware.authUser, authController.getMeController);

module.exports = authRouter;
