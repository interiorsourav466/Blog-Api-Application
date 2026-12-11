import express from "express"
import cors from 'cors'
import authRouter from "./routes/authRoute.js"
import blogRouter from "./routes/blogRoute.js"
import commentRouter from "./routes/commentRoute.js"
import adminRouter from "./routes/adminRoute.js"
const app=express()

app.use(express.json())
app.use(cors())
app.use("/api/auth",authRouter)
app.use("/api/blog",blogRouter)
app.use("/api/comment",commentRouter)
app.use("/api/admin",adminRouter)

export default app
