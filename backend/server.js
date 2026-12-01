import mongoose from "mongoose"
import app from "./app.js"

const PORT = 5000
const MONGO_URI = "mongodb://127.0.0.1:27017/foodrescue"

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully")
    app.listen(PORT, () => {
      console.log(`FoodRescue backend running at http://localhost:${PORT}`)
    })
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message)
    process.exit(1)
  })
