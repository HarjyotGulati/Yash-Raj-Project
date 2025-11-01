import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import { useSearchParams } from 'react-router'
import axios from 'axios';
import {toast} from 'react-hot-toast'
import NoteCard from '../components/NoteCard';
import api from '../lib/axios.js';
import NotesNotFound from '../components/NotesNotFound.jsx';

const HomePage = () => {

  const [notes,setNotes] = useState([])
  const [loading,setLoading] = useState(true);

  useEffect(()=>{
    const getNotes = async()=>{
      try{
        const res = await api.get("/notes",{withCredentials:true});
        setNotes(res.data);

      }catch(err){
        console.log(err);
        
      }finally{
        setLoading(false)
      }
    }
    getNotes();
  },[])
  return (
    <div className='min-h-screen'>
      <h1><Navbar/></h1>
      <div className='max-w-7xl mx-auto p-4 mt-6'>
        {
          notes.length===0&&<NotesNotFound/>
        }
        {loading&&<div className='text-center text-primary'>Loading...</div>}
        {notes.length>0 &&
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 '>
          {
            notes.map((note,index)=>(
              <div key={note._id}>
                <NoteCard note={note} setNotes={setNotes}/>
              </div>
            ))
          }
        </div>}
      </div>
    </div>
  )
}

export default HomePage
