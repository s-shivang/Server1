const express = require("express");
const router = express.Router();
const {User} = require("../Models/user.Schema")



router.post("/create", async(req, res)=>{
    try {
         const {name, userName, emailId, password} = req.body;
         const data = await User.create({
            name,
            userName,
            emailId,
            password
         });
        
         res.status(201).json({  
            message:"User created successfully",
            data,
        })
    } catch (error) {
        res.status(400).json({message:error.message})
    }
   
});

router.get("/fetch", async(req, res)=>{
    try {
    const users = await User.find();
        res.status(200).json({
            users
        })
        
    } catch (error) {
        res.status(500).json({
            message:error.message
        })
    }
})

module.exports = {
    userRouter:router
}