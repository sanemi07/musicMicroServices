import type { AuthenticatedRequest } from "../middleware/isAuth.js";
import { User } from "../model/user.model.js";
import  { TryCatch } from "../utils/TryCatch.js";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export const registerUser=TryCatch(async(req,res)=>{
    const {name,email,password}=req.body;
    const user=await User.findOne({email});
    if(user){
        return res.status(400).json({message:"User already exists"});
    }
    const hashedPassword=await bcrypt.hash(password,10);
    const newUser=await User.create({name,email,password:hashedPassword});
    const token=await jwt.sign({id:newUser._id},process.env.JWT_SECRET!,{expiresIn:'1d'});
    res.status(201).json({user:newUser,token,message:"user created succesfully"});


})
export const loginUser=TryCatch(async(req,res)=>{
    const {email ,password}=req.body;
    const user =await User.findOne({email});
    if(!user){
        return res.status(400).json({message:"Invalid credentials"});
    }
    const isMatch=await bcrypt.compare(password,user.password);
    if(!isMatch){
        return res.status(400).json({message:"Invalid credentials"});
    }
    const token=await jwt.sign({id:user._id},process.env.JWT_SECRET!,{expiresIn:'1d'});
    res.status(200).json({user,token,message:"login succesfully"});

})
export const getUserProfile=TryCatch(async(req:AuthenticatedRequest,res)=>{
    const userId=req.user?._id;
    const user=await User.findById(userId).select('-password');
    if(!user){
        return res.status(404).json({message:"User not found"});
    }   
    res.status(200).json({user});
})