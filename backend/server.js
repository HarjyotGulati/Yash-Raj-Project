import express from 'express';
import connectDB from './config/db.js';
import dotenv from 'dotenv';
import notesRoutes from './routes/note.routes.js';
import userRoutes from './routes/user.routes.js'
import cors from 'cors';
import ratelimiter from './middleware/rateLimiter.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json())// middleware.
app.use(ratelimiter);
app.use('/api/notes',notesRoutes);
app.use('/api/user',userRoutes);

console.log("Redis URL:", process.env.UPSTASH_REDIS_REST_URL)
console.log("Resis Token:",process.env.UPSTASH_REDIS_REST_TOKEN);


const PORT = process.env.PORT||5002;

app.listen(PORT,()=>{
    connectDB();
    console.log(`Server is listening at localhost ${PORT}`);
})

