const jwt = require('jsonwebtoken');
const en
async function verifyToken(req , res , next ) {
    const toekn = req.cookies.token ;

    if ( !token ) {
        return res.status(401).json({ message : 'Unauthorized' }) ;
    }

    //getting a data send via token
    const decoded = jwt.verify ( token , process.env.JWT_SECRET ) ;
}