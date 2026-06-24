const jwt = require('jsonwebtoken');
const env = require('dotenv');
env.config() ;

async function verifyToken(req , res , next ) {
    const token = req.cookies.token ;

    if ( !token ) {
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

modeule.exports = verifyToken ;