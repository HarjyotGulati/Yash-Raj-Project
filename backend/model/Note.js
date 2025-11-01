import mongoose from "mongoose";

// 1-screate a schema
// 2-model based of that schema

const noteSchema = new mongoose.Schema({
    title:{
        type:String,
        trime:true,
        required:true
    },
    content:{
        type:String,
        required:true,
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    }
},
{timestamps:true}//CreatedAt , updatedAt
);

const Note = mongoose.model("Note",noteSchema);

export default Note;