const jwt = require("jsonwebtoken")

module.exports = (req, res, next) => {
    const authHeader = req.headers.authorization;

    console.log("Authorization header:", authHeader);

    if(!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({success: false, message: "Unauthorized"});
    }

    const token = authHeader.split(" ")[1];

    try {
        console.log("Verifying token:", token);
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        console.log("Decoded token:", decoded);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({success: false, message: "Invalid or expired token"});
        
    }
}