import React, { useState } from 'react'
import { Link, useSearchParams } from 'react-router';
import {PlusIcon,LogOut} from 'lucide-react'
import axios from 'axios';
import toast from 'react-hot-toast';
import api from '../lib/axios.js';
import {useNavigate} from 'react-router';


const Navbar = () => {

  const [hovered,setHovered] = useState(false);
  const navigate = useNavigate();

  const logout = async () => {
    try {
      const { data } = await api.get("/user/logout", {
        withCredentials: true, // Important: so cookies can be cleared
        });
        localStorage.removeItem("token");
        toast.success(data.message);
        navigate("/signin"); // Redirect to login page after logout
    } catch (err) {
      console.log(err);
      toast.error("Logout failed");
    }};


  return (
    <header  className='bg-base-300 border-b border-base-content/10'>
        <div className='mx-auto max-w-6xl px-4 p-4'>
            <div className='flex items-center justify-between'>
                <h1 className='text-3xl font-bold text-primary font-mono tracking-tighter'>ThinkBoard.</h1>
                <div className='flex items-center gap-4'>
                    <Link to={"/create"}
                    className='btn btn-primary'>
                    <PlusIcon className="size-5 "/>
                    <span>New Note</span>
                    </Link>
                    <Link to={"/signin"} 
                    className={hovered ? "btn btn-primary" : "btn border border-primary text-primary bg-transparent"}
                    onMouseEnter={()=>setHovered(true)}
                    onMouseLeave={()=>setHovered(false)}
                    onClick={logout} >
                    <LogOut className="size-5 "/>
                    <span>Logout</span>
                    </Link>
                </div>
            </div>
        </div>
    </header>
  )
}

export default Navbar
