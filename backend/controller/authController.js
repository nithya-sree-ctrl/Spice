import bcrypt from "bcryptjs"
import User from "../model/User.js"

export const register = async (req, res, next) => {
    try {
        const { name, email, password } = req.body

        // Missing fields
        if (!name || !email || !password) {
            return res.status(400).json({ success: false, message: "Please fill in all required fields." })
        }

        // Email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(email)) {
            return res.status(400).json({ success: false, message: "Please enter a valid email address." })
        }

        // Password length
        if (password.length < 8) {
            return res.status(400).json({ success: false, message: "Password must contain at least 8 characters." })
        }

        // Duplicate email
        const existingUser = await User.findOne({ email })
        if (existingUser) {
            return res.status(409).json({ success: false, message: "This email is already registered." })
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        await User.create({ name, email, password: hashedPassword })

        res.status(201).json({ success: true, message: "Registration successful" })

    } catch (error) {
        next(error)
    }
}
