import mongoose from "mongoose";

const commentModel=new mongoose.Schema({
    text:{
        type:String,
        required:true,
        trim:true,
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    blog:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Blog",
        required:true
    }
    
},{
    timestamps:true
})
const Comment=mongoose.model("Comment",commentModel)

export default Comment