const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

router.post('/register' , async(req,res) => {
    const { username , email , password } = req.body;
    const hashedPassword = await bcrypt.hash(password , 10 ) ;

    const isUserExist = 
})
