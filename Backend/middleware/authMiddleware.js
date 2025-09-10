const jwt = require("jsonwebtoken");
const User = require("../model/User");

exports.protect = async (req, res, next) => {
  let token;

  // Get token from headers: "Authorization: Bearer <token>"
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) 
  
  {
    try {
      token = req.headers.authorization.split(" ")[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Get user from the token (excluding password)
      req.user = await User.findById(decoded.id).select("-password");

      next(); // Move to next middleware or route handler
    } catch (error) {
      
      res.status(401).json({ message: "Not authorized, token failed" });
    }
  } 
  
  
  else {
    res.status(401).json({ message: "Not authorized, no token" });
  }
};


