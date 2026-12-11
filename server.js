import 'dotenv/config'
import app from "./app.js"
import connectDB from "./config/connection.js"

const PORT=process.env.PORT || 8001

const startServer=async()=>{
    try{
        connectDB()
        app.listen(PORT,()=>{
            console.log(`Server started at PORT ${PORT}`);
        })
    }catch(error){
        console.log("Server connection failed");
        throw error
    }
}
startServer()