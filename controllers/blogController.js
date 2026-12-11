import mongoose from "mongoose";
import Blog from "../models/blogModel.js";

const createBlog = async (req, res) => {
  try {
    const { title, content, category, tags } = req.body;
    if (
      typeof title !== "string" ||
      typeof content !== "string" ||
      !title.trim() ||
      !content.trim()
    ) {
      return res.status(400).json({
        success: false,
        msg: "Title and content are required",
      });
    }
    const blog = await Blog.create({
      title,
      content,
      category,
      tags,
      author: req.user.id,
    });
    return res.status(201).json({
      success: true,
      msg: "Blog created successfully",
      data: blog,
    });
  } catch (error) {
    console.log(error.message);
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({
        success: false,
        msg: error.message,
      });
    }
    return res.status(500).json({
      success: false,
      msg: "Internal server error",
    });
  }
};
const getAllBlog = async (req, res) => {
  try {
    const { search, category, sort, tag } = req.query;
    const page = Number(req.query.page ?? 1);
    const limit = Number(req.query.limit ?? 10);

    if (
      !Number.isSafeInteger(page) ||
      !Number.isSafeInteger(limit) ||
      page < 1 ||
      limit < 1 ||
      limit > 100
    ) {
      return res.status(400).json({
        success: false,
        msg: "Invalid page or limit",
      });
    }
    const skip = (page - 1) * limit;
    if (!Number.isSafeInteger(skip)) {
      return res.status(400).json({
        success: false,
        msg: "Invalid page or limit",
      });
    }

    const filter = {};
    if (typeof search === "string" && search.trim()) {
      const keyword = search
        .trim()
        .slice(0, 100)
        .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.$or = [
        {
          title: {
            $regex: keyword,
            $options: "i",
          },
        },
        {
          content: {
            $regex: keyword,
            $options: "i",
          },
        },
      ];
    }
    if (typeof category === "string" && category.trim()) {
      filter.category = category.trim();
    }
    if (typeof tag === "string" && tag.trim()) {
      filter.tags = tag.trim();
    }
    let sortOption = { createdAt: -1, _id: -1 };
    if (sort === "oldest") {
      sortOption = { createdAt: 1, _id: 1 };
    }
    if (sort === "az") {
      sortOption = { title: 1, _id: 1 };
    }
    if (sort === "za") {
      sortOption = { title: -1, _id: -1 };
    }

    const [blogs, total] = await Promise.all([
      Blog.find(filter)
        .populate("author", "name")
        .sort(sortOption)
        .skip(skip)
        .limit(limit)
        .lean(),

      Blog.countDocuments(filter),
    ]);
    return res.status(200).json({
      success: true,
      msg: "Blogs fetched successfully",
      totalBlogs: total,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      limit: limit,
      count: blogs.length,
      data: blogs,
    });
  } catch (error) {
    console.log(error.message);
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({
        success: false,
        msg: error.message,
      });
    }
    return res.status(500).json({
      success: false,
      msg: "Internal server error",
    });
  }
};
const getBlogById = async (req, res) => {
  try {
    if (!mongoose.isObjectIdOrHexString(req.params.id)) {
      return res.status(400).json({
        success: false,
        msg: "Invalid blog ID",
      });
    }
    const blog = await Blog.findById(req.params.id).populate("author", "name");
    if (!blog) {
      return res.status(404).json({
        success: false,
        msg: "Blog not found",
      });
    }
    return res.status(200).json({
      success: true,
      msg: "Blog fetch successfully",
      data: blog,
    });
  } catch (error) {
    console.log(error.message);
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({
        success: false,
        msg: error.message,
      });
    }
    return res.status(500).json({
      success: false,
      msg: "Internal server error",
    });
  }
};
const updateBlog = async (req, res) => {
  try {
    const { title, content, category, tags } = req.body;

    const updates = {};
    if (title !== undefined) {
      if (typeof title !== "string" || !title.trim()) {
        return res.status(400).json({
          success: false,
          msg: "Title and content are required",
        });
      }
      updates.title = title.trim();
    }
    if (content !== undefined) {
      if (typeof content !== "string" || !content.trim()) {
        return res.status(400).json({
          success: false,
          msg: "Title and content are required",
        });
      }
      updates.content = content.trim();
    }
    if (category !== undefined) updates.category = category;
    if (tags !== undefined) updates.tags = tags;
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        msg: "No fields provided to update",
      });
    }
    if (!mongoose.isObjectIdOrHexString(req.params.id)) {
      return res.status(400).json({
        success: false,
        msg: "Invalid blog ID",
      });
    }
    const blog = await Blog.findOneAndUpdate(
      { _id: req.params.id, author: req.user.id },
      updates,
      {
        new: true,
        runValidators: true,
      },
    );
    if (!blog) {
      return res.status(404).json({
        success: false,
        msg: "Blog not found",
      });
    }
    return res.status(200).json({
      success: true,
      msg: "Blog update successfully",
      data: blog,
    });
  } catch (error) {
    console.log(error.message);
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({
        success: false,
        msg: error.message,
      });
    }
    return res.status(500).json({
      success: false,
      msg: "Internal server error",
    });
  }
};
const deleteBlog = async (req, res) => {
  try {
    if (!mongoose.isObjectIdOrHexString(req.params.id)) {
      return res.status(400).json({
        success: false,
        msg: "Invalid blog ID",
      });
    }
    const blog = await Blog.findOneAndDelete({
      _id: req.params.id,
      author: req.user.id,
    });
    if (!blog) {
      return res.status(404).json({
        success: false,
        msg: "Blog not found",
      });
    }
    return res.status(200).json({
      success: true,
      msg: "Blog deleted successfully",
    });
  } catch (error) {
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({
        success: false,
        msg: error.message,
      });
    }
    console.log(error.message);
    return res.status(500).json({
      success: false,
      msg: "Internal server error",
    });
  }
};

const toggleLike = async (req, res) => {
  try {
    const blogId = req.params.id;
    const userId = req.user.id;
    if (!mongoose.isObjectIdOrHexString(blogId)) {
      return res.status(400).json({
        success: false,
        msg: "Invalid blog ID",
      });
    }
    const blog = await Blog.findById(blogId);
    if (!blog) {
      return res.status(404).json({
        success: false,
        msg: "Blog not found",
      });
    }
    const isLiked = await blog.likes.some(
      (id) => id.toString() === userId.toString(),
    );
   const updatedBlog = await Blog.findByIdAndUpdate(
      blogId,
      isLiked
        ? { $pull: { likes: userId } }
        : { $addToSet: { likes: userId } },
      { new: true }
    );
    if (!updatedBlog) {
      return res.status(404).json({
        success: false,
        msg: "Blog not found",
      });
    }

    return res.status(200).json({
      success: true,
      msg: isLiked ? "Blog unliked successfully" : "Blog liked successfully",
      totalLikes: updatedBlog.likes.length,
      data: updatedBlog,
    });
  } catch (error) {
    console.log(error.message);
    return res.status(500).json({
      success: false,
      msg: "Internal server error",
    });
  }
};

export {
  createBlog,
  getAllBlog,
  getBlogById,
  updateBlog,
  deleteBlog,
  toggleLike,
};
