const {body,param}=require("express-validator");
const validateAddpatient=[
  body("name")
    .isString().withMessage("Name must be a string")
    .isLength({ min: 2 }).withMessage("Name must be at least 2 characters")
    .matches(/^[a-zA-Z\s]+$/).withMessage("only Name and space allowed")
    .trim().escape(),

  body("age").isInt({ min: 0, max: 120 }).withMessage("Age must be between 0–120"),
  body("gender")
      .isIn(["Male", "Female", "Other"]).withMessage("Gender must be Male, Female, or Other"),
     
  body("diagnosis")
     .notEmpty().withMessage("disease cannot be empty")
     .trim().escape()

];
// Validation for updating patient
const validateUpdatePatient = [
  param("id").isMongoId().withMessage("Invalid patient ID"),
  body("age").optional().isInt({ min: 0, max: 120 }),
  body("gender").optional().isIn(["Male", "Female", "Other"]),
  body("name").optional().isLength({ min: 2 }),
  body("diagnosis").optional().notEmpty()
];

module.exports={validateAddpatient,validateUpdatePatient};