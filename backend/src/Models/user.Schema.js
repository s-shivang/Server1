const mongoose = require("mongoose");
const validator = require("validator");



const userSchema = new mongoose.Schema({
    name:{
        type:String,
        reuire:true,
        minLength:3,
        maxLength:20,
        trim:true, 
    },

    userName:{
        type:String,
        require:true,
        trim:true,
        minLength:5,
        maxLength:25
    },

    emailId:{
        type : String,
        validate:{
            message:"{VALUE} is not emailId",
            validator:(data)=>{
                return validator.isEmail(data);
            }
        }
    },

    password:{
        type:String,
        validate:{
            message:"{VALUE} is not a strong password",
            validator:(data)=>{
                return validator.isStrongPassword(data);
            }
        }
    }

})

const User = mongoose.model("User", userSchema);
module.exports={User};