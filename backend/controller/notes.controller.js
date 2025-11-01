import Note from "../model/Note.js"

export const getAllNotes = async(req,res)=>{
    try{
        const notes = await Note.find({user:req.user._id}).sort({createdAt:-1}) //reverse order
        res.status(200).json(notes);
    }catch(err){
        console.log(err);
        return res.status(500).json({
            message:"Internal server error."
        })
    }
}

export const getNoteById = async(req,res)=>{
    try{
        const note = await Note.findById(req.params.id)
        if(!note){
            return res.status(401).json({
                message:"Note not found."
            })
        }
        res.status(200).json({
            note
        })
    }catch(err){
        console.log(err);
        res.status(500).json({
            message:"Internal server error."
        })
    }
}

export const createNote = async(req,res)=>{
    try{
        const {title,content} = req.body;
        if(!title||!content){
            res.status(400).json({
                message:"All inputs are required."
            })
        }
        const newNote  = new Note(
            {title,
            content,
            user:req.user._id,
        });
        await newNote.save();
        res.status(201).json({
            newNote
        })
    }catch(err){
        console.log(err);
        return res.status(500).json({
            message:"Internal server error."
        })
    }
}

export const updateNote = async(req,res)=>{
    try{
        const {title,content} = req.body;
        const updatedNote = await Note.findByIdAndUpdate(req.params.id,{title,content},{new:true});
        if(!updatedNote){
            return res.status(404).json({
                message:"Note not found."
            })
        }
        return res.status(200).json(updateNote)
    }catch(err){
        console.log(err);
        res.status(500).json({
            message:"Internal server error."
        })
    }
}

export const deleteNote = async(req,res)=>{
     try{
        const deletedNOte= await Note.findByIdAndDelete(req.params.id);
        if(!deletedNOte){
            return res.status(404).json({
                message:"Note not found."
            })
        }
        return res.status(200).json({
            message:"Note deleted successfully"

        })
    }catch(err){
        console.log(err);
        res.status(500).json({
            message:"Internal server error."
        })
    }
}


// getAllNotes,createNote,updateNote,deleteNote