
import jwt from "jsonwebtoken";

export const authenticateToken = (req, res, next) => {
    try {
        // Get the Authorization header
        const authHeader = req.headers.authorization;

        // Check whether a token was provided
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Access denied. No token provided."
            });
        }

        // Extract the token after "Bearer "
        const token = authHeader.split(" ")[1];

        // Verify the token's signature and expiry
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Store the authenticated user's ID
        req.user = {
            id: decoded.sub
        };

        // Allow the request to continue
        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: error.name === "TokenExpiredError"
                ? "Token has expired. Please log in again."
                : "Invalid authentication token."
        });
    }
};
