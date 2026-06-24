const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const userSchema = new mongoose.Schema ({
    username : {
        type : String ,
        required : true,
        unique : [true , 'Username already exists']
    },

    email : {
        type : String ,
        required : true,
        unique : [true , 'Email already exists']
    },

    password : {
        type : String ,
        unique : false,
        required : true 
    }
})

const userModel = mongoose.model('User' , userSchema);

module.exports = userModel;