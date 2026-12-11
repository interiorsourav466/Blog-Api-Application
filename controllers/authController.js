import User from "../models/userModel.js"
import bcrypt from 'bcrypt'
import generateToken from "../utils/generateToken.js"
const register=async(req,res)=>{
    try{
        const {name,email,password}=req.body
        if(!name || !email || !password){
            return res.status(400).json({
                success:false,
                msg:"All fields are required"
            })
        }
        const hashpassword=await bcrypt.hash(password,10)
        const existinUser=await User.findOne({email})
        if(existinUser){
             return res.status(409).json({
                success:false,
                msg:"User already exits"
            })
        }
        const user=await User.create({
            name,email,password:hashpassword
        })
        const token=generateToken(user._id)
        return res.status(201).json({
            success:true,
            msg:"User create successfully",
            data:user
        })
    }catch(error){
        return res.status(500).json({
            success:false,
            error:error.mesage
        })
    }
}
const login=async(req,res)=>{
    try{
        const {email,password}=req.body
        if(!email || !password){
            return res.status(400).json({
                success:false,
                msg:"All fields are required"
            })
        }
        const user=await User.findOne({email}).select("+password")
        if(!user){
            return res.status(400).json({
                success:false,
                msg:"Invalid email or password"
            })
        }
        const isMatch=await bcrypt.compare(password,user.password)
        if(!isMatch){
            return res.status(400).json({
                success:false,
                msg:"Invalid email or password"
            })
        }
       
        const token=generateToken(user._id)
        return res.status(201).json({
            success:true,
            token,
            msg:"User login successfully",
            data:user
        })
    }catch(error){
        return res.status(500).json({
            success:false,
            error:error.mesage
        })
    }
}

export {register,login}