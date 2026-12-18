
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user");

const router = express.Router();
const {register,login} = require("../controllers/authController");
const authMiddleware =require("../middleware/authMiddleware");

// REGISTER
router.post("/register",register);
// LOGIN
router.post("/login",login);

router.get("/profile",authMiddleware,(req,res)=>{
res.json({msg:"Protected route",user:req.user});
});



module.exports = router;

