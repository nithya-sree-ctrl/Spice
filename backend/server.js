import dns from "node:dns";
import dotenv from "dotenv";
import mongoose from "mongoose";
import app from "./app.js";

dotenv.config();

dns.setServers(["8.8.8.8", "8.8.4.4", "0.0.0.0"]);

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
    console.log("MONGO_URI is missing in .env file");
    process.exit(1);
}

mongoose.connect(MONGO_URI)
    .then(() => {
        console.log("MongoDB Atlas connected successfully");
        app.listen(PORT, () => {
            console.log(`Server running on Port ${PORT}`);
        });
    })
    .catch((error) => {
        console.log("MongoDB Error:", error.message);
    });
