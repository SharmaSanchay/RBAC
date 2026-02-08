const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/authMiddleware');

// only accessable to  admin
router.get('/admin',verifyToken,(req,res)=>{
    return res.status(200).json({message:`welcome admin ${req.context.username}`});
})

// only acessable to manger 

router.get('/manager',verifyToken,(req,res)=>{
    return res.status(200).json({message:'welcome manger'});
})


// admin ,user and manager can access it 

router.get('/users',verifyToken,(req,res)=>{
    res.status(200).json({message:"open route"});
})


module.exports = router;