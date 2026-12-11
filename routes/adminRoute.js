
import express from 'express'
import authMiddleware from '../middleware/authMiddleware.js'
import adminMiddleware from '../middleware/adminMiddleware.js'
import { adminDeleteBlog, adminDeleteComment } from '../controllers/adminController.js'
const router=express.Router()

router.use(authMiddleware)
router.use(adminMiddleware)


router.delete("/blog/:blogId",adminDeleteBlog)
router.delete("/comment/:commentId",adminDeleteComment)

export default router