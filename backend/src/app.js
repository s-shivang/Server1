require("dotenv").config();
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const {userRouter} = require("./Routes/userRoutes");

 
app.use(express.json());
app.use('/api/v1/users', userRouter);


mongoose.connect(process.env.DB_url)
.then(()=>{
    console.log("Database connected successfully");

    app.listen(process.env.PORT, ()=>{
        console.log("Server started successfully");
    })
})
.catch((error) =>{
    console.log(error.message);
});























