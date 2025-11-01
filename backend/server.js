import express from 'express';
import connectDB from './config/db.js';
import dotenv from 'dotenv';
import notesRoutes from './routes/note.routes.js';
import userRoutes from './routes/user.routes.js'
import cors from 'cors';
import cookieParser from 'cookie-parser';

dotenv.config();

const app = express();

app.use(cors({
    origin: "http://localhost:5173", // or 3000 if using CRA
    credentials: true,
    methods: "GET,POST,PUT,DELETE",
    allowedHeaders: ["Content-Type", "Authorization"], // Add other headers you want to allow here.
}));
app.use(express.json())// middleware.
app.use(cookieParser());
app.use('/api/notes',notesRoutes);
app.use('/api/user',userRoutes);



const PORT = process.env.PORT||5002;

app.listen(PORT,()=>{
    connectDB();
    console.log(`Server is listening at localhost ${PORT}`);
})

