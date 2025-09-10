const jwt = require("jsonwebtoken");
const User = require("../model/User");
//Generate JWT token

const generateToken = (id) =>{
     return jwt.sign({id}, process.env.JWT_SECRET, {expiresIn:"12h"})
};

//Register User
exports.registerUser = async (req, res) =>{

    const {fullName, email, password, profileImageUrl} = req.body;

    //vailidation: check for missing fields
    if(!fullName || !email || !password){
        return res.status(400).json({message:"All fields are required"});

    }

    // check if email already exist
    try{
        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(400).json({message:"Email already in use"});
}
         // create the new user

    const user = await User.create({
        fullName, 
        email,
        password,
        profileImageUrl,
    });

    res.status(201).json({
        id:user._id,
        user,
        token:generateToken(user._id),
    });

    } catch(error){
        res.status(500).json({message:"Error registering user", error:error.message});
    }



}

//login User
exports.loginUser = async(req,res) =>{
     
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
  
    try {
      const user = await User.findOne({ email });
  
      if (!user || !(await user.comparePassword(password))) {
        return res.status(400).json({ message: "Invalid credentials" });
      }
  
      res.status(200).json({
        id: user._id,
        user,
        token: generateToken(user._id),
        message:"login successfully"
      });
    } catch (error) {
      res.status(500).json({
        message: "Error logging in user",
        error: error.message,
      });
    }

};

//  get User
exports.getUserInfo = async(req,res) =>{
try {
    const user = await User.findById(req.user.id).select("-password");

    if(!user){
        return res.status(400).json({message:"User not fount"});
    }

    res.status(200).json(user)
} catch (error) {
    res.status(500).json({
        message: "Error logging in user",
        error: error.message});
}
};