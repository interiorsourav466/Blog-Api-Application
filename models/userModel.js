import mongoose from "mongoose";
const userModel=new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true
    },
    password:{
        type:String,
        required:true,
    },
    user:{
        type:String,
        enum:["user","admin"],
        default:"user"
    }
},{
    timestamps:true
})
const User=mongoose.model("User",userModel)
export default User