const { Router } = require('express');
const userModel = require('../models/user.model');
const { registerController } = require('../controllers/auth.controller');

const authRouter = Router() ; 

/**
 * @route POST /api/auth/register
 * @description Register a new user
 * @access Public
 */

authRouter.post ( '/register' , registerController ) ;
authRouter.post ( '/login' , async ( req , res ) => {

module.exports = authRouter;
