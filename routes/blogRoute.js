import express from "express";
import {
  createBlog,
  deleteBlog,
  getAllBlog,
  getBlogById,
  toggleLike,
  updateBlog,
} from "../controllers/blogController.js";
import authMiddleware from "../middleware/authMiddleware.js";
const router = express.Router();

router.post("/", authMiddleware, createBlog);
router.get("/", getAllBlog);
router.get("/:id", getBlogById);
router.patch("/:id", authMiddleware, updateBlog);
router.delete("/:id", authMiddleware, deleteBlog);

router.patch("/:id/like", authMiddleware, toggleLike);


export default router;
