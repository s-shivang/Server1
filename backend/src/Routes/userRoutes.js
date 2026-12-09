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
            msg:"User created successfully",
            data
        })
    }
    catch (error) {
        res.status(400).json({
            msg:error.message
        })    
    }
});


router.get("/fetch", async(req, res)=>{
    try {
     const data = await User.find();
     res.status(200).json({
        data
     })
        
    } catch (error) {
        res.status(500).json({
            msg:error.message
        })    
    }
});


router.get("/fetch/:id", async(req, res)=>{
    try {
        const {id} = req.params;
        const userData = await User.findById(id);
        res.status(200).json({
            userData
        })    
    } 
    catch (error) {
        res.status(500).json({
            msg:error.message
        })    
    }    

});


router.get("/fetch", async(req, res)=>{
    try {
        const {name, userName, emailId} = req.query;
         
        const userData = await User.find(req.query);

        res.status(200).json({
            userData
        })
    } catch (error) {
        res.status(500).json({
            msg:error.message
        })
        
    }
});

module.exports = {
    userRouter:router
}