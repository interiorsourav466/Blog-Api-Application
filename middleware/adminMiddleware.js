import User from "../models/userModel.js"

const adminMiddleware=async(req,res,next)=>{
    try{
        const user=await User.findById(req.user.id)
        if(!user){
            return res.status(401).json({
                success:false,
                msg:"User not found"
            })
        }
        if(user.role !=="admin"){
            return res.status(403).json({
                success:false,
                msg:"Access denied, Only admin can acces"
            })
        }
        next()

    }catch(error){
        console.log(error.message);
        return res.status(500).json({
            success:false,
            msg:"Internal server error"
        })
    }
}

export default adminMiddleware