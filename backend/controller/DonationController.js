import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"
import Donation from "../model/Donation.js"

const __filename = fileURLToPath(import.meta.url)
const __dirname  = path.dirname(__filename)

function deleteLocalImage(imageUrl) {
    if (!imageUrl) return
    try {
        // imageUrl is stored as a full URL like http://localhost:5000/uploads/filename.jpg
        const filename = imageUrl.split("/uploads/")[1]
        if (!filename) return
        const filepath = path.join(__dirname, "..", "uploads", filename)
        if (fs.existsSync(filepath)) {
            fs.unlinkSync(filepath)
        }
    } catch {
        // Non-fatal — log but don't crash
        console.error("Could not delete image file:", imageUrl)
    }
}

// GET all donations
export const getDonations = async (req, res, next) => {
    try {
        const donations = await Donation.find().sort({ createdAt: -1 })
        res.status(200).json({ success: true, data: donations })
    } catch (error) {
        next(error)
    }
}

// GET one donation
export const getDonation = async (req, res, next) => {
    try {
        const donation = await Donation.findById(req.params.id)
        if (!donation) {
            return res.status(404).json({ success: false, message: "Donation not found." })
        }
        res.status(200).json({ success: true, data: donation })
    } catch (error) {
        next(error)
    }
}

// POST add donation
export const addDonation = async (req, res, next) => {
    try {
        const { foodName, quantity, description, location } = req.body

        let imageUrl = ""
        if (req.file) {
            imageUrl = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`
        }

        const donation = await Donation.create({ foodName, quantity, description, location, imageUrl })

        res.status(201).json({
            success: true,
            message: "Donation created successfully",
            data: donation,
        })
    } catch (error) {
        next(error)
    }
}

// PUT update donation
export const updateDonation = async (req, res, next) => {
    try {
        const { foodName, quantity, description, location } = req.body

        const existing = await Donation.findById(req.params.id)
        if (!existing) {
            // Clean up newly uploaded file if donation not found
            if (req.file) deleteLocalImage(`http://localhost/uploads/${req.file.filename}`)
            return res.status(404).json({ success: false, message: "Donation not found." })
        }

        const updateData = { foodName, quantity, description, location }

        if (req.file) {
            // Delete old image only after new file is safely on disk
            deleteLocalImage(existing.imageUrl)
            updateData.imageUrl = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`
        }

        const donation = await Donation.findByIdAndUpdate(req.params.id, updateData, {
            new: true,
            runValidators: true,
        })

        res.status(200).json({
            success: true,
            message: "Donation updated successfully",
            data: donation,
        })
    } catch (error) {
        next(error)
    }
}

// DELETE donation
export const deleteDonation = async (req, res, next) => {
    try {
        const donation = await Donation.findByIdAndDelete(req.params.id)
        if (!donation) {
            return res.status(404).json({ success: false, message: "Donation not found." })
        }

        deleteLocalImage(donation.imageUrl)

        res.status(200).json({ success: true, message: "Donation deleted successfully." })
    } catch (error) {
        next(error)
    }
}
