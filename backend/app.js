import express from "express"
import cors from "cors"
import donationRouter from "./route/donationRouter.js"
import authRoutes from "./route/authRoutes.js"
import errorHandler from "./middleware/errorHandler.js"

const app = express()

app.use(cors({ origin: ["http://localhost:5173", "http://localhost:5174"] }))
app.use(express.json())

app.get("/api/health", (req, res) => {
  res.status(200).json({ success: true, message: "FoodRescue backend is running successfully" })
})

app.use("/api/donations", donationRouter)
app.use("/api/auth", authRoutes)

app.use(errorHandler)

export default app
