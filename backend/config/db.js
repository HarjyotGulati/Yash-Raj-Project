import mongoose from "mongoose";

const connectDB = async()=>{
    try{
        const connect = await mongoose.connect(process.env.MONGO_URL);
        console.log(`Connected to MongoDB:${connect.connection.host}`);
    }catch(err){
        console.log("MongoDB connection failed:",err);
    }
}
export default connectDB;

// 3hI8upL6SQkOvPhN
// harjyotsinghgulati_db_user