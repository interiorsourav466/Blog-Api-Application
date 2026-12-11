import express from 'express'
import authMiddleware from '../middleware/authMiddleware.js'
import { commentDelete, commentUpdate, createComment, getAllComments } from '../controllers/commentController.js'

const router=express.Router()

router.post("/:blogId",authMiddleware,createComment)
router.get("/:blogId",getAllComments)
router.patch("/:commentId",authMiddleware,commentUpdate)
router.delete("/:commentId",authMiddleware,commentDelete)

export default router