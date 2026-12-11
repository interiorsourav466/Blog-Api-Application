import mongoose from "mongoose";
import Comment from "../models/commentModel.js";
import Blog from "../models/blogModel.js";

const createComment = async (req, res) => {
  try {
    const { text } = req.body;
    const { blogId } = req.params;
    if (typeof text !== "string" || !text.trim()) {
      return res.status(400).json({
        success: false,
        msg: "Comment text is required",
      });
    }
    if (!mongoose.isObjectIdOrHexString(blogId)) {
      return res.status(400).json({
        success: false,
        msg: "Invalid blog Id",
      });
    }
    const blog = await Blog.findById(blogId);
    if (!blog) {
      return res.status(404).json({
        success: false,
        msg: "Blog not found",
      });
    }
    const comment = await Comment.create({
      text,
      user: req.user.id,
      blog: blogId,
    });
    return res.status(201).json({
      success: true,
      msg: "Comment created successfully",
      data: comment,
    });
  } catch (error) {
    console.log(error.message);
    return res.status(500).json({
      success: false,
      msg: "Internal server error",
    });
  }
};

const getAllComments = async (req, res) => {
  try {
    const blogId = req.params.blogId;
    if (!mongoose.isObjectIdOrHexString(blogId)) {
      return res.status(400).json({
        success: false,
        msg: "Invalid blog Id",
      });
    }
    const blog = await Blog.exists({ _id: blogId });
    if (!blog) {
      return res.status(404).json({
        success: false,
        msg: "Blog not found",
      });
    }
    const comments = await Comment.find({ blog: blogId })
      .populate("user", "name")
      .sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      msg: "comments fetch successfully",
      total: comments.length,
      data: comments,
    });
  } catch (error) {
    console.log(error.message);
    return res.status(500).json({
      success: false,
      msg: "Internal server error",
    });
  }
};
const commentUpdate = async (req, res) => {
  try {
    const { commentId } = req.params;
    const { text } = req.body;
    if (!mongoose.isObjectIdOrHexString(commentId)) {
      return res.status(400).json({
        success: false,
        msg: "Invalid comment Id",
      });
    }
    if (typeof text !== "string" || !text.trim()) {
      return res.status(400).json({
        success: false,
        msg: "Comment text is required",
      });
    }
    const comment = await Comment.findOneAndUpdate(
      { _id: commentId, user: req.user.id },
      { text: text.trim() },
      {
        new: true,
        runValidators: true,
      },
    );
    if (!comment) {
      return res.status(404).json({
        success: false,
        msg: "Comment not found",
      });
    }
    return res.status(200).json({
      success: true,
      msg: "Comment updated successfully",
      data: comment,
    });
  } catch (error) {
    console.log(error.message);
    return res.status(500).json({
      success: false,
      msg: "Internal server error",
    });
  }
};
const commentDelete = async (req, res) => {
  try {
    const { commentId } = req.params;
    if (!mongoose.isObjectIdOrHexString(commentId)) {
      return res.status(400).json({
        success: false,
        msg: "Invalid comment Id",
      });
    }

    const comment = await Comment.findOneAndDelete({
      _id: commentId,
      user: req.user.id,
    });
    if (!comment) {
      return res.status(404).json({
        success: false,
        msg: "Comment not found",
      });
    }
    return res.status(200).json({
      success: true,
      msg: "Comment deleted successfully",
      data: comment,
    });
  } catch (error) {
    console.log(error.message);
    return res.status(500).json({
      success: false,
      msg: "Internal server error",
    });
  }
};
export { createComment, getAllComments, commentUpdate, commentDelete };
