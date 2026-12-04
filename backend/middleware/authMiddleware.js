import jwt from "jsonwebtoken"

const authMiddleware = (req, res, next) => {
    const token = req.cookies?.token

    if (!token) {
        return res.status(401).json({ success: false, message: "Not authenticated. Please log in." })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user = decoded
        next()
    } catch {
        return res.status(401).json({ success: false, message: "Session expired. Please log in again." })
    }
}

export default authMiddleware
