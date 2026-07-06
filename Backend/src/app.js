const express = require('express');
const app = express();
const authRoutes = require('./routes/auth.routes');
const cookieParser = require('cookie-parser') ;
const cors = require('cors') ;
const interviewRoutes = require('./routes/interview.routes') ;

// Middleware
app.use(cors({
    origin: [
        'http://localhost:5173',
        'https://localhost:5173'
    ],
    credentials: true
}))

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());


//Routes
app.use ('/api/auth', authRoutes);
app.use ('/api/interview', interviewRoutes) ;

module.exports = app;