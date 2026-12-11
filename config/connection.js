import mongoose from "mongoose";

const connectDB=async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("MongoDB connected successfully");
    }catch(error){
        console.log(error.message);
        throw error
    }
}
export default connectDB;
