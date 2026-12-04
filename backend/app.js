import path from "path"
import { fileURLToPath } from "url"
import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"
import donationRouter from "./route/donationRouter.js"
import authRoutes from "./route/authRoutes.js"
import errorHandler from "./middleware/errorHandler.js"

const __filename = fileURLToPath(import.meta.url)
const __dirname  = path.dirname(__filename)

const app = express()

app.use(cors({
    origin:      ["http://localhost:5173", "http://localhost:5174"],
    credentials: true,
}))

app.use(express.json())
app.use(cookieParser())

// Serve uploaded images statically
app.use("/uploads", express.static(path.join(__dirname, "uploads")))

app.get("/api/health", (_req, res) => {
    res.status(200).json({ success: true, message: "FoodRescue backend is running successfully" })
})

app.use("/api/donations", donationRouter)
app.use("/api/auth",      authRoutes)

app.use(errorHandler)

export default app
