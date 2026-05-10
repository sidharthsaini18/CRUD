import express from "express"
import 'dotenv/config'
import connectDB from "./config/db.js"
import userRoutes from "./routes/userRoutes.js"
import cors from "cors"
const app=express()
app.use(express.json())
app.use(cors())
 const port=5000
connectDB()
app.get("/",(req,res)=>{
  res.send("Api Working")
})
 app.use("/crud",userRoutes)
app.listen(port,()=>console.log(`Server is running on http://localhost:${port}`))