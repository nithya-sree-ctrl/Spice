import path from "path"
import fs from "fs"
import multer from "multer"
import { fileURLToPath } from "url"

const __filename = fileURLToPath(import.meta.url)
const __dirname  = path.dirname(__filename)

const uploadsDir = path.join(__dirname, "..", "uploads")

if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true })
}

const storage = multer.diskStorage({
    destination: (_req, _file, cb) => {
        cb(null, uploadsDir)
    },
    filename: (_req, file, cb) => {
        const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`
        const ext    = path.extname(file.originalname).toLowerCase()
        cb(null, `${unique}${ext}`)
    },
})

const fileFilter = (_req, file, cb) => {
    const allowed = [".jpg", ".jpeg", ".png", ".webp"]
    const ext     = path.extname(file.originalname).toLowerCase()
    if (allowed.includes(ext)) {
        cb(null, true)
    } else {
        cb(new Error("Only image files are allowed: jpg, jpeg, png, webp"), false)
    }
}

const upload = multer({
    storage,
    fileFilter,
    limits: { fileSize: 5 * 1024 * 1024 },
})

export default upload
