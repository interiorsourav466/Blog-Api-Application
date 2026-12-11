import mongoose from "mongoose";
import Blog from "../models/blogModel.js";
import Comment from "../models/commentModel.js";

const adminDeleteBlog = async (req, res) => {
  try {
    const {blogId} =req.params
    if(!mongoose.isObjectIdOrHexString(blogId)){
        return res.status(400).json({
            success:false,
            msg:"Invalid BLog id"
        })
    }
    const blog=await Blog.findByIdAndDelete(blogId)
    await Comment.deleteMany({blog:blogId})
    if (!blog) {
      return res.status(404).json({
        success: false,
        msg: "Blog not found",
      });
    }
    return res.status(200).json({
        success:true,
        msg:"Blog deleted by admin"
    })
  } catch (error) {
    console.log(error.message);
    return res.status(500).json({
      success: false,
      msg: "Internal server error",
    });
  }
};
const adminDeleteComment = async (req, res) => {
  try {
    const {commentId} =req.params
    if(!mongoose.isObjectIdOrHexString(commentId)){
        return res.status(400).json({
            success:false,
            msg:"Invalid BLog id"
        })
    }
    const blog=await Comment.findByIdAndDelete(commentId)
    if (!blog) {
      return res.status(404).json({
        success: false,
        msg: "Blog not found",
      });
    }
    return res.status(200).json({
        success:true,
        msg:"Blog deleted by admin"
    })
  } catch (error) {
    console.log(error.message);
    return res.status(500).json({
      success: false,
      msg: "Internal server error",
    });
  }
};

export {adminDeleteBlog,adminDeleteComment}
