import express from 'express';
import connectDB from './config/db.js';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

const PORT = process.env.PORT||5002;



app.listen(PORT,()=>{
    connectDB();
    console.log(`Server is listening at localhost ${PORT}`);
})

