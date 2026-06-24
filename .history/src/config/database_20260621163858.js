const mongoose = require('mongoose');
const dotenv = require('dotenv');

async function connectDB() {
    try{
        await mongoose.connect(process.env.MONGO_URI )
    }catch(err){
        
}