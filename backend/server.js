import express from 'express';
import connectDB from './config/db.js';
import dotenv from 'dotenv';
import notesRoutes from './routes/note.routes.js';
import userRoutes from './routes/user.routes.js'

dotenv.config();

const app = express();

app.use(express.json())// middleware.
app.use('/api/notes',notesRoutes);
app.use('/api/user',userRoutes);

const PORT = process.env.PORT||5002;

app.listen(PORT,()=>{
    connectDB();
    console.log(`Server is listening at localhost ${PORT}`);
})

