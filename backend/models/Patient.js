//import mongoose, { Mongoose, Schema } from "mongoose";
const mongoose=require('mongoose');
const Patient_schema = new mongoose.Schema(
    {
"name":
{
type:String,
required:true,
minlength:[3,"Enter minimum 2 letter name"],
maxlength:[12,"cross limit"]
},
"age":
{
type:Number,
required:true,
min:[0,"Age cannot be negative"],
max:[50,"Age cannot be more than 50"]

},
"gender" :
{
type:String,
required:true,
enum:["Female","Male","Others"]
},
"diagnosis" :
{
type:String,
required:true,
minlength:[3,"enter correct disease name "]
}
},
{
    timestamps : true
});

const PatientModel=mongoose.model("Patient_col",Patient_schema);
module.exports=PatientModel;