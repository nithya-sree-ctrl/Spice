import path from "path"
import multer from "multer"

const storage = multer.memoryStorage()

const fileFilter = (req, file, cb) => {
    if (!file || !file.originalname) {
        return cb(new Error("Invalid file."), false)
    }

    const allowedExtensions = [".jpg", ".jpeg", ".png", ".gif", ".webp"]
    const ext = path.extname(file.originalname).toLowerCase()

    if (allowedExtensions.includes(ext)) {
        cb(null, true)
    } else {
        cb(new Error("Only image files are allowed: jpg, jpeg, png, gif, webp"), false)
    }
}

const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024,
    },
})

export default upload
