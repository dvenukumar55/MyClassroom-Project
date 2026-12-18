const jwt = require("jsonwebtoken");
const authMiddleware = (req, res, next) => {
    try {
        // Get Authorization header
        const authHeader = req.header("Authorization");

        // No header
        if (!authHeader) {
            return res
                .status(401)
                .json({ msg: "No token" });
        }

        // Extract token - handle "Bearer <token>" format
        let token;
        if (authHeader.startsWith("Bearer ")) {
            token = authHeader.split(" ")[1];
        } else {
            token = authHeader;
        }

        if (!token) {
            return res
                .status(401)
                .json({ msg: "No token" });
        }

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        // Invalid or expired token
        return res
            .status(401)
            .json({ msg: "Invalid token" });
    }
};

module.exports = authMiddleware;