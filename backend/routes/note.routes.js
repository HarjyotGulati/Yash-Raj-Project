import express from 'express';
import {getNoteById,getAllNotes,createNote,updateNote,deleteNote} from '../controller/notes.controller.js'
import { authenticate } from '../middleware/authorize.js';

const router = express.Router();

router.get("/",authenticate,getAllNotes)
router.get("/:id",getNoteById)
router.post("/",authenticate,createNote)
router.put("/:id",authenticate,updateNote)
router.delete("/:id",authenticate,deleteNote)


export default router;