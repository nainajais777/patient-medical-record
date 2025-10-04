const {validationResult}=require("express-validator");
const handle_error=((req,res,next)=>
{
      const errors = validationResult(req);
    if(!errors.isEmpty())
    {
        return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: errors.array()
    });
    }
    next();
});
module.exports={handle_error};