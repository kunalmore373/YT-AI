const jwt = require('jsonwebtoken');
const env = require('dotenv');
const blacklistModel = require('../models/blacklist.model') ;
env.config() ;

async function authUser(req , res , next ) {
    const token = req.cookies.token ;

    if ( !token ) {
        return res.status(401).json({ message : 'Unauthorized' }) ;
    }

    const blacklistedToken = await blacklistModel.findOne({ token }) ;
    if ( blacklistedToken ) {
        return res.status(401).json({ message : 'Unauthorized' }) ;
    }

    try {
        //getting a data send via token
        const decoded = jwt.verify ( token , process.env.JWT_SECRET ) ;
        req.user = decoded ;
        next() ;
    }
    catch (error) {
        return res.status(401).json({ message : 'Unauthorized' }) ;
    }

}

module.exports = {authUser} ;