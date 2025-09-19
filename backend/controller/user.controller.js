import User from "../model/User.js";
import {generateTokenAndSaveInCookies} from '../utils/token.js'
import bcrypt from 'bcryptjs'
import {z} from 'zod';

const userSchema = z.object({
    email:z.string().email({message:"Invalid email address."}),
    username:z.string().min(3,{message:"Username should have atleast 3 characters"}),
    password:z.string().min(6,{message:"Password should have atleast 3 characters"})
})

export const register = async(req,res)=>{
    try{
        const {username,email,password} = req.body;

        
        if(!username||!email||!password){
            return res.status(400).json({
                error:"All fields are required."
            });
        }
        const validation = userSchema.safeParse(req.body);

        if(!validation.success){
            const errorMessage = validation.error.issues.map((err)=>err.message);
            return res.status(400).json({
                error:errorMessage
            })
        }

        const user = await User.findOne({email})
        if(user){
            return res.status(400).json({
                eror:"Email is already used."
            })
        }
        const hashPasswrod = await bcrypt.hash(password,10);
        const newUser = await User({username,email,password:hashPasswrod});
        await newUser.save();
        if(newUser){
            const token = await generateTokenAndSaveInCookies(newUser._id,res);
            return res.status(201).json({
                message:"User registered successfully.",
                user:newUser
            })
        }
    }catch(err){
        console.log(err);
        res.status(500).json({
            error:"Internal server error."
        })
    }
}

export const login = async(req,res)=>{
    const {email,password} = req.body;
    try{
        if(!email||!password){
            return res.status(400).json({
                error:"All fields are required"
            })
        }
        const user = await User.findOne({email}).select("+password");
        if(!user||!(await bcrypt.compare(password,user.password))){
            return res.status(400).json({
                error:"Invalid User or Passworld"
            })
        }

        const token = await generateTokenAndSaveInCookies(user._id,res);
        return res.status(200).json({
            message:"Login successfull",
            data:user
        })
    }catch(err){
        console.log(err);
       return  res.status(500).json({
            message:"Internal server error."
        })
    }
}

export const logout = async(req,res)=>{
    try{
        res.clearCookie("jwt",{
            path:"/"
        })
        res.status(200).json({message:"User logout successfully."});
    }catch(err){
        console.log(err);
        return res.status(500).json({
            message:"Internal server error."
        })
    }
}



