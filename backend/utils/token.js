import jwt from 'jsonwebtoken';
import dotevn from 'dotenv';
dotevn.config();
import User from '../model/User.js';

export const generateTokenAndSaveInCookies =async(userId,res)=>{
    const token = jwt.sign({userId},process.env.JWT_SECRET_KEY,{
        expiresIn:"10d"
    });
    res.cookie("jwt",token,{
        httpOnly:true,
        secure:false,
        sameSite:"lax",
        path:"/",
        maxAge: 1000 * 60 * 60 * 24 * 10, // 10 days
    })
    await  User.findByIdAndUpdate(userId,{token})
    return token;
}