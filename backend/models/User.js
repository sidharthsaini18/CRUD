import mongoose from "mongoose";
const userSchema=new mongoose.Schema({
  fullname:{
    type:String,
    required:true,
    minlength:[3,"Name must me be 3 character atleast"]
  },
  email:{
    type:String,
    required:true,
    unique:true
  }
 
})

const User= mongoose.model("User",userSchema)

 export default User