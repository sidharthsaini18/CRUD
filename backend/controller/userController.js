import User from "../models/User.js"
import  user from "../models/User.js"
export const createUser=async(req,res)=>{
  const{fullname,email}=req.body
  if(!fullname||!email){
    return res.json({sucess:false,message:"Missing Details"})
  }
try{
  const user= new User({fullname,email})
  await user.save()
return res.json({sucess:true,message:"Record Saved"})
}
catch(err){
  console.error(err)
}
}

// fetch data
 export const getUser=async(req,res)=>{
try{
  const users=await User.find()
  return res.json(users)
}
catch(err){
  console.error(err)
}
}

// Update User 
export const updateUser=async(req,res)=>{
try{
  const updateUser=await User.findByIdAndUpdate(req.params.id,req.body)
   return res.json({sucess:true,message:"Updated Sucessfully"})
}
catch(err){
  res.json({sucess:false,message:err.message})
}
}


export const deleteUser=async(req,res)=>{
  try{
  await User.findByIdAndDelete(req.params.id)
   return res.json({sucess:true,message:"Delete Sucessfully"})
  }
  catch(err){
    res.json({sucess:false,message:err.message})
  }
}