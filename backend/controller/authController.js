import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import User from "../model/User.js"

const COOKIE_NAME    = "token"
const COOKIE_MAX_AGE = 24 * 60 * 60 * 1000 // 1 day in ms

function cookieOptions() {
    return {
        httpOnly: true,
        secure:   process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge:   COOKIE_MAX_AGE,
    }
}

// POST /api/auth/register
export const register = async (req, res, next) => {
    try {
        const { name, email, password } = req.body

        if (!name || !email || !password) {
            return res.status(400).json({ success: false, message: "Please fill in all required fields." })
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(email)) {
            return res.status(400).json({ success: false, message: "Please enter a valid email address." })
        }

        if (password.length < 8) {
            return res.status(400).json({ success: false, message: "Password must contain at least 8 characters." })
        }

        const existing = await User.findOne({ email })
        if (existing) {
            return res.status(409).json({ success: false, message: "This email is already registered." })
        }

        const hashedPassword = await bcrypt.hash(password, 10)
        await User.create({ name, email, password: hashedPassword })

        res.status(201).json({ success: true, message: "Registration successful" })
    } catch (error) {
        next(error)
    }
}

// POST /api/auth/login
export const login = async (req, res, next) => {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({ success: false, message: "Please fill in all required fields." })
        }

        const user = await User.findOne({ email })
        if (!user) {
            return res.status(401).json({ success: false, message: "Invalid email or password." })
        }

        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.status(401).json({ success: false, message: "Invalid email or password." })
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        )

        res.cookie(COOKIE_NAME, token, cookieOptions())

        res.status(200).json({ success: true, message: "Login successful" })
    } catch (error) {
        next(error)
    }
}

// GET /api/auth/me  (protected)
export const getMe = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id).select("-password")
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found." })
        }
        res.status(200).json({ success: true, data: { name: user.name, email: user.email } })
    } catch (error) {
        next(error)
    }
}

// POST /api/auth/logout
export const logout = (_req, res) => {
    res.clearCookie(COOKIE_NAME, cookieOptions())
    res.status(200).json({ success: true, message: "Logout successful" })
}
