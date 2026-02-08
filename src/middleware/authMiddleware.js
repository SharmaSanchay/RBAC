const jwt = require("jsonwebtoken");
const permissions = require("../permissions/permissions");
const User = require("../models/userModel");
const verifyToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || req.headers.Authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res
        .status(401)
        .json({ message: "Access denied: No token provided" });
    }
    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
    req.user = decoded;
    const endpoint = req.originalUrl;
    const userRole = req.user.role;
    const allowedEndpoints = permissions.get(endpoint) || [];
    if (allowedEndpoints.length > 0 && !allowedEndpoints.includes(userRole)) {
      return res
        .status(403)
        .json({ message: "Access denied: Insufficient permissions" });
    }
    const user = await User.findOne({ _id: req.user.id });
    req.context = user;
    next();
  } catch (error) {
    console.error("Error in verifyToken middleware:", error.message);
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};
module.exports = verifyToken;
