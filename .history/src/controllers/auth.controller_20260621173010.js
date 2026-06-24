const bcrypt = require('bcrypt');
const User = require('../models/User');
const jwt = require('jsonwebtoken');

//register a new user
async function register ( req , res ) {
    const { username , email , password } = req.body ;

    try {
        //check if user already exists
        const existingUser = await.
    }
}