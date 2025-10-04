const express= require('express');
const app=express();
const mongoose = require("mongoose"); 
const connectDB = require("./config/db");
const patientController= require("./controller/patientController");
const cors = require ("cors");
app.use(cors());
connectDB();
app.use(express.json());
app.use("/patient",patientController);
app.get("/",(req,res)=>
{
res.send("app is live");
});
app.listen(8001,()=> {
    console.log("server is listening");
});
