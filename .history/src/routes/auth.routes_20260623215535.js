const { Router } = require('express');
const userModel = require('../models/user.model');
const authController = require('../controllers/auth.controller') ;

const authRouter = Router() ; 

/**
 * @route POST /api/auth/register
 * @description Register a new user
 * @access Public
 */

authRouter.post ( '/register' , authController.registerController ) ;

/**
 * 
 */
authRouter.post ( '/login' , authController.loginController ) ;

module.exports = authRouter;
