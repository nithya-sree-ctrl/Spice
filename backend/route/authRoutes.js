import express from "express"
import jwt from "jsonwebtoken"
import { register, login, getMe, logout } from "../controller/authController.js"
import authMiddleware from "../middleware/authMiddleware.js"

const router = express.Router()

router.post("/register", register)
router.post("/login",    login)
router.get("/me",        authMiddleware, getMe)
router.post("/logout",   logout)

// Testing only — decode and return the JWT payload
router.get("/token-check", (req, res) => {
    const token = req.cookies?.token

    if (!token) {
        return res.status(401).json({ success: false, message: "No token found in cookies." })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        return res.status(200).json({
            success: true,
            message: "Token is valid",
            token,
            decoded,
        })
    } catch (err) {
        return res.status(401).json({ success: false, message: "Token is invalid or expired.", error: err.message })
    }
})

export default router
