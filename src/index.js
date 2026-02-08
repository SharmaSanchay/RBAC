require('dotenv').config();
const express = require('express');
const app = express();
const dbConenct = require('./config/dbConnect');
const authRoutes = require('../src/routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
dbConenct();
app.use(express.json());

app.use('/api/auth',authRoutes);
app.use('/api/users',userRoutes)

app.listen(process.env.PORT,()=>{
    console.log(`Server is running on PORT ${process.env.PORT}`);
}) 