import express from "express"
const router=express.Router()
import { createUser, deleteUser, getUser, updateUser } from "../controller/userController.js"
router.post("/",createUser)
router.get("/",getUser)
router.put("/:id",updateUser)
router.delete("/:id",deleteUser)
export default router