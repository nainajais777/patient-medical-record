const express = require('express');
const PatientModel=require ('../models/Patient');
const router= express.Router();
const {validateAddpatient,validateUpdatePatient}=require('../validator/patientValidator');
const { validationResult } = require('express-validator');
const { handle_error } = require('../validator/handleError');

router.post("/add",validateAddpatient,handle_error,async(req,res )=>
{
    try
      {
        const addpatient= new PatientModel(req.body);
        await addpatient.save();
        res.status(200).json({message:"Database saved successfully",data:addpatient});
       }
    catch(err)
       {
        res.status(404).json({error:err.message});
       } 
});
//view all
router.get("/view",async(req,res)=>
{
    try
       {
         const view_patient=await PatientModel.find({});
         res.status(200).json({message:"View all data",data:view_patient});
       }
    catch(err)
       {
        res.status(404).json({error:err.message});
       }
 
});
//view with id
router.get("/view/:id",async(req,res)=>
{
    try
    {
      const view_id = await PatientModel.findById({_id:req.params.id});
      res.status(200).json({message:"View by id",data:view_id});
    }
    catch(err)
    {
      res.status(404).json({error:err.message});
    }
})

//update with id
router.patch("/update/:id",validateUpdatePatient,handle_error,async(req,res)=>
{
  try
  {
    const update_patient= await PatientModel.findByIdAndUpdate(req.params.id,req.body,{new:true});
    await update_patient.save();
    res.status(200).json({message:"updated successfully",data:update_patient});
  }
  catch(err)
  {
    res.status(404).json({error:err.message});
  }
});
router.delete("/delete_pat/:id",async(req,res)=>
{
    try
        {
         const del_patient=await PatientModel.findByIdAndDelete(req.params.id); 
         res.status(200).json({message:"deleted suucessfully",data:del_patient});
         }
    catch(err)
        {
         res.status(404).json({error:err.message});    
        }
});
module.exports=router;
