const bcrypt = require('bcrypt');
const User = require('../models/user.model');
const jwt = require('jsonwebtoken');

/**
 * @name registerController
 * @description Controller for user registration
 * @access Public
 * @param {*} req 
 * @param {*} res 
 */
async function registerController ( req , res ) {
    const { username , email , password } = req.body ;

    // try {
    //     //check if user already exists
    //     const existingUser = await.User.findOne({email}) ;

    //     if ( existingUser ) {
    //         return res.status(400).json({ message : 'User already exists' }) ;
    //     }
    // }
}


module.exports = {
    registerController
}